// Static runtime audit: verify every import resolves to an actual export,
// every $('id') and getElementById('id') exists in index.html, and every
// call to an imported symbol is actually defined.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'src');

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (entry.name.endsWith('.js')) out.push(p);
  }
  return out;
}

const files = walk(srcDir);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const htmlIds = new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]));

const exportsByFile = new Map();
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const names = new Set();
  for (const m of text.matchAll(/export\s+(?:async\s+)?(?:function|class|const|let|var)\s+([A-Za-z_$][\w$]*)/g)) names.add(m[1]);
  for (const m of text.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const part of m[1].split(',')) {
      const t = part.trim();
      if (!t) continue;
      const as = t.split(/\s+as\s+/);
      names.add((as[1] || as[0]).trim());
    }
  }
  exportsByFile.set(f, names);
}

let errors = 0;
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const rel = path.relative(root, f);

  // Imports
  for (const m of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]/g)) {
    const spec = m[2];
    if (!spec.startsWith('.')) continue;
    const target = path.resolve(path.dirname(f), spec);
    if (!fs.existsSync(target)) {
      console.log(`MISSING FILE  ${rel} -> ${spec}`);
      errors++;
      continue;
    }
    const avail = exportsByFile.get(target) || new Set();
    for (const part of m[1].split(',')) {
      const t = part.trim();
      if (!t) continue;
      const name = t.split(/\s+as\s+/)[0].trim();
      if (!avail.has(name)) {
        console.log(`MISSING EXPORT ${rel}: '${name}' not exported by ${path.relative(root, target)}`);
        errors++;
      }
    }
  }

  // DOM ids
  for (const m of text.matchAll(/\$\(\s*['"]([^'"]+)['"]\s*\)|getElementById\(\s*['"]([^'"]+)['"]\s*\)/g)) {
    const id = m[1] || m[2];
    if (!htmlIds.has(id)) {
      console.log(`MISSING DOM ID ${rel}: #${id}`);
      errors++;
    }
  }
}

console.log(`\nAUDIT: ${errors} issue(s) found across ${files.length} modules, ${htmlIds.size} DOM ids.`);
process.exitCode = errors ? 1 : 0;
