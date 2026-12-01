# Legacy MAS — Multi-Agent System core

## Italiano

MAS funzionante in **JavaScript ESM puro: zero dipendenze, zero build step**.
A ogni startup il MAS si avvia con il proprio payload: **skill, roles, workflows e ADR** (`mas/`), caricati nel context graph persistente (`.mas/`). Le guide di riferimento stanno all'esterno, in `guide/`.

### Struttura (stato pre-init)

```
legacy-mas-agents/
├── package.json            # {"type":"module"} + script MAS (test, mas + runtime condizionali)
├── src/                    # motore MAS (10 moduli JS)
│   ├── index.js            # entry point stabile della CLI
│   ├── cli/
│   │   ├── index.js        # dispatch della CLI
│   │   └── menu.js         # menu di creazione / conferma upgrade
│   ├── core/
│   │   ├── state-machine.js # IDLE → ACTIVE → TESTING → HEALING → DONE
│   │   ├── memory.js        # persistence .mas/ + loadPayload() a startup
│   │   └── orchestrator.js  # registration agenti, routing, self-healing loop
│   └── lifecycle/
│       ├── init.js          # bootstrap: initMas()
│       ├── lifecycle.js     # export/import/decommission
│       ├── scripts.js       # conditional npm scripts
│       ├── suite-generation.js # genera/rimuove i test generati
│       └── test-templates/  # template della suite completa
├── test/                   # 1 smoke pre-init; 45 test dopo init
│   └── smoke.test.js       # smoke test pre-init
└── guide/                  # guide di riferimento
    ├── it/                 # edizione italiana (5 guide)
    └── en/                 # edizione inglese (5 guide)
```

> `mas/` (payload) e `.mas/` (stato runtime) **non sono versionate**: si generano con `npm run mas` (menu Init base o Init advanced). `.mas/` viene creato solo dall'init, il demo pre-init usa memoria non persistente e decommission rimuove `.mas/`. Gli script `mas:state`, `mas:export`, `mas:import` e `mas:decommission` sono disponibili solo dopo l'inizializzazione.

### Uso

```bash
node src/index.js demo     # task demo end-to-end con self-healing
node src/index.js payload  # skill, roles, workflows, ADR caricati a startup
node src/index.js state    # stato MAS + task persistiti
node src/index.js graph    # context graph completo (payload + task + agenti)
node src/index.js tasks    # task (persistiti dopo init)
node src/index.js agents   # agenti registrati
npm test                   # pre-init: smoke; post-init: suite completa
npm run mas                # pre-init: Demo/Init; post-init: y/N upgrade
npm run mas:state          # stato MAS (dopo init)
npm run mas:export         # genera HANDOFF_TRANSFER.md (dopo init)
npm run mas:import -- <percorso-mas>  # import MAS (dopo init)
npm run mas:decommission   # decommission (dopo init; --yes salta conferma)
```

Il menu chiede subito se importare un MAS dopo Init base/advanced. Dopo l'inizializzazione `npm run mas` chiede direttamente `Upgrade to advanced? [y/N]`. Prima di init `npm test` esegue solo `test/smoke.test.js`; dopo init esegue tutta la suite generata da init. Decommission rimuove i test generati non modificati e preserva `smoke.test.js`.

Nessun `npm install`, nessun build: serve solo Node.js.

### Comportamento runtime

- **Single-task**: la StateMachine è una e globale — il MAS elabora un task alla volta; submit concorrenti vengono respinti con errore esplicito.
- **Crash recovery**: al riavvio, i task interrotti (`pending`/`running`/`testing`/`healing`) sono marcati `failed` e lo stato normalizzato a `IDLE`.
- **Stato corrotto**: `state.json` illeggibile → warning e riparto da stato vuoto; `masState` sconosciuto → normalizzato a `IDLE`.
- **CWD-independent**: i path default (`.mas/`, `mas/`) sono relativi alla root del progetto, non alla directory da cui lanci la CLI.

### MCP servers

Configurazione generata da init in `mas/mcp_config.json` — reference server ufficiali eseguiti via `npx -y`:

- **filesystem**: directory consentita configurata su `C:/dev/projects/legacy-mas-agents` (modificabile negli `args`).
- **memory**: knowledge graph persistente, nessun argomento richiesto.
- **github**: richiede il **proprio token** via variabile d'ambiente — nessun secret nel repo. Ogni utente esporta il proprio token prima dell'uso:

  ```bash
  # PowerShell
  $env:GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."
  # bash
  export GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."
  ```

Dettagli in [`guide/it/mcp-architecture-guide.md`](guide/it/mcp-architecture-guide.md) e [`guide/it/mcp-ecosystem.md`](guide/it/mcp-ecosystem.md) (edizione inglese in `guide/en/`).

### Ciclo di vita

