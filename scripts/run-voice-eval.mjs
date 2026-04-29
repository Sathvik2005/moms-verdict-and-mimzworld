#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const casesPath = path.join(process.cwd(), 'evals', 'voice_test_cases.json');
const HOST = process.env.EVAL_HOST || 'http://localhost:3000';

function isTruthyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

async function run() {
  const raw = fs.readFileSync(casesPath, 'utf8');
  const cases = JSON.parse(raw);
  let passed = 0;

  for (const testCase of cases) {
    process.stdout.write(`Running ${testCase.id}... `);
    try {
      const res = await fetch(`${HOST}/api/voice-process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: testCase.transcript }),
      });

      if (!res.ok) {
        console.log(`FAILED (http ${res.status})`);
        continue;
      }

      const data = await res.json();
      const verdict = data?.verdict?.english;
      const hasStructure = Boolean(verdict && data?.verdict?.arabic && data?.verdict?.spoken_summary);
      const summaryChecks = isTruthyString(data?.verdict?.spoken_summary?.english) && isTruthyString(data?.verdict?.spoken_summary?.arabic);

      if (!hasStructure || !summaryChecks) {
        console.log('FAILED (invalid voice structure)');
        continue;
      }

      if (testCase.expected?.verdict !== undefined && verdict.verdict !== testCase.expected.verdict) {
        console.log(`WARN (expected ${testCase.expected.verdict}, got ${verdict.verdict})`);
      }

      if (testCase.expected?.detected_language && data.detected_language !== testCase.expected.detected_language) {
        console.log(`WARN (expected language ${testCase.expected.detected_language}, got ${data.detected_language})`);
      }

      console.log('OK');
      passed++;
    } catch (err) {
      console.log('ERROR', err.message);
    }
  }

  console.log(`\nVoice eval finished — ${passed}/${cases.length} passed basic checks.`);
  process.exit(passed === cases.length ? 0 : 1);
}

run();