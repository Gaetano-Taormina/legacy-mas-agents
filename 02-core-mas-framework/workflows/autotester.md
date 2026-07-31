---
name: autotester
description: Automated test suite execution with Self-Healing Loop and reporting
---

# Workflow: /autotester

## Purpose

Launch the specialized Autotester agent to execute test suites and trigger the automated Self-Healing Loop upon encountering failures.

## Operational Steps

1. Activate the `autotester` role and load `autotest-suite`.
2. Run the test suite (`pnpm test`).
3. If failures occur, pinpoint the cause, apply a minimal fix, and re-run until all tests pass.
4. Log final test execution outcomes in `memory/state-log.md`.
