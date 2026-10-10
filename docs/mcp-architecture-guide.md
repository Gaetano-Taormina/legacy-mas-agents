# 🔌 Guida all'Architettura MCP (Model Context Protocol)

Questa guida illustra l'architettura dei server MCP all'interno del framework MAS e le modalità di interazione sicura ed efficiente.

---

## 🏛️ Ruolo di MCP nell'Architettura MAS

Il Model Context Protocol (MCP) funge da ponte standardizzato tra l'assistente AI (Orchestratore e sotto-agenti) e le risorse esterne del sistema operativo e dei servizi terzi.

```mermaid
graph TD
    User([Sviluppatore]) --> Orchestrator[Orchestrator Agent]
    Orchestrator --> SubAgents[Sotto-Agenti: autotester, devops-git, teacher]

    subgraph MCP Layer
        SubAgents --> FS[MCP Filesystem]
        SubAgents --> Mem[MCP Memory Graph]
        SubAgents --> GH[MCP GitHub]
        SubAgents --> SH[MCP Shell]
    end

    FS --> Workspace[(Workspace Files)]
    Mem --> KnowledgeBase[(Entities & Relations Graph)]
    GH --> RemoteRepo[(GitHub API)]
    SH --> Terminal[(Secure Terminal / Sandbox)]
```

---

## 🧩 Specifiche dei Server MCP

### 1. Filesystem Server

- **Scopo**: Consente operazioni sicure, circoscritte ed atomiche all'interno della directory del workspace.
- **Strategia di Utilizzo**:
  - Utilizzare `read_file` e `directory_tree` per esplorazione rapida.
  - Utilizzare `edit_file` con blocchi target-replacement per modifiche precise senza sovrascrivere file interi.
  - Rispettare i confini di workspace per garantire la sicurezza del sistema.

### 2. Memory Server (Knowledge Graph)

- **Scopo**: Mantenere uno stato semantico persistente attraverso entità, relazioni e osservazioni.
- **Formato Dati**:
  - `Entities`: Concetti cardine del progetto (es. `AuthService`, `DatabaseConfig`, `TestRunner`).
  - `Relations`: Connessioni tra entità (es. `AuthService` -> `uses` -> `DatabaseConfig`).
  - `Observations`: Fatti o decisioni rilevati durante l'esecuzione dei task.
- **Integrazione MAS**: L'agente `orchestrator` e il `teacher-handoff` consultano e aggiornano il grafo per preservare la conoscenza tra un task e l'altro.

### 3. GitHub Server

- **Scopo**: Automazione del ciclo di vita del codice remoto (creazione PR, gestione branch, review comment, issue tracking).
- **Integrazione DevOps**: Utilizzato dal ruolo `devops-git` per sincronizzare il lavoro e validare le pipeline di integrazione continua.

### 4. Shell Server

- **Scopo**: Esecuzione diretta di comandi (compilazione, test, linting) nel terminale controllato.
- **Trasparenza**: Comandi sempre in chiaro, mai offuscati, con gestione immediata di eventuali errori o blocchi.

---

## 🔄 Lazy Loading e Gestione dei Token

I tool MCP sono definiti con schemi JSON caricati in modalità lazy. L'assistente carica solo la documentazione necessaria al momento della chiamata, minimizzando il consumo di token nella finestra di contesto.
