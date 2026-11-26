import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TEMPLATE_ROOT = fileURLToPath(new URL('./test-templates/', import.meta.url));
const TEMPLATE_SUFFIX = '.template';

function templatePaths() {
  return readdirSync(TEMPLATE_ROOT, { recursive: true })
    .filter((entry) => entry.endsWith(TEMPLATE_SUFFIX))
    .filter((entry) => statSync(join(TEMPLATE_ROOT, entry)).isFile())
    .map((entry) => entry.slice(0, -TEMPLATE_SUFFIX.length));
}

export function generateTests(rootDir, logger = console.log) {
  let generated = 0;
  for (const rel of templatePaths()) {
    const destination = join(rootDir, 'test', rel);
    if (existsSync(destination)) continue;
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(join(TEMPLATE_ROOT, rel + TEMPLATE_SUFFIX), destination);
    generated++;
  }
  if (generated > 0) logger(`test/: generated ${generated} test files`);
  return generated;
}

export function removeGeneratedTests(rootDir, logger = console.log) {
  let removed = 0;
  for (const rel of templatePaths()) {
    const destination = join(rootDir, 'test', rel);
    if (!existsSync(destination)) continue;
    const template = join(TEMPLATE_ROOT, rel + TEMPLATE_SUFFIX);
    if (!statSync(destination).isFile() || readFileSync(destination, 'utf8') !== readFileSync(template, 'utf8')) {
      logger(`test/${rel}: preserved (modified)`);
      continue;
    }
    rmSync(destination, { force: true });
    removed++;
  }

  for (const dir of ['cli', 'core', 'lifecycle']) {
    const path = join(rootDir, 'test', dir);
    if (existsSync(path) && readdirSync(path).length === 0) rmdirSync(path);
  }
  if (removed > 0) logger(`test/: removed ${removed} generated files`);
  return removed;
}
