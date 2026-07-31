# 🏛️ Legacy MAS & Autotester / MCP Framework

> Legacy repository template establishing a clear semantic separation between **Personal Governance** (developer preferences, concise chat style, commit policies) and the **Core MAS Technical Framework** (graph-based Multi-Agent System, Autotester with Self-Healing, and MCP server tools).

---

## 🗂️ Semantic Repository Map

```text
legacy-mas-agents/
│
├── 👤 01-personal-governance/        # [PERSONAL] Subjective preferences and style rules
│   ├── user-rules.md                 # 7 Global Rules (Anti-verbose chat, Executive override, etc.)
│   └── commit-and-chat-policy.md     # Interaction conventions and English commit policies
│
├── ⚙️ 02-core-mas-framework/         # [CORE TECHNICAL] Agnostic multi-agent architecture
│   ├── .agents/                      # State Machine, Roles, and Memory
│   │   ├── roles/                    # orchestrator, autotester, devops-git, teacher-handoff
│   │   ├── shared-skills/            # autotest-suite, code-quality, git-workflow
│   │   └── memory/                   # state-log.md, context-graph.json, and adr/ directory
│   │       └── adr/                  # Architectural Decision Records (template.md, 0001-...)
│   ├── mcp/                          # Filesystem and memory graph server configurations
│   │   └── mcp_config.json
│   └── workflows/                    # Operational procedures with YAML frontmatter
│       ├── init-enterprise-agents.md # MAS ecosystem initialization
│       ├── autotester.md             # Automated test execution and self-healing loop
│       ├── export-handoff.md         # Zero-overhead snapshot exporter
│       └── import-handoff.md         # High-priority context payload injection
│
└── 📖 docs/
    └── separation-guide.md           # Deep dive into Personal vs Core architectural logic
```

---

## 🧭 Quick Comparison: Personal vs Core

| Scope | 👤 [Personal Level](01-personal-governance/user-rules.md) | ⚙️ [Core Framework](02-core-mas-framework/workflows/init-enterprise-agents.md) |
| :--- | :--- | :--- |
| **Purpose** | Governs how the AI communicates and interacts with you. | Governs how agents collaborate, run test suites, and enforce gates. |
| **Components** | Concise chat responses, markdownlint auto-fix, English commits. | Orchestrator, Autotester (Self-Healing), MCP servers, ADRs, State Machine. |
| **Reusability** | Tailored to individual developer preferences. | Universal, plug-and-play architecture for any codebase or tech stack. |

---

## 🚀 Quickstart Guide

1. **Import Core MAS + Autotester**: Copy the `02-core-mas-framework/.agents/` directory into your project root.
2. **Apply Personal Rules**: Include `01-personal-governance/user-rules.md` in your global `.gemini` settings.
3. **Architectural Overview**: Read the [Separation Guide](docs/separation-guide.md).
