/**
 * MAS lifecycle actions — export handoff payload and decommissioning.
 *
 * Commands:
 *   node src/index.js export                  # generate HANDOFF_TRANSFER.md
 *   node src/index.js import <mas-path>       # initialize importing an existing MAS
 *   node src/index.js decommission [--yes]    # archive ADRs + report and remove mas/ and .mas/
 */

import { existsSync, mkdirSync, writeFileSync, cpSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { Memory, PROJECT_ROOT } from '../core/memory.js';
import { syncMasScripts } from './scripts.js';
import { removeGeneratedTests } from './suite-generation.js';

function askConfirmation(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(question, (answer) => { rl.close(); resolve(answer); }));
}

/** Generate HANDOFF_TRANSFER.md with MAS state, tasks, and context graph. */
export function exportHandoff({ rootDir = PROJECT_ROOT, logger = console.log } = {}) {
  const memory = new Memory(join(rootDir, '.mas'));
  const state = memory.loadState();
  const graph = memory.getGraph();
  const lines = [
    '# MAS INJECTION PAYLOAD',
    '',
    `> Exported: ${new Date().toISOString()}`,
    `> MAS state: ${state.masState}`,
    `> Tasks: ${state.tasks.length}`,
    '',
    '## Tasks',
    ...state.tasks.map((t) => `- [${t.status}] ${t.title} (${t.id})${t.result ? ` — ${t.result}` : ''}`),
    '',
    '## Context graph',
    `Nodes: ${graph.nodes.length}, edges: ${graph.edges.length}`,
    '',
    '## Import',
    'To import into a new project: npm run mas:import -- <mas-path>',
  ];
  const out = join(rootDir, 'HANDOFF_TRANSFER.md');
  writeFileSync(out, lines.join('\n') + '\n');
  logger(`HANDOFF_TRANSFER.md generated at ${out}`);
  return out;
}

function formatArchiveTimestamp(date) {
  const pad = (value) => String(value).padStart(2, '0');
  const day = pad(date.getUTCDate());
  const month = pad(date.getUTCMonth() + 1);
  const year = date.getUTCFullYear();
  const hours = pad(date.getUTCHours());
  const minutes = pad(date.getUTCMinutes());
  return `${day}-${month}-${year}T${hours}-${minutes}Z`;
}

/**
 * Decommission the MAS: archive ADRs + report in .mas-archive/, then remove mas/
 * and unchanged generated tests while preserving user edits and smoke.test.js.
 * Without --yes, this is a dry run (no changes) unless stdin is a TTY.
 */
export async function decommissionMas({ rootDir = PROJECT_ROOT, logger = console.log, yes = false } = {}) {
  const masDir = join(rootDir, 'mas');
  const stateDir = join(rootDir, '.mas');
  if (!existsSync(masDir)) {
    rmSync(stateDir, { recursive: true, force: true });
    if (existsSync(join(rootDir, 'package.json'))) syncMasScripts(rootDir);
    logger('decommission: mas/ folder is missing; nothing to do.');
    return { done: false };
  }
  const adrDir = join(masDir, 'adr');
  const adrFiles = existsSync(adrDir) ? readdirSync(adrDir).filter((f) => f.endsWith('.md')) : [];

  if (!yes) {
    if (process.stdin.isTTY) {
      // Interactive confirmation: wait for a response in the terminal.
      const answer = await askConfirmation(
        `Decommission MAS? Archive ${adrFiles.length} ADR(s) to .mas-archive/ and remove mas/? [y/N] `
      );
      if (!/^y(es)?$/i.test(answer.trim())) {
        logger('Decommission cancelled.');
        return { done: false };
      }
    } else {
      logger('decommission (dry-run) — no changes made:');
      logger(`  - archive ${adrFiles.length} ADR(s) in .mas-archive/`);
      logger('  - generate Decommission-Summary.md');
      logger('  - remove mas/');
      logger('  - remove .mas/ state');
      logger('  - remove unchanged generated test files');
      logger('Run from a terminal for interactive confirmation, or use --yes.');
      return { done: false, dryRun: true };
    }
  }

  const archiveDir = join(rootDir, '.mas-archive', formatArchiveTimestamp(new Date()));
  mkdirSync(archiveDir, { recursive: true });
  // Archive ADRs + content that import can reimport (roles, skills, workflows).
  // mcp_config.json is excluded: import regenerates it fresh with the new rootDir.
  const IMPORTABLE_DIRS = ['adr', 'roles', 'skills', 'workflows'];
  const archived = [];
  for (const d of IMPORTABLE_DIRS) {
    const src = join(masDir, d);
    if (existsSync(src)) {
      cpSync(src, join(archiveDir, d), { recursive: true });
      archived.push(d);
    }
  }
  const report = [
    '# Decommission Summary',
    '',
    `Date: ${new Date().toISOString()}`,
    '',
    '## Archived content',
    ...archived.map((d) => `- ${d}/`),
    '',
    '## ADRs',
    ...adrFiles.map((f) => `- ${f}`),
    '',
    '## Reactivation',
    'To bring the MAS back to life: restore mas/ from this archive (roles, skills, workflows, adr)',
    'or rerun npm run mas and choose Init base or Init advanced. mcp_config.json will be regenerated automatically.',
  ].join('\n') + '\n';
  writeFileSync(join(archiveDir, 'Decommission-Summary.md'), report);
  rmSync(masDir, { recursive: true, force: true });
  rmSync(stateDir, { recursive: true, force: true });
  removeGeneratedTests(rootDir, logger);
  syncMasScripts(rootDir);
  logger(`decommission completed: archive at ${archiveDir}, mas/ and .mas/ removed.`);
  return { done: true, archiveDir };
}
