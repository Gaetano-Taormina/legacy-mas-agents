# Ecosistema MCP (Model Context Protocol)

Configurazione e linee guida operative per i server MCP utilizzati dall'architettura MAS.

---

## Server MCP supportati

La configurazione viene generata da `npm run mas` in `mas/mcp_config.json`. Tutti i server sono reference server ufficiali Model Context Protocol, eseguiti via `npx` (nessuna installazione globale richiesta).

| Server | Comando | Scopo principale | Note |
| :--- | :--- | :--- | :--- |
| **filesystem** | `npx -y @modelcontextprotocol/server-filesystem <dir>` | Operazioni atomiche su file e cartelle del workspace | Richiede le directory consentite come argomento (configurate su `C:/dev/projects/legacy-mas-agents`) |
| **memory** | `npx -y @modelcontextprotocol/server-memory` | Knowledge graph persistente per entità, relazioni e fatti operativi | Nessun argomento richiesto |
| **github** | `npx -y @modelcontextprotocol/server-github` | Gestione repository GitHub, issue, PR e revisione del codice | Richiede il proprio token via variabile d'ambiente `GITHUB_PERSONAL_ACCESS_TOKEN` — nessun secret nel repo |

**Shell server rimosso**: `@modelcontextprotocol/server-shell` non è un reference server ufficiale MCP. L'esecuzione di comandi di terminal è demandata ai tool shell locali dell'ambiente agentico, non a un server MCP dedicato.

---

## Configurazione (`mcp_config.json`)

Il file `mas/mcp_config.json` (generato all'init) contiene la registrazione dei server MCP. Note operative:

1. **`npx` come command**: i reference server TypeScript vengono eseguiti on-demand da `npx -y`, scaricando il package al primo uso. Non serve `npm install` nel progetto.
2. **Filesystem — directory consentite**: l'ultimo argomento degli `args` è la directory consentita. Modificala secondo le tue esigenze (es. aggiungi altre cartelle di `C:/dev/projects`).
3. **GitHub — token personale via env**: il config nel repo **non contiene alcun token**. Ogni utente esporta il **proprio** `GITHUB_PERSONAL_ACCESS_TOKEN` come variabile d'ambiente prima dell'avvio:

   ```bash
   # PowerShell
   $env:GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."
   # bash
   export GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."
   ```

   Il server legge la variabile di sistema: non aggiungere campo `env` vuoto in `mcp_config.json`, altrimenti alcuni client MCP sovrascrivono la variabile con stringa vuota.
4. **Integrazione IDE**: referencia questo file nella configurazione MCP del tuo IDE (Copilot, Cursor, Cline, ecc.).

---

## Best practices e trasparenza operativa

1. **Lazy loading**: i tool dei server MCP vengono caricati on-demand leggendo lo schema associato per risparmiare token e contesto.
2. **Operazioni atomiche**: prediligere modifiche atomiche e sicure tramite tool dedicati (`edit_file` / `replace_file_content`) rispetto a sovrascritture totali incontrollate.
3. **Persistenza semantica**: usare il server `memory` per archiviare decisioni architetturali e relazioni tra componenti che devono sopravvivere ai cambi di sessione o task.
4. **Nessun offuscamento**: rispettare sempre il principio di trasparenza esecutiva.
5. **Secrets fuori dal repo**: non committare token veri in `mcp_config.json` — usare variabili d'ambiente.
