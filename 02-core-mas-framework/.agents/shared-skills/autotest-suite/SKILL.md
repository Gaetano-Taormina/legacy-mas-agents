---
name: autotest-suite
description: Operational procedures for automated test execution and Self-Healing Loops
---

# 🧪 Autotest Suite Skill

## Execution Checklist

1. Execute `pnpm test` (or the configured test runner).
2. If tests pass with exit code 0, advance to the next pipeline step.
3. In case of errors:
   - Capture error output, line numbers, and failing assertions.
   - Apply the minimal targeted fix.
   - Re-run the suite until 100% passing.
