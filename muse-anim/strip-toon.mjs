// Strip TypeScript types from vendor toon.ts -> toonbase.js (Node 22.6+).
// Usage: node strip-toon.mjs <toon.ts> <toonbase.js>
import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

const [src, dst] = process.argv.slice(2);
if (!src || !dst) {
  console.error('usage: node strip-toon.mjs <toon.ts> <toonbase.js>');
  process.exit(2);
}
const code = readFileSync(src, 'utf8');
const out = stripTypeScriptTypes(code, { mode: 'strip' });
writeFileSync(dst, out);
console.log(`stripped ${src} (${code.length} chars) -> ${dst} (${out.length} chars)`);
