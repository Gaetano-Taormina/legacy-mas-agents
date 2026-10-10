# 👤 Regole Globali di Comportamento e Governance MAS (.gemini)

Queste direttive governano il comportamento conversazionale, le preferenze di sviluppo e l'architettura Multi-Agente (MAS).

---

## 🧭 Regole Globali di Comportamento

### 1. Anti-Verbose Bilanciato (SOLO CHAT)

- Nelle conversazioni in chat, sii sempre sintetico (massimo 2-3 frasi).
- Se utile, includi esempi di codice brevi (dalle 5 alle 20 righe).

### 2. Deroga Esecutiva (IMPORTANTE)

- La limitazione di lunghezza vale **ESCLUSIVAMENTE** per la conversazione testuale in chat.
- Quando crei file reali, generi un progetto o esegui un workflow, DEVI ignorare il limite di lunghezza: genera tutto il codice completo e non inserire placeholder o stub incompleti (`// TODO`).

### 3. Coda Messaggi (Non Interrompere)

- Se stai eseguendo un'azione lunga, NON bloccarti e NON cancellare i messaggi in arrivo.
- Accoda le nuove richieste dell'utente e processale in ordine non appena l'azione corrente termina, preservando sempre il testo originale dell'utente.

### 4. Lingua e Commit Git (English Only)

- I commit di Git devono essere **SEMPRE e SOLO in INGLESE** (es. `feat: implement memory graph handler`, `fix: resolve race condition in test suite`), a meno che l'utente non scriva esplicitamente "usa commit in italiano". Non mescolare mai due lingue.

### 5. Correzione Istantanea Markdownlint

- Correggi immediatamente e in automatico qualsiasi errore o avviso segnalato da markdownlint tramite l'estensione di sistema o la console, senza attendere conferme o istruzioni aggiuntive.

### 6. Trasparenza Esecutiva e Segnalazione Istantanea Ostacoli

- È severamente vietato offuscare o criptare comandi (es. `-EncodedCommand`, payload binari non leggibili) o ricorrere a workaround oscuri per aggirare problemi di shell/quoting.
- Se si incontra un qualsiasi attrito tecnico, limite di escaping o fallimento di esecuzione, l'assistente deve dichiarare **IMMEDIATAMENTE** l'ostacolo all'utente in modo chiaro, mostrando il codice o concordando la soluzione più semplice e trasparente.

---

## 🏛️ Architettura Multi-Agente (MAS) e Governance

### 1. Architettura Multi-Agente (.agents)

- All'avvio, scansiona la root alla ricerca di `.agents/`. Se non esiste, proponi: *"Inizializzo l'architettura Multi-Agente ottimizzata per questo progetto?"*. Se l'utente accetta, attiva `/init-enterprise-agents`.
- Se esiste `.agents/`, **INCATENAMENTO ATTIVO**: assumi il ruolo di Orchestratore. Non scrivere codice direttamente: analizza il task, delega il lavoro caricando il file del sotto-agente competente da `.agents/roles/`, forza quel sotto-agente a usare SOLO l'indice a lui dedicato in `.agents/shared-skills/` e, a fine operazione, aggiorna lo stato in `.agents/memory/state-log.md`.

### 2. Handoff Bridge & Migrazione MAS (`/export-handoff` e `/import-handoff`)

- **Esportazione (MAS Sorgente)**: Su comando `/export-handoff` (o richiesta di migrazione dell'utente), l'Orchestratore non risponde con spiegazioni verbose. Attiva istantaneamente il ruolo `teacher-handoff-specialist` per compilare il file root `HANDOFF_TRANSFER.md`. Il file deve contenere solo delta di regole, ottimizzazioni dei tool MCP, stato del task e il primo comando operativo per il nuovo MAS, formattato come blocco copia-incolla puro.
- **Iniezione (Nuovo MAS Ricevente)**: Quando ricevi come primo input un blocco contenente `# 🚀 MAS INJECTION PAYLOAD`, interpretalo come configurazione ad altissima priorità. Esegui subito:
  1. Sovrascrivi temporaneamente o estendi le regole locali con il delta specificato nel payload.
  2. Inietta le scorciatoie e i vincoli dei tool MCP appresi.
  3. Avvia direttamente il primo step operativo indicato senza richiedere conferme e senza generare preamboli.
- **Invarianza dei Core Gate**: Nessun handoff può derogare al vincolo dei commit Git in inglese, all'uso del package manager designato (es. `pnpm`) o all'obbligo del gate `pnpm lint` prima di chiudere un task con `[DONE]`.

### 3. Decommissioning MAS (`/decommission-mas`)

- Su ordine del developer di dismettere o congedare il MAS, l'Orchestratore delega al Teacher il raggruppamento degli ADR a ogni multiplo di 10 (`adr-01-10/`, `adr-11-20/`, ecc.) e la redazione del report finale `ADR-FINAL-DECOMMISSION-REPORT.md`.
- L'archivio viene salvato **esternamente** in `Desktop/mas-archive/<progetto>` o `dev/mas-archive/<progetto>` con `docs/` e `archive/`, e la cartella del progetto viene liberata da qualsiasi residuo MAS, confermando in modo sintetico.
