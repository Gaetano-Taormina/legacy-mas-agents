---
name: import-handoff
description: High-priority context payload injection and immediate task resumption
---

# Workflow: /import-handoff

## Purpose

Receive a `# 🚀 MAS INJECTION PAYLOAD` block and immediately activate roles, MCP configurations, and state in the target environment.

## Operational Steps

1. Parse the injection payload block.
2. Apply rule overrides and MCP tool mappings.
3. Immediately resume the specified first operational step without redundant prompts.
