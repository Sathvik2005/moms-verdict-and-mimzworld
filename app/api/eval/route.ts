import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { TestSuiteSchema } from "@/lib/schemas";
import { callInferenceAPI, parseJSONResponse, formatReviewsForPrompt } from "@/lib/inference";
import { MASTER_SYSTEM_PROMPT, USER_PROMPT_TEMPLATE } from "@/lib/prompts";

interface EvalResult {
  testName: string;
  passed: boolean;
  expected: string;
  actual: string;
  confidence?: number;
  issues?: string[];
}

/**
 * POST /api/eval
 * Run evaluation suite against the verdict engine
 */
export async function POST() {
  try {
    // Load test cases
    const testCasesPath = path.join(process.cwd(), "evals", "test_cases.json");
    const testCasesContent = fs.readFileSync(testCasesPath, "utf-8");
    const testCases = TestSuiteSchema.parse(JSON.parse(testCasesContent));

    const results: EvalResult[] = [];

    for (const testCase of testCases) {
      try {
        // Skip empty input test
        if (testCase.input.length === 0) {
          results.push({
            testName: testCase.name,
            passed: testCase.expected === "fail",
            expected: testCase.expected,
            actual: "fail",
            issues: ["No input provided"],
          });
          continue;
        }

        // Format reviews and call API
        const formattedReviews = formatReviewsForPrompt(testCase.input);
        const userPrompt = USER_PROMPT_TEMPLATE.replace(
          "{REVIEWS}",
          formattedReviews
        );

        const response = await callInferenceAPI(
          MASTER_SYSTEM_PROMPT,
          userPrompt
        );

        const parsedResponse = parseJSONResponse(response) as Record<
          string,
          unknown
        >;
        const englishData = parsedResponse.english as Record<string, unknown>;
        const verdictValue = englishData?.verdict || "unknown";
        const confidence = (englishData?.confidence as number) || 0;

        // Determine actual result
        let actual: string = String(verdictValue);
        if (confidence < 0.3) {
          actual = "low_confidence";
        }

        // Check if test passed
        const passed = actual === testCase.expected;

        results.push({
          testName: testCase.name,
          passed,
          expected: testCase.expected,
          actual,
          confidence,
          issues: passed ? undefined : [`Expected ${testCase.expected}, got ${actual}`],
        });
      } catch (error) {
        const err = error as Error;
        results.push({
          testName: testCase.name,
          passed: false,
          expected: testCase.expected,
          actual: "error",
          issues: [err.message],
        });
      }
    }

    // Calculate statistics
    const totalTests = results.length;
    const passedTests = results.filter((r) => r.passed).length;
    const passRate = (passedTests / totalTests) * 100;

    return NextResponse.json(
      {
        summary: {
          totalTests,
          passedTests,
          failedTests: totalTests - passedTests,
          passRate: passRate.toFixed(2) + "%",
        },
        results,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Eval API error:", err);

    return NextResponse.json(
      {
        error: "Evaluation error",
        details: err.message,
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/eval
 * Get evaluation test cases
 */
export async function GET() {
  try {
    const testCasesPath = path.join(process.cwd(), "evals", "test_cases.json");
    const testCasesContent = fs.readFileSync(testCasesPath, "utf-8");
    const testCases = JSON.parse(testCasesContent);

    return NextResponse.json(
      {
        totalTests: testCases.length,
        testCases,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Get test cases error:", err);

    return NextResponse.json(
      {
        error: "Failed to load test cases",
        details: err.message,
      },
      { status: 500 }
    );
  }
}
