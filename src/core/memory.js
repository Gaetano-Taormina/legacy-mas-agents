/**
 * MAS Memory layer — disk persistence.
 * Single instance per process: do not share the same baseDir across concurrent instances.
 *
 * @typedef {{id:string,title:string,status:string,createdAt:string,updatedAt:string,result?:string}} MasTask
 * @typedef {{id:string,type:'task'|'agent'|'artifact'|'skill'|'role'|'workflow'|'adr',label:string,data?:object}} ContextNode
 * @typedef {{from:string,to:string,relation:string}} ContextEdge
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Project root (parent directory of src/), independent of the process CWD. */
export const PROJECT_ROOT = fileURLToPath(new URL('../../', import.meta.url));

function readJson(path, fallback) {
  if (!existsSync(path)) return fallback;
  try {
    return JSON.parse(readFileSync(path, 'utf-8'));
  } catch {
    console.warn(`Corrupted memory at ${path}: unreadable JSON, restarting from empty state.`);
    return fallback;
  }
}

function writeJson(path, data, persistent = true) {
  if (!persistent) return;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2), 'utf-8');
}

export class Memory {
  #state;
  #graph;
  #stateFile;
  #graphFile;
  #persistent;

  /** @param {string} [baseDir] persistence directory (default `<project>/.mas`) @param {{persistent?:boolean}} [options] */
  constructor(baseDir = join(PROJECT_ROOT, '.mas'), { persistent = true } = {}) {
    this.#persistent = persistent;
    this.#stateFile = join(baseDir, 'state.json');
    this.#graphFile = join(baseDir, 'context-graph.json');
    this.#state = persistent
      ? readJson(this.#stateFile, { masState: 'IDLE', history: [], currentTaskId: null, tasks: [] })
      : { masState: 'IDLE', history: [], currentTaskId: null, tasks: [] };
    this.#graph = persistent ? readJson(this.#graphFile, { nodes: [], edges: [] }) : { nodes: [], edges: [] };
  }

  loadState() { return this.#state; }

  /** @param {{state:string,history:Array}} snapshot */
  saveState(snapshot) {
    this.#state = { ...this.#state, masState: snapshot.state, history: snapshot.history };
    writeJson(this.#stateFile, this.#state, this.#persistent);
  }

  /** @param {Omit<MasTask,'createdAt'|'updatedAt'>} task */
  addTask(task) {
    const now = new Date().toISOString();
    const full = { ...task, createdAt: now, updatedAt: now };
    this.#state.tasks.push(full);
    this.#state.currentTaskId = full.id;
    writeJson(this.#stateFile, this.#state, this.#persistent);
    return full;
  }

  /** @param {string} id @param {Partial<MasTask>} patch */
  updateTask(id, patch) {
    const task = this.#state.tasks.find((t) => t.id === id);
    if (!task) return undefined;
    Object.assign(task, patch, { updatedAt: new Date().toISOString() });
    writeJson(this.#stateFile, this.#state, this.#persistent);
    return task;
  }

  listTasks() { return [...this.#state.tasks]; }

  /** @param {ContextNode} node */
  addNode(node) {
    if (!this.#graph.nodes.some((n) => n.id === node.id)) {
      this.#graph.nodes.push(node);
      writeJson(this.#graphFile, this.#graph, this.#persistent);
    }
  }

  /** @param {ContextEdge} edge */
  addEdge(edge) {
    const exists = this.#graph.edges.some((e) => e.from === edge.from && e.to === edge.to && e.relation === edge.relation);
    if (!exists) {
      this.#graph.edges.push(edge);
      writeJson(this.#graphFile, this.#graph, this.#persistent);
    }
  }

  getGraph() { return this.#graph; }

  /**
   * Recursively scans the payload folder and registers each file as a node
   * in the context graph, with an edge from the payload root node. Idempotent.
   * @param {string} [rootDir] payload directory (default `<project>/mas`)
   */
  loadPayload(rootDir = join(PROJECT_ROOT, 'mas')) {
    if (!existsSync(rootDir)) return;
    const SECTION_TYPES = { skills: 'skill', roles: 'role', workflows: 'workflow', adr: 'adr' };
    const rootId = `payload:${rootDir}`;
    this.addNode({ id: rootId, type: 'artifact', label: 'MAS payload' });

    const walk = (dir) => {
      for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) { walk(full); continue; }
        const rel = relative(rootDir, full).replace(/\\/g, '/');
        const section = rel.split('/')[0];
        const type = SECTION_TYPES[section] ?? 'artifact';
        const label = rel.replace(/\.md$/, '');
        const id = `${type}:${rel}`;
        this.addNode({ id, type, label, data: { path: full, section } });
        this.addEdge({ from: rootId, to: id, relation: 'contains' });
      }
    };
    walk(rootDir);
  }
}
