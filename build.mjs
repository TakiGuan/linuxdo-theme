import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = (name) => fileURLToPath(new URL(name, import.meta.url));
const original = readFileSync(file('vendor/kiy-components.css'), 'utf8').replaceAll('\r\n', '\n');
const overrides = readFileSync(file('claude.css'), 'utf8');
// Pinned upstream sources close top-level blocks at column zero.
const darkBlocks = original.match(/^html\.scheme-dark \{[\s\S]*?^\}/gm);
assert.equal(darkBlocks?.length, 4, 'Review the theme selectors after changing the pinned upstream');
const manual = ':root:has(link.dark-scheme[media="all"])';
const automatic = ':root:has(link.dark-scheme[media="(prefers-color-scheme: dark)"])';
const base = original.replaceAll('html.scheme-dark', manual);
const autoDark = darkBlocks.join('\n').replaceAll('html.scheme-dark', automatic);
const reference = readFileSync(file('vendor/v2ex-claude-v1.6.0.tokens.css'), 'utf8');
const tokens = reference.split(':root:root {')[1].split('/*')[0].match(/^\s*--vc-[^;]+;/gm);
assert.equal(tokens?.length, 20, 'Review the pinned reference tokens');
assert(!/^\s*--vc-[\w-]+\s*:/m.test(overrides), 'Do not override reference font or palette values');
// Discourse also consumes comma-separated RGB channels in translucent colors.
const channelMap = {
  primary: 'ink', secondary: 'sheet', tertiary: 'clay', highlight: 'clay-tint',
  'primary-low': 'line', 'primary-very-low': 'fill',
  header_primary: 'ink', header_background: 'sheet',
};
const channels = [0, 1].map(index => Object.entries(channelMap).map(([name, token]) => {
  const declaration = tokens.find(value => value.trimStart().startsWith(`--vc-${token}:`));
  const colors = declaration.match(/#[0-9a-f]{6}/g);
  const rgb = colors[index].slice(1).match(/../g).map(value => parseInt(value, 16)).join(', ');
  return `--${name}-rgb: ${rgb};`;
}).join('\n'));
const channelCss = `:root:root { ${channels[0]} }\n${manual} { ${channels[1]} }\n@media (prefers-color-scheme: dark) { ${automatic} { ${channels[1]} } }`;
const fontFiles = ['poppins-400.woff2', 'poppins-600.woff2', 'lora-variable.woff2'];
const fontFaces = reference.match(/@font-face \{[^}]+\}/g);
assert.equal(fontFaces?.length, 3);
const fonts = fontFaces.map((face, index) => {
  const name = fontFiles[index];
  const data = readFileSync(file(`vendor/fonts/${name}`));
  assert.equal(data.toString('ascii', 0, 4), 'wOF2', `Invalid font: ${name}`);
  return face.replace(/url\("[^"]+"\)/, `url("data:font/woff2;base64,${data.toString('base64')}")`);
}).join('\n');
const fontLicenses = ['Poppins', 'Lora'].map(name => readFileSync(file(`vendor/fonts/${name}-OFL.txt`), 'utf8')).join('\n');
const css = `/* Adapted from KIY7086/LINUX-DO-Theme, commit 811a879b78fc99cf556c4d03494ad55fb985e857. GPL-3.0. */\n/* Font and palette reference: https://cdn.jsdelivr.net/gh/yuyinws/v2ex-theme@v1.6.0/v2ex-claude.css */\n/* Embedded font licenses:\n${fontLicenses}\n*/\n${fonts}\n${base}\n@media (prefers-color-scheme: dark) {\n${autoDark}\n}\n:root:root {\n${tokens.join('\n')}\n}\n${channelCss}\n${overrides}`;
assert(!css.includes('html.scheme-dark'), 'No JavaScript theme watcher should be required');
assert(!/@import\b|url\(\s*["']?https?:/i.test(css), 'Keep the installed style self-contained');

const usercss = `/* ==UserStyle==
@name         LINUX DO Claude Paper
@namespace    local.linux-do-claude-paper
@version      1.0.0
@description  Warm paper and terracotta theme, adapted from KIY7086/LINUX-DO-Theme.
@author       Local adaptation, component styles by KIY7086
@license      GPL-3.0
@homepageURL  https://github.com/TakiGuan/linuxdo-theme
@supportURL   https://github.com/TakiGuan/linuxdo-theme/issues
@updateURL    https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.css
==/UserStyle== */

@-moz-document url-prefix("https://linux.do/") {
${css}
}
`;
const userscript = `// ==UserScript==
// @name         LINUX DO Claude Paper
// @namespace    local.linux-do-claude-paper
// @version      1.0.0
// @description  Warm paper and terracotta theme, adapted from KIY7086/LINUX-DO-Theme.
// @author       Local adaptation, component styles by KIY7086
// @license      GPL-3.0
// @homepageURL  https://github.com/TakiGuan/linuxdo-theme
// @supportURL   https://github.com/TakiGuan/linuxdo-theme/issues
// @updateURL    https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js
// @downloadURL  https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js
// @match        https://linux.do/*
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// ==/UserScript==

GM_addStyle(${JSON.stringify(css)});
`;
writeFileSync(file('linux-do-claude.user.css'), usercss);
writeFileSync(file('linux-do-claude.user.js'), userscript);
console.log('Built self-contained Stylus and Tampermonkey editions from the same CSS.');
