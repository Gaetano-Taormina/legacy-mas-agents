import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECT_ROOT } from '../core/memory.js';

const SMOKE_TEST = 'node --test test/smoke.test.js';
const FULL_TEST = 'node --test';
const RUNTIME_SCRIPTS = {
  'mas:state': 'node src/index.js state',
  'mas:export': 'node src/index.js export',
  'mas:import': 'node src/index.js import',
  'mas:decommission': 'node src/index.js decommission',
};
const REMOVED_SCRIPTS = ['mas:demo', 'mas:init', 'mas:init:advanced', 'mas:test'];

export function isMasInitialized(rootDir = PROJECT_ROOT) {
  return existsSync(join(rootDir, 'mas')) && existsSync(join(rootDir, '.mas', 'state.json'));
}

export function syncMasScripts(rootDir = PROJECT_ROOT) {
  const pkgPath = join(rootDir, 'package.json');
  const original = existsSync(pkgPath) ? readFileSync(pkgPath, 'utf8') : null;
  const pkg = original ? JSON.parse(original) : {};
  const initialized = isMasInitialized(rootDir);
  const eol = original?.includes('\r\n') ? '\r\n' : '\n';

  pkg.type = pkg.type ?? 'module';
  pkg.scripts = pkg.scripts ?? {};
  pkg.scripts.mas = 'node src/index.js menu';
  pkg.scripts.test = initialized ? FULL_TEST : SMOKE_TEST;

  for (const name of REMOVED_SCRIPTS) delete pkg.scripts[name];
  for (const [name, command] of Object.entries(RUNTIME_SCRIPTS)) {
    if (initialized) pkg.scripts[name] = command;
    else delete pkg.scripts[name];
  }

  const serialized = JSON.stringify(pkg, null, 2) + eol;
  if (original !== serialized) writeFileSync(pkgPath, serialized);
}
