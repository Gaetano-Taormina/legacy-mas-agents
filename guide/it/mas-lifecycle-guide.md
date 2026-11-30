# Guida al Ciclo di Vita del MAS (Multi-Agent System)

Questa guida descrive le quattro fasi operative del ciclo di vita di un ecosistema Multi-Agente (MAS): **Inizializzazione**, **Esecuzione & Self-Healing**, **Handoff & Migrazione** e **Decommissioning & Archiviazione Esterna**.

---

## Panoramica del Flusso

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

## Dettaglio delle Fasi Operative

### 1. Inizializzazione (`npm run mas`)

- **Trigger**: Avvio di un nuovo progetto o assenza della cartella `mas/`.
- **Azioni**:
  1. Creazione dell'albero `mas/` (`roles/`, `skills/`, `workflows/`, `adr/`).
  2. Inizializzazione dello state log (`.mas/state.json`) e del knowledge graph semantico (`.mas/context-graph.json`).
  3. Stesura dell'ADR iniziale `0001-init-mas.md` in `mas/adr/` e generazione di `mas/mcp_config.json`.
  4. Attivazione degli script runtime condizionali e della suite completa (44 test generati + `smoke.test.js`); il menu offre l'import subito dopo la scelta e **Init advanced** aggiunge `devops-git`, `git-workflow` e `/decommission-mas` quando applicabile.

### 2. Esecuzione e Ciclo di Self-Healing (`/autotester`)

- **Ruolo Centrale**: `orchestrator` scompone i task e delega al sotto-agente `autotester`.
- **Self-Healing Loop**:
  1. Esecuzione dei test (`npm test`).
  2. Identificazione mirata del fallimento.
  3. Applicazione del fix atomico minimo.
  4. Ri-esecuzione fino al passaggio del 100% della suite.
- **Validazione DevOps**: `devops-git` verifica i gate di qualità e crea commit in inglese conformi a Conventional Commits.
- **Crash recovery**: se il MAS si riavvia con un task interrotto, al startup il task è marcato `failed` e lo stato normalizzato a `IDLE` — il prossimo task parte pulito.

### 3. Handoff Bridge (`/export-handoff` e `/import-handoff`)

- **Esportazione**: Genera un blocco ad alta priorità `# MAS INJECTION PAYLOAD` in `HANDOFF_TRANSFER.md` contenente solo i delta appresi, lo stato e il comando di ripresa.
- **Importazione**: Il nuovo ambiente inietta il payload ed esegue istantaneamente il task pendente senza overhead.

### 4. Decommissioning e Archiviazione (`npm run mas:decommission` / `/decommission-mas`)

- **Archiviazione Payload e ADR**: Copia `adr/`, `roles/`, `skills/` e `workflows/` in `.mas-archive/<timestamp>/` (escluso `mcp_config.json`, che viene rigenerato da `import`).
- **Riepilogo Finale**: Viene redatto `Decommission-Summary.md` nella directory di archivio con timestamp.
- **Cleanup Runtime**: rimuove `mas/`, `.mas/` e i test generati non modificati, preservando le modifiche utente e `smoke.test.js`, e riallinea gli script di `package.json`.
