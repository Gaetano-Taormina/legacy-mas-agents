---
name: init-enterprise-agents
description: Enterprise MAS ecosystem initialization with Graph State Machine, Autotester with Self-Healing, DevOps-Git, and Handoff Module
---

# Workflow: /init-enterprise-agents

## Purpose

Initialize the complete graph-based Multi-Agent System (MAS) in the target project repository.

## Operational Steps

1. Create the `.agents/` directory along with `roles/`, `shared-skills/`, and `memory/` subdirectories.
2. Provision agent roles (`orchestrator`, `autotester`, `devops-git`, `teacher-handoff`).
3. Boot the State Machine and record the initialization event in `memory/state-log.md`.
