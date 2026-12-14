# Nightly log

What each nightly run found and did, newest first (CLAUDE.md *Modes of development*): the audit, test and
ui-check results with the change in goal scores, bugs fixed with their commits, flaky tests, doc changes,
proposed goal or requirement changes for you to accept, and what was shelved with the question each waits on.
Each run starts from the last `nightly-…` tag.

## 2026-12-13 · nightly run (code steps only)
**On:** `key-story` at 3f59241 with uncommitted changes, 30 commit(s) since the start. **AI use:** $0.00 of $25 as API-price equivalent (subscription: a measure, not a bill). Full report: `reports/nightly-2026-12-13.html`.
- audit: failed · 8s · A High finding is open: it is fixed before other work, and bin/deploy refuses (AUDIT.md §2).
- test: passed · 3s · 657/657 checks pass
- ui-webkit: passed · 94s ·   13 passed · 9 known (an open finding) · 0 failed · 2 UI-rule finding(s) · 0 request(s) to another site · 93s
- ui-chromium: passed · 80s ·   13 passed · 9 known (an open finding) · 0 failed · 2 UI-rule finding(s) · 0 request(s) to another site · 78s
- goal-health: passed · 0s · Dashboard: .goal-health/index.html
**Audit:** 29 High · 6 Medium · 4 Low.
**Scores:** G1 38% · G2 59% · G3 44% · G4 40% · G5 59% · G6 29% · G7 25% · G8 54% · G9 41%
