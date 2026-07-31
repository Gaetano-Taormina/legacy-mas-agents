# 📖 Architectural Separation Guide: Personal vs Core MAS

This document explains the architectural and semantic logic adopted to decouple personal governance from the technical multi-agent framework.

---

## 👤 1. Personal Governance Level (`01-personal-governance/`)

The personal layer defines **how the AI assistant communicates and behaves with the developer**:

- **[user-rules.md](../01-personal-governance/user-rules.md)**: The 7 core rules (Anti-Verbose chat, executive file overrides, queue handling, markdownlint enforcement).
- **[commit-and-chat-policy.md](../01-personal-governance/commit-and-chat-policy.md)**: English Conventional Commit policy and conversational brevity standards.

> **Objective**: Enable full customization of developer preferences without affecting underlying agent collaboration protocols.

---

## ⚙️ 2. Core MAS Framework Level (`02-core-mas-framework/`)

The core layer provides an **agnostic, universal multi-agent execution engine**:

- **Agent Roles (`.agents/roles/`)**:
  - `orchestrator.md`: Task decomposition, state machine oversight, and automatic ADR drafting.
  - `autotester.md`: Test runner execution and automated Self-Healing Loop.
  - `devops-git.md`: Lint gatekeeping (`pnpm lint`) and version control enforcement.
  - `teacher-handoff.md`: Snapshot compilation for rapid context migration.
- **Shared Skills (`.agents/shared-skills/`)**:
  - `autotest-suite/`: Test execution and automated fixing workflows.
  - `code-quality/`: Zero-warning standards and defensive design patterns.
  - `git-workflow/`: Pre-commit validation and Conventional Commit gates.
- **Operational Memory (`.agents/memory/`)**:
  - `state-log.md`: Chronological state transition registry.
  - `context-graph.json`: Semantic graph mapping agents, relationships, and status.
  - `adr/`: Architectural Decision Records (`template.md`, `0001-init-mas-and-autotester.md`).
- **MCP Servers (`mcp/`)**:
  - `mcp_config.json`: Standardized definitions for atomic filesystem access and knowledge graph memory.
- **YAML Workflows (`workflows/`)**:
  - `init-enterprise-agents.md`: Baseline MAS infrastructure setup.
  - `autotester.md`: Self-healing automated testing pipeline.
  - `export-handoff.md` & `import-handoff.md`: Zero-overhead context migration bridge.

---

[⬅️ Back to Root README](../README.md)
