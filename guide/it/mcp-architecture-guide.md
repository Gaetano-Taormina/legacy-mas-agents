# Guida all'Architettura MCP (Model Context Protocol)

Questa guida illustra l'architettura dei server MCP all'interno del framework MAS e le modalità di interazione sicura ed efficiente.

---

## Ruolo di MCP nell'Architettura MAS

Il Model Context Protocol (MCP) funge da ponte standardizzato tra l'assistente AI (Orchestratore e sotto-agenti) e le risorse esterne del sistema operativo e dei servizi terzi.

```mermaid
graph TD
    User([Sviluppatore]) --> Orchestrator[Orchestrator Agent]
    Orchestrator --> SubAgents[Sotto-Agenti: autotester, devops-git, teacher]

    subgraph MCP Layer
        SubAgents --> FS[MCP Filesystem]
        SubAgents --> Mem[MCP Memory Graph]
        SubAgents --> GH[MCP GitHub]
    end

    FS --> Workspace[(Workspace Files)]
    Mem --> KnowledgeBase[(Entities & Relations Graph)]
    GH --> RemoteRepo[(GitHub API)]
```

La configurazione dei server viene generata da `npm run mas` in `mas/mcp_config.json`: tutti eseguiti via `npx -y` come reference server ufficiali.

---

## Specifiche dei Server MCP

### 1. Filesystem Server

- **Scopo**: consente operazioni sicure, circoscritte ed atomiche all'interno della directory del workspace.
- **Avvio**: `npx -y @modelcontextprotocol/server-filesystem <directory-consentita>`.
- **Directory consentite**: passato come ultimo argomento degli `args` in `mcp_config.json` (default: `C:/dev/projects/legacy-mas-agents`). Senz'argomento il server fallisce l'inizializzazione.
- **Strategia di Utilizzo**:
  - Utilizzare `read_file` e `directory_tree` per esplorazione rapida.
  - Utilizzare `edit_file` con blocchi target-replacement per modifiche precise senza sovrascrivere file interi.
  - Rispettare i confini di workspace per garantire la sicurezza del sistema.

### 2. Memory Server (Knowledge Graph)

- **Scopo**: mantenere uno stato semantico persistente attraverso entità, relazioni e osservazioni.
- **Avvio**: `npx -y @modelcontextprotocol/server-memory` (nessun argomento richiesto).
- **Formato Dati**:
  - `Entities`: Concetti cardine del progetto (es. `AuthService`, `DatabaseConfig`, `TestRunner`).
  - `Relations`: Connessioni tra entità (es. `AuthService` -> `uses` -> `DatabaseConfig`).
  - `Observations`: Fatti o decisioni rilevate durante l'esecuzione dei task.
- **Integrazione MAS**: l'agente `orchestrator` e il `teacher-handoff` consultano e aggiornano il grafo per preservare la conoscenza tra un task e l'altro.

### 3. GitHub Server

- **Scopo**: automazione del ciclo di vita del codice remoto (creazione PR, gestione branch, review comment, issue tracking).
- **Avvio**: `npx -y @modelcontextprotocol/server-github`.
- **Autenticazione**: ogni utente esporta il **proprio** token come variabile d'ambiente `GITHUB_PERSONAL_ACCESS_TOKEN` (PowerShell: `$env:GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."`; bash: `export GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."`). Il repo non contiene alcun secret: il server legge la variabile di sistema.
- **Integrazione DevOps**: utilizzato dal ruolo `devops-git` per sincronizzare il lavoro e validare le pipeline di integrazione continua.

> **Nota**: il precedente `shell` server (`@modelcontextprotocol/server-shell`) è stato rimosso perché non è un reference server ufficiale MCP.

---

## Lazy Loading e Gestione dei Token

I tool MCP sono definiti con schemi JSON caricati in modalità lazy. L'assistente carica solo la documentazione necessaria al momento della chiamata, minimizzando il consumo di token nella finestra di contesto.
