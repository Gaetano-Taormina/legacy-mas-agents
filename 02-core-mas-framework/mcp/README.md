# 🔌 Ecosistema MCP (Model Context Protocol)

Questo modulo raccoglie la configurazione standard e le linee guida operative per i server MCP utilizzati dall'architettura MAS.

---

## 🗂️ Server MCP Supportati

| Server | Tipo di Caricamento | Scopo Principale | Tool Tipici |
| :--- | :--- | :--- | :--- |
| **filesystem** | Lazy | Operazioni atomiche su file e cartelle del workspace | `read_file`, `write_file`, `edit_file`, `directory_tree`, `search_files` |
| **memory** | Lazy | Knowledge Graph persistente per entità, relazioni e fatti operativi | `create_entities`, `create_relations`, `add_observations`, `read_graph`, `search_nodes` |
| **github** | Lazy | Gestione repository GitHub, issue, PR e revisione del codice | `create_pull_request`, `list_issues`, `merge_pull_request`, `search_code` |
| **shell** | Lazy | Esecuzione controllata e trasparente di comandi terminale | `execute_command` |

---

## ⚙️ Configurazione (`mcp_config.json`)

Il file [mcp_config.json](mcp_config.json) contiene la registrazione standard dei server MCP. Per attivarli nel proprio ambiente di sviluppo:

1. **Integrazione Globale**: Copia i server in `~/.gemini/antigravity-ide/mcp/` o nel file di configurazione MCP dell'IDE.
2. **Integrazione di Workspace**: Referenzia i server tramite il file di configurazione del progetto.

---

## 🛡️ Best Practices e Trasparenza Operativa

1. **Lazy Loading**: I tool dei server MCP vengono caricati on-demand leggendo lo schema associato per risparmiare token e contesto.
2. **Operazioni Atomiche**: Prediligere modifiche atomiche e sicure tramite tool dedicati (`edit_file` / `replace_file_content`) rispetto a sovrascritture totali incontrollate.
3. **Persistenza Semantica**: Usare il server `memory` per archiviare decisioni architetturali e relazioni tra componenti che devono sopravvivere ai cambi di sessione o task.
4. **Nessun Offuscamento**: Rispettare sempre il principio di trasparenza esecutiva.
