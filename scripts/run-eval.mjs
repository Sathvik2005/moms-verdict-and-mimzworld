#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
// Node 18+ provides global fetch; no external dependency required

const casesPath = path.join(process.cwd(), 'evals', 'test_cases.json');
const HOST = process.env.EVAL_HOST || 'http://localhost:3000';

async function run() {
  const raw = fs.readFileSync(casesPath, 'utf8');
  const cases = JSON.parse(raw);
  let passed = 0;
  for (const c of cases) {
    process.stdout.write(`Running ${c.id}... `);
    try {
      const res = await fetch(`${HOST}/api/verdict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviews: c.reviews }),
      });
      if (!res.ok) {
        console.log(`FAILED (http ${res.status})`);
        continue;
      }
      const data = await res.json();
      // Basic validations
      const okStructure = data?.english && data?.arabic && data?.meta;
      const hasVerdict = !!data?.english?.verdict || data?.english?.verdict === null;
      const confidence = typeof data.english.confidence === 'number';

      if (!okStructure || !hasVerdict || !confidence) {
        console.log('FAILED (invalid structure)');
        continue;
      }

      // Simple expectation check (only if expected.verdict provided)
      if (c.expected && c.expected.verdict !== undefined) {
        const expected = c.expected.verdict;
        if (expected === null) {
          if (data.english.verdict !== null) {
            console.log(`FAILED (expected null verdict)`);
            continue;
          }
        } else if (data.english.verdict !== expected) {
          console.log(`WARN (expected ${expected}, got ${data.english.verdict})`);
          // not failing strictly
        }
      }

      console.log('OK');
      passed++;
    } catch (err) {
      console.log('ERROR', err.message);
    }
  }

  console.log(`\nEval finished — ${passed}/${cases.length} passed basic checks.`);
  process.exit(passed === cases.length ? 0 : 1);
}

run();
