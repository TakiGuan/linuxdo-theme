import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = name => readFileSync(new URL(name, import.meta.url));
const payloads = [];
const script = read('linux-do-claude.user.js').toString();
let initializers = 0;
runInNewContext(script, {
  GM_addStyle: css => payloads.push(css),
  document: { readyState: 'loading', addEventListener: (event, start, options) => {
    assert.equal(event, 'DOMContentLoaded');
    assert.equal(typeof start, 'function');
    assert.equal(options.once, true);
    initializers++;
  } },
}, { timeout: 1000 });
assert.equal(initializers, 1);
assert.equal(payloads.length, 1);
const css = payloads[0];
const usercss = read('linux-do-claude.user.css').toString();
assert.equal(usercss.slice(usercss.indexOf('@-moz-document')).replace(/^@-moz-document[^\n]+\n/, '').replace(/\n}\n$/, ''), css);
const reference = read('vendor/v2ex-claude-v1.6.0.tokens.css').toString();
const tokens = reference.match(/^\s*--vc-[^;]+;/gm);
assert.equal(tokens.length, 20);
const preservedTokens = tokens.filter(token => !/^\s*--vc-(ui|reading):/.test(token));
assert.equal(preservedTokens.length, 18);
for (const token of preservedTokens) assert(css.includes(token.trim()));
assert.equal((reference.match(/light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\)/g) || []).length, 13);
assert(!/@import\b/i.test(css));
assert(script.includes('// @match        https://linux.do/*'));
const fonts = [
  'c03e914a7-Cbkh73en.woff2', 'c9d3a3a49-CJtkx3-S.woff2',
  'c66fc489e-2VcCjn5t.woff2', 'cc410af59-Dcb-9NUS.woff2',
];
const faces = css.match(/@font-face \{[^}]+\}/g);
assert.equal(faces.length, fonts.length);
const urls = [...css.matchAll(/url\("([^"]+)"\)/g)].map(match => match[1]);
assert.deepEqual(urls, fonts.map(name => `https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/${name}`));
assert(!/V2EX Poppins|V2EX Lora/.test(css), 'Keep official Claude Latin fonts');
assert(css.includes('--vc-ui: "anthropic-sans"'));
assert(css.includes('--vc-reading: "anthropic-serif"'));
const uiStack = tokens.find(token => token.trimStart().startsWith('--vc-ui:')).trim();
assert(css.includes(uiStack.replace('V2EX Poppins', 'anthropic-sans')), 'Preserve the pinned V2EX UI fallback order');
assert(css.includes('--vc-reading: "anthropic-serif", Georgia, "Noto Serif CJK SC", "Noto Serif SC", SimSun, serif;'), 'Prefer local Noto Serif before SimSun for Chinese reading');
console.log('PASS: shared CSS, 13 unchanged palette pairs, official Latin fonts, pinned UI fallbacks and Noto Serif reading priority, no embedded proprietary fonts.');
