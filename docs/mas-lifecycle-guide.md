# 🔄 Guida al Ciclo di Vita del MAS (Multi-Agent System)

Questa guida descrive le quattro fasi operative del ciclo di vita di un ecosistema Multi-Agente (MAS): **Inizializzazione**, **Esecuzione & Self-Healing**, **Handoff & Migrazione** e **Decommissioning & Archiviazione Esterna**.

---

## 🗺️ Panoramica del Flusso

```mermaid
graph TD
    subgraph 1. Initialization
        A[Start Project / Root Scan] -->|No .agents/| B["/init-enterprise-agents"]
        B --> C[Provisioning Roles, Memory & Shared-Skills]
    end

    subgraph 2. Execution & Quality Gates
        C --> D[Orchestrator Mode]
        D -->|Delegation| E[autotester / devops-git]
        E -->|Self-Healing Loop| E
        E -->|State Transition| F[memory/state-log.md & ADR]
    end

    subgraph 3. Context Bridge
        F -->|Migration Request| G["/export-handoff"]
        G --> H["HANDOFF_TRANSFER.md (Payload)"]
        H -->|New MAS Environment| I["/import-handoff"]
        I --> D
    end

    subgraph 4. Decommissioning
        F -->|Project Completed| J["/decommission-mas"]
        J --> K[Group ADRs in adr-XX-YY clusters]
        K --> L[Generate ADR-FINAL-DECOMMISSION-REPORT.md]
        L --> M[Export to External Archive: Desktop or dev/mas-archive]
        M --> N[Purge .agents/ from Workspace]
    end
```

---

## 📋 Dettaglio delle Fasi Operative

### 1. Inizializzazione (`/init-enterprise-agents`)

- **Trigger**: Avvio di un nuovo progetto o assenza della cartella `.agents/`.
- **Azioni**:
  1. Creazione dell'albero `.agents/` (`roles/`, `shared-skills/`, `memory/`).
  2. Inizializzazione dello state log e del knowledge graph semantico.
  3. Redazione dell'ADR iniziale `0001-init-mas-and-autotester.md`.

### 2. Esecuzione e Ciclo di Self-Healing (`/auto-tester`)

- **Ruolo Centrale**: `orchestrator` scompone i task e delega al sotto-agente `autotester`.
- **Self-Healing Loop**:
  1. Esecuzione dei test (`pnpm test`).
  2. Identificazione mirata del fallimento.
  3. Applicazione del fix atomico minimo.
  4. Ri-esecuzione fino al passaggio del 100% della suite.
- **Validazione DevOps**: `devops-git` verifica i gate di qualità (`pnpm lint`) e crea commit in inglese conformi a Conventional Commits.

### 3. Handoff Bridge (`/export-handoff` e `/import-handoff`)

- **Esportazione**: Genera un blocco ad alta priorità `# 🚀 MAS INJECTION PAYLOAD` in `HANDOFF_TRANSFER.md` contenente solo i delta appresi, lo stato e il comando di ripresa.
- **Importazione**: Il nuovo ambiente inietta il payload ed esegue istantaneamente il task pendente senza overhead.

### 4. Decommissioning e Archiviazione Esterna (`/decommission-mas`)

- **Raggruppamento Decisioni**: Gli ADR vengono organizzati in blocchi di 10 (`adr-01-10/`, `adr-11-20/`).
- **Report Finale**: Viene redatto `ADR-FINAL-DECOMMISSION-REPORT.md`.
- **Archiviazione Sicura Esterna**: L'archivio viene salvato su `Desktop/mas-archive/<progetto>` o `dev/mas-archive/<progetto>`, liberando completamente la directory del progetto.
