# ADR-0001: Adoption of Graph-Based MAS and Autotester Framework

## 📌 Metadata

- **ID**: `ADR-0001`
- **Title**: Adoption of Graph-Based MAS and Autotester Framework with Self-Healing
- **Date**: 2026-10-07
- **Status**: `Accepted`
- **Author / Role**: `orchestrator`

---

## 🎯 Context

Need to decouple personal conversational governance from technical multi-agent orchestration, testing routines, and quality gates across repository stages.

## 💡 Decision

1. Separate agent responsibilities across Orchestrator, Autotester, DevOps-Git, and Teacher-Handoff.
2. Maintain operational traceability in `state-log.md` and generate an ADR in `.agents/memory/adr/` whenever stage or structural changes occur.

## ⚖️ Consequences

- **Positive**: Complete architectural transparency, zero silent regressions, and isolated role scopes.
- **Negative / Trade-offs**: Requires maintaining ADRs during significant refactoring phases.
