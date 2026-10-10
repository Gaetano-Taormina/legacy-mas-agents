# 🏛️ Legacy MAS & Autotester / MCP Framework

> Repository template e guida architetturale che stabilisce una netta separazione semantica tra **Personal Governance** (regole di conversazione, trasparenza tecnica, convenzioni di commit), il **Framework Tecnico Core MAS** (sistema multi-agente a grafo, Autotester con Self-Healing, gestione ADR e Lifecycle completo) e l'**Ecosistema MCP** (filesystem, memory graph, github, shell).

---

## 🗂️ Mappa Semantica del Repository

```text
legacy-mas-agents/
│
├── 👤 01-personal-governance/        # [LIVELLO PERSONALE] Preferenze soggettive dello sviluppatore
│   ├── user-rules.md                 # 6 Regole Globali + 3 Pilastri di Governance MAS
│   ├── commit-and-chat-policy.md     # Standard Conventional Commits (English) e Anti-Verbose
│   └── README.md                     # Guida all'integrazione con .gemini / IDE
│
├── ⚙️ 02-core-mas-framework/         # [LIVELLO TECNICO CORE] Motore multi-agente agnostico
│   ├── .agents/                      # State Machine, Ruoli, Memoria e Skill
│   │   ├── roles/                    # orchestrator, autotester, devops-git, teacher-handoff
│   │   ├── shared-skills/            # autotest-suite, code-quality, git-workflow
│   │   └── memory/                   # state-log.md, context-graph.json e cartella adr/
│   │       └── adr/                  # Architectural Decision Records (template.md, 0001-...)
│   ├── mcp/                          # Configurazione ed ecosistema MCP
│   │   ├── mcp_config.json           # Definizione server MCP (filesystem, memory, github, shell)
│   │   └── README.md                 # Guida operativa ai server MCP e gestione lazy/eager tools
│   └── workflows/                    # Procedure operative e automazioni
│       ├── init-enterprise-agents.md # Inizializzazione ecosistema MAS
│       ├── autotester.md             # Esecuzione test e Self-Healing Loop autonomo
│       ├── export-handoff.md         # Snapshot contestuale per migrazione rapida
│       ├── import-handoff.md         # Iniezione payload di contesto ad alta priorità
│       └── decommission-mas.md       # Protocollo di autodissoluzione e archiviazione esterna
│
└── 📖 docs/                          # [DOCUMENTAZIONE ARCHITETTURALE]
    ├── separation-guide.md           # Guida alla separazione Personal vs Core MAS
    ├── mcp-architecture-guide.md     # Architettura e integrazione dei server MCP
    ├── mas-lifecycle-guide.md        # Ciclo di vita MAS: Init, Execution, Handoff e Decommissioning
    └── role-matrix.md                # Matrice ruoli, responsabilità e permessi
```

---

## 🧭 Confronto: Personal Governance vs Core MAS vs MCP

| Ambito | 👤 [Personal Governance](01-personal-governance/user-rules.md) | ⚙️ [Core Framework](02-core-mas-framework/workflows/init-enterprise-agents.md) | 🔌 [Ecosistema MCP](02-core-mas-framework/mcp/README.md) |
| :--- | :--- | :--- | :--- |
| **Scopo** | Governa la comunicazione e l'interazione tra AI e sviluppatore. | Governa la cooperazione tra agenti, esecuzione test e gate di qualità. | Estende le capacità dell'assistente con tool atomici sicuri. |
| **Componenti** | Risposte concise in chat, auto-fix markdownlint, commit in inglese, trasparenza tecnica. | Orchestrator, Autotester (Self-Healing), DevOps-Git, Teacher, State Machine, ADR. | Filesystem atomico, Memory Graph persistente, GitHub, Secure Shell. |
| **Riusabilità** | Adattato alle preferenze individuali. | Universale, plug-and-play per qualsiasi stack tecnologico. | Modulare e configurabile via JSON. |

---

## 🚀 Guida Rapida all'Uso

1. **Importare il Core MAS**: Copia la cartella `02-core-mas-framework/.agents/` nella radice del tuo progetto.
2. **Configurare i Server MCP**: Aggiungi la configurazione di [02-core-mas-framework/mcp/mcp_config.json](02-core-mas-framework/mcp/mcp_config.json) nel tuo IDE o ambiente agentico.
3. **Applicare le Regole Personali**: Includi [01-personal-governance/user-rules.md](01-personal-governance/user-rules.md) nei settings globali (`.gemini/config`).
4. **Consultare le Guide Architetturali**: Esplora la cartella [docs/](docs/) per approfondimenti sul [Ciclo di Vita](docs/mas-lifecycle-guide.md), la [Matrice dei Ruoli](docs/role-matrix.md) e la [Separazione Concettuale](docs/separation-guide.md).