Vedi [`guide/it/mas-lifecycle-guide.md`](guide/it/mas-lifecycle-guide.md) (edizione inglese in `guide/en/`). Decisioni architetturali generate in `mas/adr/`. Separazione engine vs payload vs guide in [`guide/it/separation-guide.md`](guide/it/separation-guide.md).

---

## English

Working MAS in **pure ESM JavaScript: zero dependencies, zero build step**.
At every startup the MAS boots with its own payload: **skills, roles, workflows and ADRs** (`mas/`), loaded into the persistent context graph (`.mas/`). Reference guides live outside, in `guide/`.

### Structure (pre-init state)

```
legacy-mas-agents/
├── package.json            # {"type":"module"} + MAS scripts (test, mas + conditional runtime)
├── src/                    # MAS engine (10 JS modules)
│   ├── index.js            # stable public CLI entry point
│   ├── cli/
│   │   ├── index.js        # CLI dispatch
│   │   └── menu.js         # creation menu / upgrade confirmation
│   ├── core/
│   │   ├── state-machine.js # IDLE → ACTIVE → TESTING → HEALING → DONE
│   │   ├── memory.js        # .mas/ persistence + loadPayload() at startup
│   │   └── orchestrator.js  # agent registration, routing, self-healing loop
│   └── lifecycle/
│       ├── init.js          # bootstrap: initMas()
│       ├── lifecycle.js     # export/import/decommission
│       ├── scripts.js       # conditional npm scripts
│       ├── suite-generation.js # generate/remove generated tests
│       └── test-templates/  # full test suite templates
├── test/                   # 1 pre-init smoke; 45 tests generated by init
│   └── smoke.test.js       # pre-init smoke test
└── guide/                  # reference guides
    ├── it/                 # Italian edition (5 guides)
    └── en/                 # English edition (5 guides)
```

> `mas/` (payload) and `.mas/` (runtime state) **are not versioned**: they are generated with `npm run mas` (Init base or Init advanced menu). `.mas/` is created only by init, the pre-init demo uses non-persistent memory, and decommission removes `.mas/`. The `mas:state`, `mas:export`, `mas:import`, and `mas:decommission` scripts are available only after initialization.

### Usage

```bash
node src/index.js demo     # demo task end-to-end with self-healing
node src/index.js payload  # skills, roles, workflows, ADRs loaded at startup
node src/index.js state    # MAS state + persisted tasks
node src/index.js graph    # full context graph (payload + tasks + agents)
node src/index.js tasks    # tasks (persisted after init)
node src/index.js agents   # registered agents
npm test                   # pre-init: smoke; post-init: full suite
npm run mas                # pre-init: Demo/Init; post-init: y/N upgrade
npm run mas:state          # MAS state (after init)
npm run mas:export         # generates HANDOFF_TRANSFER.md (after init)
npm run mas:import -- <mas-path>  # import MAS (after init)
npm run mas:decommission   # decommission (after init; --yes skips confirmation)
```

The menu asks immediately whether to import a MAS after Init base/advanced. After initialization `npm run mas` asks directly `Upgrade to advanced? [y/N]`. Before init `npm test` runs only `test/smoke.test.js`; after init it runs the full suite generated by init. Decommission removes unchanged generated tests and preserves `smoke.test.js`.

No `npm install`, no build: only Node.js is needed.

### Runtime behavior

- **Single-task**: the StateMachine is one and global — the MAS processes one task at a time; concurrent submits are rejected with an explicit error.
- **Crash recovery**: at restart, interrupted tasks (`pending`/`running`/`testing`/`healing`) are marked `failed` and the state normalized to `IDLE`.
- **Corrupted state**: unreadable `state.json` → warning and restart from empty state; unknown `masState` → normalized to `IDLE`.
- **CWD-independent**: default paths (`.mas/`, `mas/`) are relative to the project root, not to the directory you launch the CLI from.

### MCP servers

Configuration generated by init in `mas/mcp_config.json` — official reference servers executed via `npx -y`:

- **filesystem**: allowed directory configured on `C:/dev/projects/legacy-mas-agents` (changeable in `args`).
- **memory**: persistent knowledge graph, no argument required.
- **github**: requires your **own token** via environment variable — no secret in the repo. Each user exports their token before use:

  ```bash
  # PowerShell
  $env:GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."
  # bash
  export GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."
  ```

Details in [`guide/en/mcp-architecture-guide.md`](guide/en/mcp-architecture-guide.md) and [`guide/en/mcp-ecosystem.md`](guide/en/mcp-ecosystem.md) (Italian edition in `guide/it/`).

### Life cycle

See [`guide/en/mas-lifecycle-guide.md`](guide/en/mas-lifecycle-guide.md) (Italian edition in `guide/it/`). Architectural decisions generated in `mas/adr/`. Engine vs payload vs guide separation in [`guide/en/separation-guide.md`](guide/en/separation-guide.md).
