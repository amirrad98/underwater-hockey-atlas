# Traceability

Seeded by the planner 2026-11-25 from docs/SPEC.md revision 1. Only a plan_guardian PASS may set VERIFIED.

| Requirement ID | Source | Mandatory | Milestone | Acceptance criterion | Implementation evidence | Test evidence | Verification command | Status |
|---|---|---:|---|---|---|---|---|---|
| R-COV-1 | SPEC §4 COV | yes | M1 | AC-M1-1, AC-M1-7 | content/entries, src/wiki/entries.ts | tests/embedded-coverage.test.ts, tests/embedded-coverage.test.ts | npm test | VERIFIED |
| R-COV-2 | SPEC §4 COV | yes | M1 | AC-M1-1, AC-M1-3, AC-M1-7, AC-M1-10 | content/entries, src/wiki/entries.ts | tests/embedded-coverage.test.ts (schema), tests/embedded-coverage.test.ts | npm test | VERIFIED |
| R-COV-3 | SPEC §4 COV | yes | M1 | AC-M1-2, AC-M1-5, AC-M1-7 | content/entries, src/wiki/entries.ts | tests/embedded-coverage.test.ts, tests/embedded-coverage.test.ts | npm test | VERIFIED |
| R-COV-4 | SPEC §4 COV | yes | M1 | AC-M1-2, AC-M1-7, AC-M1-10 | content/entries, src/wiki/entries.ts | tests/embedded-coverage.test.ts, tests/embedded-coverage.test.ts | npm test | VERIFIED |
| R-COV-5 | SPEC §4 COV | yes | M1 | Rater sample ≥25 entries + all non-read: no Major issue, AC-M1-8, AC-M4-1, AC-M1-11 | docs/STATUS.md scorecards and docs/evidence/guardian | manual (rater sampling table in docs/STATUS.md), guardian source reconciliation, final independent sample, independent Opus scorecard and final guardian reports | manual: open source vs entry | IMPLEMENTED |
| R-COV-6 | SPEC §4 COV | yes | M1/M2 | AC-M1-4, AC-M1-6, AC-M2-6, AC-M1-8 | content/entries and source reading evidence | coverage test + browser embed test, guardian source reconciliation, final independent sample | npm test; npm run test:ui | IMPLEMENTED |
| R-COV-7 | SPEC §4 COV | yes | M2 | AC-M2-7, AC-M2-8 | src/wiki/SourcePage.tsx, src/wiki/ResearchView.tsx, src/wiki/research.ts | tests/embedded-wiki.spec.ts, browser test per collection, coverage and wiki browser checks | npm run test:ui | IMPLEMENTED |
| R-COV-8 | SPEC §4 COV | yes | M3 | AC-M3-7, AC-M3-8 | wiki shell, src/ClubPage.tsx, scripts/offline-plugin.ts | test linking article sources to entries, browser, citation and offline tests | npm test; npm run test:ui | NOT STARTED |
| R-RIGHTS-1 | SPEC §4 RIGHTS | yes | M1 | AC-M1-2 (quote limits); no unlicensed third-party files added (git diff check), AC-M1-10 | content/entries, docs/evidence/wiki-retrieval.json and wiki-media.json | coverage test; rater diff review | npm test; git diff --stat main | VERIFIED |
| R-RIGHTS-2 | SPEC §4 RIGHTS | yes | M2 | AC-M2-1 (attribution + status visible), AC-M2-8 | src/wiki/SourcePage.tsx, src/wiki/ResearchView.tsx, src/wiki/research.ts | tests/embedded-wiki.spec.ts, browser test, coverage and wiki browser checks | npm run test:ui | IMPLEMENTED |
| R-RIGHTS-3 | SPEC §4 RIGHTS | yes | M2 | safety notice visible on safety entries (test), AC-M2-8 | src/wiki/SourcePage.tsx, src/wiki/ResearchView.tsx, src/wiki/research.ts | browser/content test, coverage and wiki browser checks | npm test; npm run test:ui | IMPLEMENTED |
| R-RIGHTS-4 | SPEC §4 RIGHTS | yes | M1/M3 | AC-M1-5, AC-M3-6 | research/embedded-gaps.json and scripts/build_embedded_gaps.py | gap list test, docs count test | npm test | IN PROGRESS |
| R-NAV-1 | SPEC §4 NAV | yes | M1/M2 | AC-M1-3, AC-M2-2, AC-M2-9 | src/wiki/Browse.tsx, src/wiki/Shell.tsx, src/wiki/navigation.ts | taxonomy test, browser test, route, query, storage and data integrity tests | npm test; npm run test:ui | IMPLEMENTED |
| R-NAV-2 | SPEC §4 NAV | yes | M2 | sidebar/drawer, breadcrumbs, TOC, ≥2 related links asserted, AC-M2-9 | src/wiki/Browse.tsx, src/wiki/Shell.tsx, src/wiki/navigation.ts | tests/embedded-wiki.spec.ts, browser test, route, query, storage and data integrity tests | npm run test:ui | IMPLEMENTED |
| R-NAV-3 | SPEC §4 NAV | yes | M2 | AC-M2-3, AC-M2-9 | src/wiki/Browse.tsx, src/wiki/Shell.tsx, src/wiki/navigation.ts | tests/embedded-wiki.spec.ts, browser test, route, query, storage and data integrity tests | npm run test:ui | IMPLEMENTED |
| R-NAV-4 | SPEC §4 NAV | yes | M2 | AC-M2-4 (all raw records in Evidence), AC-M2-9 | src/wiki/Browse.tsx, src/wiki/Shell.tsx, src/wiki/navigation.ts | tests/embedded-wiki.spec.ts, browser test, route, query, storage and data integrity tests | npm run test:ui | IMPLEMENTED |
| R-SWITCH-1 | SPEC §4 SWITCH | yes | M2 | AC-M2-5 | — | tests/embedded-wiki.spec.ts, browser test | npm run test:ui | IMPLEMENTED |
| R-SWITCH-2 | SPEC §4 SWITCH | yes | M2 | AC-M2-4, AC-M2-9 | src/wiki/Browse.tsx, src/wiki/Shell.tsx, src/wiki/navigation.ts | tests/embedded-wiki.spec.ts, browser test, route, query, storage and data integrity tests | npm run test:ui | IMPLEMENTED |
| R-UX-1 | SPEC §4 UX | yes | M2 | brand fonts/tokens used on wiki routes (computed-style test) + rater review, AC-M3-8 | wiki shell, src/ClubPage.tsx, scripts/offline-plugin.ts | tests/embedded-wiki.spec.ts, browser test, browser, citation and offline tests | npm run test:ui | IMPLEMENTED |
| R-UX-2 | SPEC §4 UX | yes | M3 | AC-M3-3, AC-M3-8 | wiki shell, src/ClubPage.tsx, scripts/offline-plugin.ts | browser test, browser, citation and offline tests | npm run test:ui | NOT STARTED |
| R-UX-3 | SPEC §4 UX | yes | M3 | AC-M3-2, AC-M3-8 | wiki shell, src/ClubPage.tsx, scripts/offline-plugin.ts | axe browser test, browser, citation and offline tests | npm run test:ui | NOT STARTED |
| R-UX-4 | SPEC §4 UX | yes | M3 | AC-M3-4, AC-M3-8 | wiki shell, src/ClubPage.tsx, scripts/offline-plugin.ts | offline e2e, browser, citation and offline tests | npm run test:offline | NOT STARTED |
| R-REG-1 | SPEC §4 REG | yes | M3 | AC-M3-1 + club route tests | — | existing ui tests | npm run test:ui | NOT STARTED |
| R-REG-2 | SPEC §4 REG | yes | M3 | AC-M3-1 + redirect tests, AC-M2-9 | wiki routes, search, library, evidence | existing ui/playbook/map tests, route, query, storage and data integrity tests | npm run test:ui | NOT STARTED |
| R-TECH-1 | SPEC §4 TECH | yes | M3 | all six commands exit 0 from clean npm ci | — | CI-equivalent run | see PLANS validation | NOT STARTED |
| R-TECH-2 | SPEC §4 TECH | yes | M1 | inventory --check / inventory.test.ts; importer staleness check, AC-M1-9 | scripts/ | tests/inventory.test.ts, generated output comparison and corruption checks | npm test | VERIFIED |
| R-TECH-3 | SPEC §4 TECH | yes | M1 | AC-M1-2 negative fixtures, AC-M1-7, AC-M1-10 | content/entries, src/wiki/entries.ts | tests/embedded-coverage.test.ts, tests/embedded-coverage.test.ts | npm test | VERIFIED |
| R-TECH-4 | SPEC §4 TECH | yes | M2 | AC-M2-1 | — | tests/embedded-wiki.spec.ts, browser test | npm run test:ui | IMPLEMENTED |
| R-TECH-5 | SPEC §4 TECH | yes | M3 | AC-M3-5 | — | bundle size check | npm run build + size script | NOT STARTED |
| R-PROC-1 | SPEC §4 PROC | yes | all | git log main..feat/embedded-wiki; main == edd2e8c; no remote branch | — | git | git rev-parse main; git ls-remote | NOT STARTED |
| R-PROC-2 | SPEC §4 PROC | yes | all | guardian report per gate recorded in docs/STATUS.md, AC-M4-1 | docs/STATUS.md scorecards and docs/evidence/guardian | docs/STATUS.md, independent Opus scorecard and final guardian reports | manual | NOT STARTED |
| R-PROC-3 | SPEC §4 PROC | yes | M4 | guardian final PASS and rater score ≥ 90, AC-M4-1 | docs/STATUS.md scorecards and docs/evidence/guardian | docs/STATUS.md scorecards, independent Opus scorecard and final guardian reports | manual | NOT STARTED |
