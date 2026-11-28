// Compare Playwright JSON reports from the baseline (2fba9f3) and the candidate.
// Usage: node compare-runs.mjs <baseline.json> <candidate.json> [<baseline2.json> <candidate2.json> ...]
// Fails when a baseline case that passed is missing, skipped or not passing in the candidate.
import { readFileSync } from 'node:fs';

function outcomes(path) {
  const report = JSON.parse(readFileSync(path, 'utf8'));
  const map = new Map();
  const walk = (suite, titles) => {
    const next = suite.title ? [...titles, suite.title] : titles;
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests) {
        const key = `${test.projectName} :: ${spec.file} :: ${[...next, spec.title].join(' › ')}`;
        const statuses = test.results.map(result => result.status);
        const status = test.status === 'skipped' ? 'skipped'
          : statuses.includes('passed') && test.status === 'expected' ? 'passed'
          : test.status === 'flaky' ? 'flaky' : 'failed';
        map.set(key, status);
      }
    }
    for (const child of suite.suites ?? []) walk(child, next);
  };
  for (const suite of report.suites) walk(suite, []);
  return map;
}

const args = process.argv.slice(2);
let problems = 0;
for (let index = 0; index < args.length; index += 2) {
  const baseline = outcomes(args[index]);
  const candidate = outcomes(args[index + 1]);
  const count = (map, status) => [...map.values()].filter(value => value === status).length;
  console.log(`${args[index]} → ${args[index + 1]}`);
  console.log(`  baseline: ${baseline.size} cases, ${count(baseline, 'passed')} passed, ${count(baseline, 'skipped')} skipped, ${count(baseline, 'failed')} failed`);
  console.log(`  candidate: ${candidate.size} cases, ${count(candidate, 'passed')} passed, ${count(candidate, 'skipped')} skipped, ${count(candidate, 'failed')} failed, ${count(candidate, 'flaky')} flaky`);
  for (const [key, status] of baseline) {
    const now = candidate.get(key);
    if (status === 'passed' && now !== 'passed') {
      problems++;
      console.log(`  REGRESSION ${key}: baseline passed, candidate ${now ?? 'missing'}`);
    }
    if (status === 'skipped' && now !== 'skipped' && now !== 'passed') {
      problems++;
      console.log(`  CHANGED ${key}: baseline skipped, candidate ${now ?? 'missing'}`);
    }
  }
  console.log(`  added in candidate: ${[...candidate.keys()].filter(key => !baseline.has(key)).length}`);
}
if (problems) {
  console.log(`${problems} parity problem(s)`);
  process.exit(1);
}
console.log('Parity holds: every baseline pass still passes; baseline skips unchanged or passing.');
