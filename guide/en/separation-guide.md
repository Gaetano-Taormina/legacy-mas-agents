# Architectural Separation Guide: MAS engine vs payload vs guide

This document illustrates the semantic and architectural separation between the **execution engine** (`src/`), the **operational payload** (`mas/`, loaded at every startup) and the **reference guides** (`guide/`, outside the payload).

This is the English edition. The Italian edition is in `guide/it/`.

---

## Personal governance

Preferences for communication and interaction with the AI assistant **are not versioned in this repository**: they are local developer configuration, outside the MAS scope.

---

## Execution engine (`src/`)

Pure ESM JavaScript, zero dependencies, zero build step. Ten modules organized by responsibility:

- **`core/state-machine.js`**: states `IDLE → ACTIVE → TESTING → HEALING → DONE` with validated transitions; `reset` event logged from every non-IDLE state.
- **`core/memory.js`**: persistence on `.mas/` (`state.json`, `context-graph.json`) when initialized, with a non-persistent in-memory mode before init; payload `mas/` loading into the context graph at every startup, default paths relative to `PROJECT_ROOT` (CWD-independent). Single instance per process.
- **`core/orchestrator.js`**: agent registration, task routing, self-healing loop. Task status derived from the StateMachine state; crash recovery at restart; explicit single-task guard in `submit`.
- **`lifecycle/init.js`**: MAS initialization and payload generation.
- **`lifecycle/lifecycle.js`**: export, import, and decommission lifecycle, including `.mas/` cleanup.
- **`lifecycle/scripts.js`**: initialization detection and conditional npm scripts.
- **`lifecycle/suite-generation.js`**: generates the full test suite from `test-templates/` during init and removes unchanged generated files during decommission.
- **`cli/menu.js`**: creation/demo menu before init and advanced upgrade after init.
- **`cli/index.js`**: CLI dispatch (`demo`, `menu`, `init`, `agents`, `tasks`, `state`, `graph`, `payload`, `export`, `import`, `decommission`).
- **`index.js`**: stable public entry point for `node src/index.js ...`.

**`test/`**: pre-init contains only `smoke.test.js`. Init generates 44 tests from `lifecycle/test-templates/` (45 total with `smoke.test.js`); `npm test` runs smoke before init and the full suite after init. Decommission removes unchanged generated tests and preserves user edits.

---

## MAS Payload (`mas/`) — loaded at every startup

Recursively scanned by `Memory.loadPayload()` and registered in the context graph `.mas/context-graph.json`. Reference guides live **outside**, in the `guide/` folder of the root, and are not part of the payload:

- **`mas/roles/`**: agent role definitions (`orchestrator`, `autotester`, `teacher-handoff`, plus `devops-git` in Init advanced when `.git` exists).
- **`mas/skills/`**: shared skills (`autotest-suite`, `code-quality`, plus `git-workflow` in Init advanced when `.git` exists), each with `SKILL.md`.
- **`mas/workflows/`**: operational procedures (`/autotester`, `/export-handoff`, `/import-handoff`, plus `/decommission-mas` in Init advanced). Initialization is automated in `src/lifecycle/init.js` (`npm run mas`), not a separate workflow.
- **`mas/adr/`**: Architectural Decision Records (`template.md`, `0001-init-mas.md`).
- **`mas/mcp_config.json`**: registration of official MCP reference servers (filesystem, memory, github) executed via `npx -y`.

---

## MCP Ecosystem

- **`mas/mcp_config.json`**: configuration of official MCP reference servers (filesystem, memory, github) executed via `npx -y`. GitHub requires your own token via environment variable `GITHUB_PERSONAL_ACCESS_TOKEN` — no secret in the repo.
- **`guide/en/mcp-architecture-guide.md`**: technical detail on how agents invoke MCP tools.
- **`guide/en/mcp-ecosystem.md`**: operational guide to servers and lazy/eager tools management. Italian edition of the guides in `guide/it/`.

---

[Back to Root README](../../README.md)
