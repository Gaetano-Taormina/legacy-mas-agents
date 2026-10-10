---
name: decommission-mas
description: Protocollo di autodissoluzione e archiviazione esterna del MAS con raggruppamento ADR a multipli di 10
---

# Workflow: /decommission-mas

## Purpose

Eseguire il congedo ordinato del sistema MAS al termine dello sviluppo del progetto, archiviando in modo sicuro e persistente la documentazione decisionale (ADR) all'esterno del repository ed eliminando ogni residuo MAS dal workspace.

---

## 🚀 Operational Steps

1. **Attivazione Ruolo Teacher**:
   - L'Orchestratore delega al ruolo `teacher-handoff` la fase di catalogazione e consolidamento.

2. **Raggruppamento ADR a Multipli di 10**:
   - Scansiona la cartella `.agents/memory/adr/`.
   - Organizza gli ADR storici in cartelle aggregate progressive:
     - `adr-01-10/` per i record da 0001 a 0010
     - `adr-11-20/` per i record da 0011 a 0020 (e così via)

3. **Generazione Report Finale**:
   - Redige il file di riepilogo `ADR-FINAL-DECOMMISSION-REPORT.md` contenente l'indice di tutte le decisioni architetturali prese, lo stato dei test e le metriche di qualità finali.

4. **Archiviazione Esterna**:
   - Salva l'archivio completo nella cartella esterna concordata:
     - `~/Desktop/mas-archive/<progetto>/` oppure `~/dev/mas-archive/<progetto>/`
     - Struttura: `docs/` (report e guide) e `archive/` (cartelle ADR aggregate).

5. **Pulizia Workspace e Chiusura**:
   - Rimuove la cartella `.agents/` dalla root del progetto.
   - Conferma l'avvenuta dismissione con un messaggio sintetico in chat (massimo 1-2 righe).
