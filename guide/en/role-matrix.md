# Role, Responsibility and Permission Matrix MAS

This matrix defines the operational perimeter, constraints and competencies assigned to each agent of the MAS architecture.

---

## Responsibility Table

| Role | Definition File | Main Competencies | Associated Skills | Strict Constraints |
| :--- | :--- | :--- | :--- | :--- |
| **Orchestrator** | `mas/roles/orchestrator.md` | Architectural analysis, task breakdown, sub-agent coordination, automatic ADR issuance. | `code-quality` | **Does not write application code directly**; delegates to sub-agents and manages the State Machine. |
| **Autotester** | `mas/roles/autotester.md` | Test suite execution, error diagnosis, Self-Healing Loop until full resolution. | `autotest-suite` | Intervenes only to make tests pass; produces minimal, targeted changes. |
| **DevOps-Git** | `mas/roles/devops-git.md` | Quality gate verification, commits in English with Conventional format, branch and push management. | `git-workflow` | Blocks task closure if linting or tests fail; commits only in English. |
| **Teacher-Handoff** | `mas/roles/teacher-handoff.md` | Context snapshot export/import (`HANDOFF_TRANSFER.md`), ADR grouping into blocks of 10 for decommissioning. | `code-quality` | Handoff output as pure copy-paste block; no verbose preamble. |

---

## Documental Isolation Rule

Each sub-agent has exclusive visibility on its dedicated skill in `mas/skills/` to avoid context contamination and hallucinations about procedures irrelevant to its role.
