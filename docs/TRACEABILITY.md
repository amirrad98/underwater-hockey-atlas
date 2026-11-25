# Traceability

Seeded by the planner 2026-11-25 from docs/SPEC.md revision 1. Only a plan_guardian PASS may set VERIFIED.

| Requirement ID | Source | Mandatory | Milestone | Acceptance criterion | Implementation evidence | Test evidence | Verification command | Status |
|---|---|---:|---|---|---|---|---|---|
| R-COV-1 | SPEC §4 COV | yes | M1 | AC-M1-1 | — | tests/embedded-coverage.test.ts | npm test | NOT STARTED |
| R-COV-2 | SPEC §4 COV | yes | M1 | AC-M1-1, AC-M1-3 | — | tests/embedded-coverage.test.ts (schema) | npm test | NOT STARTED |
| R-COV-3 | SPEC §4 COV | yes | M1 | AC-M1-2, AC-M1-5 | — | tests/embedded-coverage.test.ts | npm test | NOT STARTED |
| R-COV-4 | SPEC §4 COV | yes | M1 | AC-M1-2 | — | tests/embedded-coverage.test.ts | npm test | NOT STARTED |
| R-COV-5 | SPEC §4 COV | yes | M1 | Rater sample ≥25 entries + all non-read: no Major issue | — | manual (rater sampling table in docs/STATUS.md) | manual: open source vs entry | NOT STARTED |
| R-COV-6 | SPEC §4 COV | yes | M1/M2 | AC-M1-4, AC-M1-6, AC-M2-6 | — | coverage test + browser embed test | npm test; npm run test:ui | NOT STARTED |
| R-COV-7 | SPEC §4 COV | yes | M2 | AC-M2-7 | — | browser test per collection | npm run test:ui | NOT STARTED |
| R-COV-8 | SPEC §4 COV | yes | M3 | AC-M3-7 | — | test linking article sources to entries | npm test; npm run test:ui | NOT STARTED |
| R-RIGHTS-1 | SPEC §4 RIGHTS | yes | M1 | AC-M1-2 (quote limits); no unlicensed third-party files added (git diff check) | — | coverage test; rater diff review | npm test; git diff --stat main | NOT STARTED |
| R-RIGHTS-2 | SPEC §4 RIGHTS | yes | M2 | AC-M2-1 (attribution + status visible) | — | browser test | npm run test:ui | NOT STARTED |
| R-RIGHTS-3 | SPEC §4 RIGHTS | yes | M2 | safety notice visible on safety entries (test) | — | browser/content test | npm test; npm run test:ui | NOT STARTED |
| R-RIGHTS-4 | SPEC §4 RIGHTS | yes | M1/M3 | AC-M1-5, AC-M3-6 | — | gap list test, docs count test | npm test | NOT STARTED |
| R-NAV-1 | SPEC §4 NAV | yes | M1/M2 | AC-M1-3, AC-M2-2 | — | taxonomy test, browser test | npm test; npm run test:ui | NOT STARTED |
| R-NAV-2 | SPEC §4 NAV | yes | M2 | sidebar/drawer, breadcrumbs, TOC, ≥2 related links asserted | — | browser test | npm run test:ui | NOT STARTED |
| R-NAV-3 | SPEC §4 NAV | yes | M2 | AC-M2-3 | — | browser test | npm run test:ui | NOT STARTED |
| R-NAV-4 | SPEC §4 NAV | yes | M2 | AC-M2-4 (all raw records in Evidence) | — | browser test | npm run test:ui | NOT STARTED |
| R-SWITCH-1 | SPEC §4 SWITCH | yes | M2 | AC-M2-5 | — | browser test | npm run test:ui | NOT STARTED |
| R-SWITCH-2 | SPEC §4 SWITCH | yes | M2 | AC-M2-4 | — | browser test | npm run test:ui | NOT STARTED |
| R-UX-1 | SPEC §4 UX | yes | M2 | brand fonts/tokens used on wiki routes (computed-style test) + rater review | — | browser test | npm run test:ui | NOT STARTED |
| R-UX-2 | SPEC §4 UX | yes | M3 | AC-M3-3 | — | browser test | npm run test:ui | NOT STARTED |
| R-UX-3 | SPEC §4 UX | yes | M3 | AC-M3-2 | — | axe browser test | npm run test:ui | NOT STARTED |
| R-UX-4 | SPEC §4 UX | yes | M3 | AC-M3-4 | — | offline e2e | npm run test:offline | NOT STARTED |
| R-REG-1 | SPEC §4 REG | yes | M3 | AC-M3-1 + club route tests | — | existing ui tests | npm run test:ui | NOT STARTED |
| R-REG-2 | SPEC §4 REG | yes | M3 | AC-M3-1 + redirect tests | — | existing ui/playbook/map tests | npm run test:ui | NOT STARTED |
| R-TECH-1 | SPEC §4 TECH | yes | M3 | all six commands exit 0 from clean npm ci | — | CI-equivalent run | see PLANS validation | NOT STARTED |
| R-TECH-2 | SPEC §4 TECH | yes | M1 | inventory --check / inventory.test.ts; importer staleness check | — | tests/inventory.test.ts | npm test | NOT STARTED |
| R-TECH-3 | SPEC §4 TECH | yes | M1 | AC-M1-2 negative fixtures | — | tests/embedded-coverage.test.ts | npm test | NOT STARTED |
| R-TECH-4 | SPEC §4 TECH | yes | M2 | AC-M2-1 | — | browser test | npm run test:ui | NOT STARTED |
| R-TECH-5 | SPEC §4 TECH | yes | M3 | AC-M3-5 | — | bundle size check | npm run build + size script | NOT STARTED |
| R-PROC-1 | SPEC §4 PROC | yes | all | git log main..feat/embedded-wiki; main == edd2e8c; no remote branch | — | git | git rev-parse main; git ls-remote | NOT STARTED |
| R-PROC-2 | SPEC §4 PROC | yes | all | guardian report per gate recorded in docs/STATUS.md | — | docs/STATUS.md | manual | NOT STARTED |
| R-PROC-3 | SPEC §4 PROC | yes | M4 | guardian final PASS and rater score ≥ 90 | — | docs/STATUS.md scorecards | manual | NOT STARTED |
