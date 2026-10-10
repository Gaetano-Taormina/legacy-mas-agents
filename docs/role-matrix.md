# 👥 Matrice Ruoli, Responsabilità e Permessi MAS

Questa matrice definisce il perimetro operativo, i vincoli e le competenze assegnate a ciascun agente dell'architettura MAS.

---

## 📊 Tabella di Responsabilità

| Ruolo | File di Definizione | Competenze Principali | Skill Associate | Vincoli Rigidi |
| :--- | :--- | :--- | :--- | :--- |
| **Orchestrator** | `.agents/roles/orchestrator.md` | Analisi architetturale, scomposizione task, coordinamento sotto-agenti, emissione automatica ADR. | `code-quality` | **Non scrive codice applicativo diretto**; delega ai sotto-agenti e gestisce la State Machine. |
| **Autotester** | `.agents/roles/autotester.md` | Esecuzione suite di test, diagnosi degli errori, Self-Healing Loop fino a risoluzione completa. | `autotest-suite` | Interviene solo per far passare i test; produce modifiche minime e mirate. |
| **DevOps-Git** | `.agents/roles/devops-git.md` | Verifica gate di qualità (`pnpm lint`), commit Conventional in lingua inglese, gestione branch e push. | `git-workflow` | Blocca la chiusura del task se il linting o i test falliscono; commit solo in inglese. |
| **Teacher-Handoff** | `.agents/roles/teacher-handoff.md` | Esportazione/Iniezione snapshot di contesto (`HANDOFF_TRANSFER.md`), raggruppamento ADR a blocchi di 10 per decommissioning. | `code-quality` | Output handoff in blocco copia-incolla puro; nessun preambolo verbose. |

---

## 🔒 Regola dell'Isolamento Documentale

Ciascun sotto-agente ha visibilità esclusiva sulla propria skill dedicata in `.agents/shared-skills/` per evitare contaminazioni di contesto e allucinazioni su procedure non pertinenti al proprio ruolo.
