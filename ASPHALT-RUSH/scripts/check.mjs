// Syntax-checks every JS module under src/ (cross-platform, no shell globs).
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const srcDir = join(root, 'src');

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (name.endsWith('.js') || name.endsWith('.mjs')) out.push(full);
  }
  return out;
}

const files = walk(srcDir).sort();
let failed = 0;
for (const file of files) {
  const rel = relative(root, file).replace(/\\/g, '/');
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    console.log(`  ok  ${rel}`);
  } catch (err) {
    failed++;
    console.error(`FAIL  ${rel}`);
    const msg = (err.stderr || err.stdout || err.message || '').toString();
    console.error(msg.split('\n').slice(0, 8).join('\n'));
  }
}
console.log(`\n${files.length - failed}/${files.length} modules parsed cleanly.`);
process.exit(failed ? 1 : 0);
