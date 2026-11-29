/**
 * MAS CLI entry point — zero dependencies, zero build.
 *
 * Usage:
 *   node src/index.js demo     # demo task end-to-end with self-healing
 *   node src/index.js agents   # registered agents
 *   node src/index.js tasks    # tasks (persisted after init)
 *   node src/index.js state    # MAS state + tasks
 *   node src/index.js graph    # context graph
 *   node src/index.js payload  # skills, roles, workflows, ADRs loaded at startup
 *   node src/index.js init     # bootstrap: structure + state + package.json scripts
 *   node src/index.js menu     # interactive creation/upgrade prompt
 */

import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { Memory, PROJECT_ROOT } from '../core/memory.js';
import { Orchestrator } from '../core/orchestrator.js';
import { initMas } from '../lifecycle/init.js';
import { exportHandoff, decommissionMas } from '../lifecycle/lifecycle.js';
import { isMasInitialized } from '../lifecycle/scripts.js';
import { runMenu } from './menu.js';

/** Demo agent: the test fails on first attempt, then healing, then passes. */
class DemoAgent {
  name = 'demo-agent';
  capability = 'demo-self-healing';
  #testCount = 0;

  canHandle(taskTitle) { return taskTitle.toLowerCase().includes('demo'); }

  async onRun(ctx) {
    console.log(`  [${this.name}] onRun: task "${ctx.taskTitle}" received`);
    return { ok: true, message: 'Task accepted for processing' };
  }

  async onTest() {
    this.#testCount++;
    console.log(`  [${this.name}] onTest #${this.#testCount}: running test...`);
    if (this.#testCount === 1) return { ok: false, message: 'Test failed: simulated assertion error (demo)' };
    return { ok: true, message: 'Test passed', data: { attempts: this.#testCount } };
  }

  async onHeal() {
    console.log(`  [${this.name}] onHeal: applying simulated fix...`);
    await new Promise((r) => setTimeout(r, 300));
    return { ok: true, message: 'Fix applied: assertion corrected' };
  }
}

function printState(orch) {
  console.log(`\nMAS State: ${orch.getState()}`);
  const tasks = orch.getTasks();
  if (tasks.length > 0) {
    console.log('Tasks:');
    for (const t of tasks) {
      console.log(`  - [${t.status}] ${t.title} (${t.id.slice(0, 8)}...)`);
      if (t.result) console.log(`    result: ${t.result}`);
    }
  }
}

async function runDemo(orch) {
  console.log('=== MAS Demo: task with self-healing ===');
  console.log('Registered agents:', orch.listAgents());
  try {
    const taskId = await orch.submit('demo task: verify self-healing loop');
    console.log(`\nTask completed: ${taskId}`);
  } catch (err) {
    console.error(`\nError: ${err.message}`);
    process.exitCode = 1;
  }
  printState(orch);
}

async function main() {
  const command = process.argv[2] ?? 'state';
  const initialized = isMasInitialized();
  if (!initialized) rmSync(join(PROJECT_ROOT, '.mas'), { recursive: true, force: true });
  const memory = new Memory(join(PROJECT_ROOT, '.mas'), { persistent: initialized });
  const orch = new Orchestrator({ memory });
  orch.registerAgent(new DemoAgent());

  switch (command) {
    case 'init': {
      const importIdx = process.argv.indexOf('--import');
      const importFrom = importIdx !== -1 ? process.argv[importIdx + 1] : undefined;
      initMas({ advanced: process.argv.includes('--advanced'), importFrom });
      break;
    }
    case 'export': {
      exportHandoff();
      break;
    }
    case 'import': {
      const target = process.argv[3];
      if (!target) {
        console.error('Usage: node src/index.js import <mas-path>');
        process.exitCode = 1;
        break;
      }
      initMas({ importFrom: target });
      break;
    }
    case 'decommission': {
      await decommissionMas({ yes: process.argv.includes('--yes') });
      break;
    }
    case 'demo': {
      await runDemo(orch);
      break;
    }
    case 'menu': {
      await runMenu({
        actions: {
          demo: () => runDemo(orch),
          initBase: (importFrom) => initMas({ advanced: false, importFrom }),
          initAdvanced: (importFrom) => initMas({ advanced: true, importFrom }),
        },
        initialized,
      });
      break;
    }
    case 'agents':
      console.log('Registered agents:');
      for (const a of orch.listAgents()) console.log(`  - ${a}`);
      break;
    case 'tasks':
      for (const t of orch.getTasks()) {
        console.log(`[${t.status}] ${t.title}\n  id: ${t.id}\n  created: ${t.createdAt}${t.result ? `\n  result: ${t.result}` : ''}`);
      }
      if (orch.getTasks().length === 0) console.log('No tasks.');
      break;
    case 'graph':
      console.log(JSON.stringify(orch.getGraph(), null, 2));
      break;
    case 'payload': {
      const TYPES = ['skill', 'role', 'workflow', 'adr'];
      const nodes = orch.getGraph().nodes.filter((n) => TYPES.includes(n.type));
      if (nodes.length === 0) { console.log('Payload mas/ not loaded (folder missing?).'); break; }
      console.log('MAS payload loaded at startup (mas/):');
      for (const t of TYPES) {
        const items = nodes.filter((n) => n.type === t);
        if (items.length === 0) continue;
        console.log(`\n${t.toUpperCase()} (${items.length}):`);
        for (const n of items) console.log(`  - ${n.label}`);
      }
      break;
    }
    case 'state':
    default:
      printState(orch);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
