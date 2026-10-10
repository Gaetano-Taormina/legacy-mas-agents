# 📖 Architectural Separation Guide: Personal vs Core MAS

Questo documento illustra la logica semantica e architetturale adottata per disaccoppiare la **Governance Personale** dal **Framework MAS Agnostico** e dall'**Ecosistema MCP**.

---

## 👤 1. Livello di Governance Personale (`01-personal-governance/`)

Definisce **come l'assistente AI comunica ed interagisce con lo sviluppatore**:

- **[user-rules.md](../01-personal-governance/user-rules.md)**: Le 6 regole comportamentali (Anti-Verbose, deroga esecutiva su file, coda messaggi, English commits, auto-fix markdownlint, trasparenza tecnica) + 3 pilastri di governance MAS.
- **[commit-and-chat-policy.md](../01-personal-governance/commit-and-chat-policy.md)**: Standard per risposte rapide e formato Conventional Commits.
- **[README.md](../01-personal-governance/README.md)**: Istruzioni di importazione nei settings globali o locali.

> **Obiettivo**: Personalizzazione totale del workflow dello sviluppatore senza modificare il motore di cooperazione tra agenti.

---

## ⚙️ 2. Livello del Framework Core MAS (`02-core-mas-framework/`)

Fornisce un **motore di esecuzione multi-agente agnostico e riutilizzabile**:

- **Ruoli Agente (`.agents/roles/`)**:
  - `orchestrator.md`: Scomposizione dei task, gestione State Machine e redazione automatica ADR.
  - `autotester.md`: Esecuzione test e Self-Healing Loop autonomo.
  - `devops-git.md`: Gatekeeping (`pnpm lint`) e version control rigoroso.
  - `teacher-handoff.md`: Creazione snapshot contestuali per la migrazione e clustering ADR per il decommissioning.
- **Skill Condivise (`.agents/shared-skills/`)**:
  - `autotest-suite/`: Flussi operativi per runner e correzione errori.
  - `code-quality/`: Standard zero-warning e pattern difensivi.
  - `git-workflow/`: Validazioni pre-commit e gestione branch.
- **Memoria Operativa (`.agents/memory/`)**:
  - `state-log.md`: Registro cronologico delle transizioni di stato.
  - `context-graph.json`: Grafo semantico per entità e relazioni.
  - `adr/`: Architectural Decision Records (`template.md`, `0001-init-mas-and-autotester.md`).
- **Ecosistema MCP (`mcp/`)**:
  - [mcp_config.json](../02-core-mas-framework/mcp/mcp_config.json): Registrazione server (filesystem, memory, github, shell).
  - [README.md](../02-core-mas-framework/mcp/README.md): Guida operativa ai server MCP e gestione lazy/eager tools.
- **Workflow Standard (`workflows/`)**:
  - `init-enterprise-agents.md`: Bootstrap infrastruttura MAS.
  - `autotester.md`: Pipeline di test e autoriparazione.
  - `export-handoff.md` / `import-handoff.md`: Ponte contestuale per migrazione rapida.
  - `decommission-mas.md`: Dissoluzione e archiviazione esterna delle decisioni.

---

## 📚 3. Documentazione di Riferimento (`docs/`)

- [🔌 MCP Architecture Guide](mcp-architecture-guide.md): Dettaglio tecnico su come gli agenti invocano i tool MCP.
- [🔄 MAS Lifecycle Guide](mas-lifecycle-guide.md): Diagramma e fasi complete dal bootstrap al congedo.
- [👥 Role Matrix](role-matrix.md): Mappa ruoli, responsabilità e permessi.

---

[⬅️ Torna al README Radice](../README.md)
