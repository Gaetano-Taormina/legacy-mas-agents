/**
 * MAS State Machine.
 *
 * States: IDLE → ACTIVE → TESTING → HEALING → DONE → IDLE
 * The `reset` event is allowed from every non-IDLE state and is always recorded in history.
 *
 * @typedef {'IDLE'|'ACTIVE'|'TESTING'|'HEALING'|'DONE'} MasState
 * @typedef {'start'|'task_ready'|'test_passed'|'test_failed'|'fix_applied'|'reset'} MasEvent
 * @typedef {{from:MasState,to:MasState,event:MasEvent,timestamp:string}} StateChange
 */

/** @type {Record<MasState, Partial<Record<MasEvent, MasState>>>} */
const TRANSITIONS = {
  IDLE: { start: 'ACTIVE' },
  ACTIVE: { task_ready: 'TESTING', reset: 'IDLE' },
  TESTING: { test_passed: 'DONE', test_failed: 'HEALING', reset: 'IDLE' },
  HEALING: { fix_applied: 'TESTING', reset: 'IDLE' },
  DONE: { reset: 'IDLE' },
};

export class IllegalTransitionError extends Error {
  /** @param {MasState} state @param {MasEvent} event */
  constructor(state, event) {
    super(`Illegal transition: cannot execute "${event}" from state "${state}"`);
    this.name = 'IllegalTransitionError';
  }
}

export class StateMachine {
  /** @type {MasState} */
  #current = 'IDLE';
  /** @type {StateChange[]} */
  #history = [];

  get state() { return this.#current; }

  /** @param {MasEvent} event @returns {MasState} */
  send(event) {
    const next = TRANSITIONS[this.#current]?.[event];
    if (!next) throw new IllegalTransitionError(this.#current, event);
    this.#history.push({ from: this.#current, to: next, event, timestamp: new Date().toISOString() });
    this.#current = next;
    return next;
  }

  /** @param {MasState} state @param {StateChange[]} [history] */
  restore(state, history = []) {
    this.#current = state;
    this.#history = [...history];
  }

  snapshot() {
    return { state: this.#current, history: [...this.#history] };
  }
}
