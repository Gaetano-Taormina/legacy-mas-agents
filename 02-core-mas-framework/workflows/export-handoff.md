---
name: export-handoff
description: High-priority, zero-overhead snapshot exporter for seamless MAS environment migration
---

# Workflow: /export-handoff

## Purpose

Export the current MAS state, learned rule deltas, and tool optimizations into a portable payload (`HANDOFF_TRANSFER.md`).

## Operational Steps

1. Invoke the `teacher-handoff` role to assemble `HANDOFF_TRANSFER.md`.
2. Format as a clean copy-paste block with `# 🚀 MAS INJECTION PAYLOAD`.
3. Provide single-line confirmation containing the output file path.
