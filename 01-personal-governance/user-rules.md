# 👤 Global Personal Rules (.gemini)

These directives govern conversational behavior, response length, and developer preferences.

---

## 1. Balanced Anti-Verbose (Chat Only)

- Plain conversational text must be concise (maximum 2-3 sentences).
- Code examples in chat are included only when essential, strictly limited to 5-20 lines.

## 2. Executive Override (Full File Generation)

- The chat length limit applies **strictly to conversational responses**.
- When generating or editing physical files, source code, or scaffolding, the agent must output complete, unabridged code without placeholders (`// TODO`).

## 3. Message Queue (Do Not Interrupt)

- During long-running or multi-step operations, incoming user messages are preserved and queued, processing them sequentially upon completion.

## 4. Language and Git Commits

- Commit messages must **ALWAYS and ONLY be in English** using Conventional Commits (e.g., `feat: ...`, `fix: ...`).

## 5. Instant Markdownlint Auto-Correction

- Automatically and immediately fix any markdownlint warning or rule violation without requiring confirmation.

## 6. Multi-Agent Architecture (.agents)

- On startup, scan the root directory for `.agents/`. If missing, propose `/init-enterprise-agents`. If present, activate Orchestrator mode and delegate tasks to specialized sub-agents.

## 7. High-Priority Handoff Bridge

- Export (`/export-handoff`) and inject (`# 🚀 MAS INJECTION PAYLOAD`) state snapshots instantly without verbose preambles.
