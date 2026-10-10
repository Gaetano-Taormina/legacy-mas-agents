# 👤 01 - Personal Governance Layer

Questo modulo raccoglie le regole e le preferenze personali dello sviluppatore che governano l'interazione con l'assistente AI e le politiche di controllo qualità.

---

## 📂 Contenuto del Modulo

1. **[user-rules.md](user-rules.md)**: Regole globali di comportamento conversazionale, deroga esecutiva per generazione file, gestione della coda messaggi, trasparenza tecnica e pilastri di governance MAS.
2. **[commit-and-chat-policy.md](commit-and-chat-policy.md)**: Convenzioni su brevità delle risposte in chat e standard rigoroso per commit Git in inglese (Conventional Commits).

---

## ⚙️ Come Applicare queste Regole

### 1. Configurazione Globale (.gemini / Antigravity)

Copia o includi il contenuto di `user-rules.md` nel file di configurazione globale del tuo assistente AI (es. `~/.gemini/config/rules/user-global.md` o settings di sistema).

### 2. Configurazione di Workspace

Per applicare le regole specificamente a un progetto, posiziona le regole all'interno di `.agents/rules/` o referenziale nel file di governance del repository.

---

## 🎯 Obiettivo

Mantenere la governance personale completamente disaccoppiata dall'infrastruttura tecnica del MAS (`02-core-mas-framework`), consentendo a ogni sviluppatore di personalizzare tono, lingua e vincoli di chat senza alterare l'orchestrazione degli agenti.
