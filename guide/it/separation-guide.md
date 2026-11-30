# Architectural Separation Guide: MAS engine vs payload vs guide

Questo documento illustra la separazione semantica e architetturale tra il **motore di esecuzione** (`src/`), il **payload operativo** (`mas/`, caricato a ogni startup) e le **guide di riferimento** (`guide/`, esterne al payload).

---

## Governance personale

Le preferenze di comunicazione e interazione con l'assistente AI **non sono versionate in questo repository**: sono configurazione locale dello sviluppatore, fuori dallo scope del MAS.

---

## Motore di esecuzione (`src/`)

JavaScript ESM puro, zero dipendenze, zero build step. Dieci moduli organizzati per responsabilità:

- **`core/state-machine.js`**: stati `IDLE → ACTIVE → TESTING → HEALING → DONE` con transizioni validate; evento `reset` loggato da ogni stato non-IDLE.
- **`core/memory.js`**: persistence su `.mas/` (`state.json`, `context-graph.json`) quando il MAS è inizializzato, con modalità in-memory non persistente pre-init; caricamento del payload `mas/` nel context graph a ogni startup, path default relativi a `PROJECT_ROOT` (indipendenti dal CWD). Singola istanza per processo.
- **`core/orchestrator.js`**: registration degli agenti, routing dei task, self-healing loop. Status del task derivato dallo stato della StateMachine; crash recovery al riavvio; guard single-task esplicito in `submit`.
- **`lifecycle/init.js`**: inizializzazione del MAS e generazione del payload.
- **`lifecycle/lifecycle.js`**: ciclo di export, import e decommission, inclusa la cleanup di `.mas/`.
- **`lifecycle/scripts.js`**: rilevamento dell'inizializzazione e script npm condizionali.
- **`lifecycle/suite-generation.js`**: genera la suite completa dai template `test-templates/` durante init e rimuove i file generati non modificati durante decommission.
- **`cli/menu.js`**: menu interattivo di creazione pre-init e upgrade advanced post-init.
- **`cli/index.js`**: dispatch della CLI (`demo`, `menu`, `init`, `agents`, `tasks`, `state`, `graph`, `payload`, `export`, `import`, `decommission`).
- **`index.js`**: entry point pubblico stabile per `node src/index.js ...`.

**`test/`**: pre-init contiene solo `smoke.test.js`. Init genera 44 test dai template `lifecycle/test-templates/` (45 totali con `smoke.test.js`); `npm test` esegue smoke pre-init e la suite completa post-init. Decommission rimuove i test generati non modificati e preserva le modifiche utente.

---

## Payload MAS (`mas/`) — caricata a ogni startup

Scansionata ricorsivamente da `Memory.loadPayload()` e registrata nel context graph `.mas/context-graph.json`. Le guide di riferimento stanno **all'esterno**, nella cartella `guide/` della root, e non fanno parte del payload:

- **`mas/roles/`**: definizioni dei ruoli agente (`orchestrator`, `autotester`, `teacher-handoff`, più `devops-git` in Init advanced se `.git` è presente).
- **`mas/skills/`**: skill condivise (`autotest-suite`, `code-quality`, più `git-workflow` in Init advanced se `.git` è presente), ognuna con `SKILL.md`.
- **`mas/workflows/`**: procedure operative (`/autotester`, `/export-handoff`, `/import-handoff`, più `/decommission-mas` in Init advanced). L'inizializzazione è automatizzata in `src/lifecycle/init.js` (`npm run mas`), non è un workflow separato.
- **`mas/adr/`**: Architectural Decision Records (`template.md`, `0001-init-mas.md`).
- **`mas/mcp_config.json`**: registrazione dei server MCP reference ufficiali (filesystem, memory, github) eseguiti via `npx -y`.

---

## Ecosistema MCP

- **`mas/mcp_config.json`**: configurazione dei server MCP reference ufficiali (filesystem, memory, github) eseguiti via `npx -y`. GitHub richiede il proprio token via variabile d'ambiente `GITHUB_PERSONAL_ACCESS_TOKEN` — nessun secret nel repo.
- **`guide/it/mcp-architecture-guide.md`**: dettaglio tecnico su come gli agenti invocano i tool MCP.
- **`guide/it/mcp-ecosystem.md`**: guida operativa ai server e gestione lazy/eager tools. Versione inglese delle guide in `guide/en/`.

---

[Torna al README Radice](../../README.md)
