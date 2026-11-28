import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';

const read = name => readFileSync(new URL(name, import.meta.url));
const payloads = [];
const script = read('linux-do-claude.user.js').toString();
runInNewContext(script, { GM_addStyle: css => payloads.push(css) }, { timeout: 1000 });
assert.equal(payloads.length, 1);
const css = payloads[0];
const usercss = read('linux-do-claude.user.css').toString();
assert.equal(usercss.slice(usercss.indexOf('@-moz-document')).replace(/^@-moz-document[^\n]+\n/, '').replace(/\n}\n$/, ''), css);
const reference = read('vendor/v2ex-claude-v1.6.0.tokens.css').toString();
const tokens = reference.match(/^\s*--vc-[^;]+;/gm);
assert.equal(tokens.length, 20);
for (const token of tokens) assert(css.includes(token.trim()));
assert.equal((reference.match(/light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\)/g) || []).length, 13);
assert(!/@import\b|url\(\s*["']?https?:/i.test(css));
assert(script.includes('// @match        https://linux.do/*'));
const fonts = [
  ['poppins-400.woff2', '3dc5d0c52428fe1696264907a1054ebbaac07f8cbe45832c105f819c2ae397c0'],
  ['poppins-600.woff2', '872e862918591a9e824dc03ed92f05729435ffbb8ebbb10eff7eda26592b1798'],
  ['lora-variable.woff2', '6b102ab35aa1f2b315788bb4853434ed1e52137603bf7a3da71a682276748d45'],
];
const faces = css.match(/@font-face \{[^}]+\}/g);
assert.equal(faces.length, fonts.length);
fonts.forEach(([name, hash], index) => {
  const bytes = read(`vendor/fonts/${name}`);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash);
  assert(Buffer.from(faces[index].match(/base64,([^"']+)/)[1], 'base64').equals(bytes));
});
console.log('PASS: identical edition CSS, 20 reference tokens, 13 palette pairs, 3 pinned fonts, and scoped offline styling.');
