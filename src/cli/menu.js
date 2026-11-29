import { createInterface } from 'node:readline';

const MENU = [
  'MAS Menu',
  '1. Demo — run the self-healing demo task (does not initialize mas/)',
  '2. Init base — create mas/, .mas/ and conditional npm scripts',
  '3. Init advanced — base + advanced files supported by this project',
  '',
].join('\n');

export async function runMenu({ input = process.stdin, output = process.stdout, actions, initialized = false }) {
  if (!initialized) output.write(MENU);
  if (!input.isTTY) {
    output.write('Interactive input is required; rerun from a terminal.\n');
    return { status: 'non-interactive' };
  }

  const rl = createInterface({ input, output });
  const lines = rl[Symbol.asyncIterator]();
  const ask = async (prompt) => {
    output.write(prompt);
    const { value, done } = await lines.next();
    return done ? null : value.trim();
  };

  try {
    if (initialized) {
      const answer = await ask('Upgrade to advanced? [y/N] ');
      if (answer !== null && /^y(es)?$/i.test(answer)) {
        await actions.initAdvanced();
        return { status: 'init-advanced' };
      }
      return { status: 'cancelled' };
    }

    while (true) {
      const choice = await ask('Select [1-3] (or q to quit): ');
      if (choice === null || choice.toLowerCase() === 'q') return { status: 'cancelled' };

      let action;
      let status;
      if (choice === '1') {
        await actions.demo();
        return { status: 'demo' };
      } else if (choice === '2') {
        action = actions.initBase;
        status = 'init-base';
      } else if (choice === '3') {
        action = actions.initAdvanced;
        status = 'init-advanced';
      } else {
        output.write('Invalid choice. Please enter 1, 2, 3, or q.\n');
        continue;
      }

      let importFrom;
      while (true) {
        const answer = await ask('Import an existing MAS? [y/N] ');
        if (answer === null || answer.toLowerCase() === 'q') return { status: 'cancelled' };
        if (/^y(es)?$/i.test(answer)) {
          while (true) {
            const path = await ask('MAS path: ');
            if (path === null || path.toLowerCase() === 'q') return { status: 'cancelled' };
            if (path) {
              importFrom = path;
              break;
            }
            output.write('MAS path is required.\n');
          }
          break;
        }
        if (answer === '' || /^n(o)?$/i.test(answer)) break;
        output.write('Invalid choice. Please enter y or n.\n');
      }

      await action(importFrom);
      return { status };
    }
  } finally {
    rl.close();
  }
}
