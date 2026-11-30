# Guide to the MAS Life Cycle (Multi-Agent System)

This guide describes the four operational phases of a Multi-Agent System (MAS) ecosystem life cycle: **Initialization**, **Execution & Self-Healing**, **Handoff & Migration** and **Decommissioning & External Archiving**.

An English version lives in `guide/en/`; this file is the English edition. The Italian edition is in `guide/it/`.

---

## Flow Overview

```mermaid
graph TD
    subgraph 1. Initialization
        A[Start Project / Root Scan] -->|No mas/| B["npm run mas"]
        B --> C[Provisioning Roles, Skills, Doc & ADR]
    end

    subgraph 2. Execution & Quality Gates
        C --> D[Orchestrator Mode]
        D -->|Delegation| E[autotester / devops-git]
        E -->|Self-Healing Loop| E
        E -->|State Transition| F[.mas/state.json & mas/adr/]
    end

    subgraph 3. Context Bridge
        F -->|Migration Request| G["/export-handoff"]
        G --> H["HANDOFF_TRANSFER.md (Payload)"]
        H -->|New MAS Environment| I["/import-handoff"]
        I --> D
    end

    subgraph 4. Decommissioning
        F -->|Project Completed| J["npm run mas:decommission"]
        J --> K["Archive ADRs & payload in .mas-archive/&lt;timestamp&gt;/"]
        K --> L[Generate Decommission-Summary.md]
        L --> M[Purge mas/, .mas/ & unchanged generated tests]
    end
```

---

## Detail of the Operational Phases

### 1. Initialization (`npm run mas`)

- **Trigger**: Start of a new project or absence of the `mas/` folder.
- **Actions**:
  1. Creation of the `mas/` tree (`roles/`, `skills/`, `workflows/`, `adr/`).
  2. Initialization of the state log (`.mas/state.json`) and the semantic knowledge graph (`.mas/context-graph.json`).
  3. Drafting of the initial ADR `0001-init-mas.md` in `mas/adr/` and `mas/mcp_config.json`.
  4. Enabling conditional runtime scripts and the full test suite (44 generated tests + `smoke.test.js`); the menu offers import immediately after the init choice, and **Init advanced** also provisions `devops-git`, `git-workflow`, and `/decommission-mas` when applicable.

### 2. Execution and Self-Healing Cycle (`/autotester`)

- **Central Role**: `orchestrator` breaks down tasks and delegates to the `autotester` sub-agent.
- **Self-Healing Loop**:
  1. Test execution (`npm test`).
  2. Targeted identification of the failure.
  3. Application of the minimal atomic fix.
  4. Re-run until 100% of the suite passes.
- **DevOps Validation**: `devops-git` verifies the quality gates and creates commits in English compliant with Conventional Commits.
- **Crash recovery**: if the MAS restarts with an interrupted task, at startup the task is marked `failed` and the state normalized to `IDLE` — the next task starts clean.

### 3. Handoff Bridge (`/export-handoff` and `/import-handoff`)

- **Export**: Generates a high-priority block `# MAS INJECTION PAYLOAD` in `HANDOFF_TRANSFER.md` containing only the learned deltas, the state and the resume command.
- **Import**: The new environment injects the payload and immediately executes the pending task without overhead.

### 4. Decommissioning and Archiving (`npm run mas:decommission` / `/decommission-mas`)

- **Payload & ADR Archiving**: Copies `adr/`, `roles/`, `skills/`, and `workflows/` into `.mas-archive/<timestamp>/` (excluding `mcp_config.json`, which `import` regenerates fresh).
- **Final Summary**: `Decommission-Summary.md` is drafted inside the timestamped archive directory.
- **Runtime Cleanup**: removes `mas/`, `.mas/`, and unchanged generated tests while preserving modified tests and `smoke.test.js`, and reconciles `package.json` scripts.
