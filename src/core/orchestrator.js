/**
 * MAS Orchestrator — agent registration, task routing, self-healing loop.
 *
 * An agent must implement:
 *   { name, capability, canHandle(title), onRun(ctx), onTest(ctx), onHeal(ctx) }
 * onRun/onTest/onHeal return { ok:boolean, message:string, data?:object }.
 * ctx = { taskId, taskTitle, memory }.
 */

import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { Memory, PROJECT_ROOT } from './memory.js';
import { StateMachine } from './state-machine.js';

const MAX_HEAL_ATTEMPTS = 3;

const KNOWN_STATES = new Set(['IDLE', 'ACTIVE', 'TESTING', 'HEALING', 'DONE']);
// Non-final task statuses: if persisted at restart, the task was interrupted.
const NON_FINAL_STATUSES = new Set(['pending', 'running', 'testing', 'healing']);

// Task status is derived from the StateMachine state on every transition;
// 'failed' is the only exception, written by #fail.
const STATUS_BY_STATE = { ACTIVE: 'running', TESTING: 'testing', HEALING: 'healing', DONE: 'done' };

export class Orchestrator {
  #machine = new StateMachine();
  #memory;
  #agents = [];

  /** @param {{memory?:Memory, payloadDir?:string}} [options] */
  constructor({ memory = new Memory(), payloadDir = join(PROJECT_ROOT, 'mas') } = {}) {
    this.#memory = memory;
    const saved = memory.loadState();
    let recovered = false;

    // Unknown persisted state (manual edit, version downgrade): normalized to IDLE.
    if (!KNOWN_STATES.has(saved.masState)) {
      console.warn(`Unknown MAS state "${saved.masState}": normalized to IDLE.`);
      saved.masState = 'IDLE';
      recovered = true;
    }
    this.#machine.restore(saved.masState, saved.history);

    // Task interrupted by a crash: marked failed and state normalized to IDLE,
    // so the next submit is not blocked by an illegal transition.
    if (saved.masState !== 'IDLE') {
      this.#machine.send('reset');
      recovered = true;
    }
    // Sweep over all non-final tasks: also covers crash windows between
    // the status write and the masState write.
    for (const t of memory.listTasks()) {
      if (NON_FINAL_STATUSES.has(t.status)) {
        memory.updateTask(t.id, { status: 'failed', result: 'Interrupted by MAS restart' });
        recovered = true;
      }
    }
    if (recovered) memory.saveState(this.#machine.snapshot());

    // At every startup the MAS boots with its own payload: skills, roles, workflows, ADRs (guide/ is external).
    memory.loadPayload(payloadDir);
  }

  /** @param {object} agent */
  registerAgent(agent) {
    this.#agents.push(agent);
    this.#memory.addNode({ id: `agent:${agent.name}`, type: 'agent', label: agent.name, data: { capability: agent.capability } });
  }

  listAgents() { return this.#agents.map((a) => `${a.name} (${a.capability})`); }

  /**
   * @param {string} event
   * @param {string} taskId explicit task: status is updated on this task,
   *   never on an implicit current task (safe with overlapping submits).
   */
  #transition(event, taskId) {
    this.#machine.send(event);
    const status = STATUS_BY_STATE[this.#machine.state];
    if (status) this.#memory.updateTask(taskId, { status });
    this.#memory.saveState(this.#machine.snapshot());
  }

  /** @param {string} taskId @param {string} message */
  #fail(taskId, message) {
    this.#memory.updateTask(taskId, { status: 'failed', result: message });
    this.#transition('reset', taskId);
    throw new Error(message);
  }

  /**
   * @param {string} taskTitle
   * @returns {Promise<string>} task id
   */
  async submit(taskTitle) {
    // The StateMachine is one and global: the MAS processes one task at a time.
    if (this.#machine.state !== 'IDLE') {
      throw new Error(`A task is already active (state ${this.#machine.state}): wait for it to complete.`);
    }
    const agent = this.#agents.find((a) => a.canHandle(taskTitle));
    if (!agent) throw new Error(`No registered agent can handle the task: "${taskTitle}"`);

    const task = this.#memory.addTask({ id: randomUUID(), title: taskTitle, status: 'pending' });
    this.#memory.addNode({ id: `task:${task.id}`, type: 'task', label: taskTitle });
    this.#memory.addEdge({ from: `task:${task.id}`, to: `agent:${agent.name}`, relation: 'handledBy' });

    const ctx = { taskId: task.id, taskTitle, memory: this.#memory };
    this.#transition('start', task.id);
    await this.#runTask(ctx, agent);
    return task.id;
  }

  /** @param {object} ctx @param {object} agent */
  async #runTask(ctx, agent) {
    const runResult = await agent.onRun(ctx);
    if (!runResult.ok) {
      this.#fail(ctx.taskId, `Task ${ctx.taskId} failed during execution: ${runResult.message}`);
    }

    this.#transition('task_ready', ctx.taskId);
    await this.#testLoop(ctx, agent);
  }

  /** @param {object} ctx @param {object} agent */
  async #testLoop(ctx, agent) {
    let healAttempts = 0;

    for (;;) {
      const testResult = await agent.onTest(ctx);

      if (testResult.ok) {
        this.#transition('test_passed', ctx.taskId);
        this.#memory.updateTask(ctx.taskId, { result: testResult.message });
        this.#memory.addNode({ id: `artifact:${ctx.taskId}:result`, type: 'artifact', label: 'Test result', data: testResult.data });
        this.#transition('reset', ctx.taskId);
        return;
      }

      this.#transition('test_failed', ctx.taskId);

      if (healAttempts >= MAX_HEAL_ATTEMPTS) {
        this.#fail(ctx.taskId, `Task ${ctx.taskId} abandoned after ${MAX_HEAL_ATTEMPTS} heal attempts`);
      }

      healAttempts++;
      const healResult = await agent.onHeal(ctx);
      if (!healResult.ok) {
        this.#fail(ctx.taskId, `Healing failed: ${healResult.message}`);
      }

      this.#memory.updateTask(ctx.taskId, { result: healResult.message });
      this.#transition('fix_applied', ctx.taskId);
    }
  }

  getState() { return this.#machine.state; }
  getTasks() { return this.#memory.listTasks(); }
  getGraph() { return this.#memory.getGraph(); }
}
