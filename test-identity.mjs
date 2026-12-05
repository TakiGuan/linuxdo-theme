import assert from 'node:assert/strict';
import { installLocalIdentity } from './local-identity.mjs';

// Minimal DOM harness so `node test-identity.mjs` runs with zero dependencies.
class NodeStub {
  constructor(tag, { id = '', className = '', dataset = {}, attrs = {}, text = '' } = {}) {
    this.tagName = tag.toUpperCase();
    this.id = id;
    this.className = className;
    this.dataset = { ...dataset };
    this.attrs = { ...attrs };
    this.style = {};
    this.title = '';
    this.value = '';
    this.children = [];
    this.childNodes = this.children;
    this.parent = null;
    this.listeners = new Map();
    this._text = text;
  }
  get textContent() { return this.children.length ? this.children.map(c => c.textContent).join('') : this._text; }
  set textContent(v) { this._text = String(v); this.children.length = 0; }
  append(...nodes) { for (const n of nodes) { n.parent = this; this.children.push(n); } }
  after(node) {
    if (!this.parent) return;
    const i = this.parent.children.indexOf(this);
    node.parent = this.parent;
    this.parent.children.splice(i + 1, 0, node);
  }
  remove() {
    if (!this.parent) return;
    const i = this.parent.children.indexOf(this);
    if (i >= 0) this.parent.children.splice(i, 1);
    this.parent = null;
  }
  replaceChildren(...nodes) { this.children.length = 0; this._text = ''; this.append(...nodes); }
  cloneNode() { return new NodeStub(this.tagName, { id: this.id, className: this.className, dataset: this.dataset, attrs: this.attrs, text: this._text }); }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return k === 'style' ? (this.attrs.style || '') : (this.attrs[k] ?? null); }
  addEventListener(type, fn) { this.listeners.set(type, [...(this.listeners.get(type) || []), fn]); }
  dispatchEvent(ev) { for (const fn of this.listeners.get(ev.type) || []) fn(ev); }
  closest(sel) {
    let cur = this;
    while (cur) { if (matches(cur, sel)) return cur; cur = cur.parent; }
    return null;
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  querySelectorAll(sel) {
    const parts = sel.split(',').map(s => s.trim());
    const out = [];
    const walk = (node, root) => {
      for (const child of node.children) {
        if (parts.some(p => matchesChain(child, p, root))) out.push(child);
        walk(child, root);
      }
    };
    walk(this, this);
    return out;
  }
}

function matches(node, simple) {
  if (simple.startsWith('#')) {
    const [id, ...cls] = simple.slice(1).split('.');
    return node.id === id && cls.every(c => node.className.split(/\s+/).includes(c));
  }
  const attrMatch = simple.match(/^([a-z0-9.-]*)\[([^\]=^]+)(?:(\^?=)"?([^"\]]+)"?)?\]$/i);
  if (attrMatch) {
    const [, prefix, attr, op, val] = attrMatch;
    if (prefix && !matches(node, prefix)) return false;
    const actual = attr.startsWith('data-')
      ? node.dataset[attr.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())]
      : node.getAttribute(attr);
    if (actual == null) return false;
    if (!op) return true;
    return op === '^=' ? String(actual).startsWith(val) : String(actual) === val;
  }
  const [tagPart, ...classes] = simple.split('.');
  if (tagPart && node.tagName !== tagPart.toUpperCase()) return false;
  const nodeClasses = node.className.split(/\s+/).filter(Boolean);
  return classes.every(c => nodeClasses.includes(c));
}

function matchesChain(node, selector, scopeRoot) {
  if (selector.startsWith(':scope > ')) {
    return node.parent === scopeRoot && matches(node, selector.slice(9).trim());
  }
  const tokens = selector.trim().split(/\s+/);
  if (!matches(node, tokens.at(-1))) return false;
  let cur = node.parent;
  for (let i = tokens.length - 2; i >= 0; i--) {
    while (cur && !matches(cur, tokens[i])) cur = cur.parent;
    if (!cur) return false;
    cur = cur.parent;
  }
  return true;
}

function makeEnv(pathname, preloadedUser, initialStore = {}) {
  const store = new Map(Object.entries(initialStore));
  const body = new NodeStub('body');
  const preloaded = new NodeStub('div', {
    id: 'data-preloaded',
    dataset: { preloaded: JSON.stringify({ currentUser: JSON.stringify({ username: preloadedUser }) }) },
  });
  body.append(preloaded);
  const listeners = [];
  globalThis.localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k),
  };
  globalThis.location = { pathname };
  globalThis.requestAnimationFrame = fn => fn();
  globalThis.MutationObserver = class { constructor(cb) { listeners.push(cb); } observe() {} };
  globalThis.window = { addEventListener() {} };
  globalThis.Event = class { constructor(type) { this.type = type; this.defaultPrevented = false; } preventDefault() { this.defaultPrevented = true; } };
  globalThis.document = {
    body,
    getElementById: id => body.querySelectorAll(`#${id}`)[0] || null,
    querySelector: sel => body.querySelector(sel),
    querySelectorAll: sel => body.querySelectorAll(sel),
    createElement: tag => new NodeStub(tag),
    createElementNS: (_ns, tag) => new NodeStub(tag),
  };
  return { body, store, triggerMutation: () => listeners.forEach(cb => cb([{ target: body }])) };
}

function buildPost(username, origTitle) {
  const post = new NodeStub('div', { className: 'topic-post' });
  const meta = new NodeStub('div', { className: 'topic-meta-data' });
  const names = new NodeStub('div', { className: 'names' });
  const link = new NodeStub('a', { dataset: { userCard: username }, text: username });
  names.append(link);
  if (origTitle) names.append(new NodeStub('span', { className: `user-title user-title--${origTitle}`, text: origTitle }));
  meta.append(names);
  const avatarWrap = new NodeStub('div', { className: 'topic-avatar' });
  const postAvatar = new NodeStub('div', { className: 'post-avatar' });
  avatarWrap.append(postAvatar);
  post.append(avatarWrap, meta);
  return { post, names, postAvatar };
}

// Test 1: overrides own post only, idempotent on repeat mutations, ignores other users
{
  const saved = JSON.stringify({
    title: '种子用户',
    flair: { id: 'admins', type: 'icon', value: 'battery-quarter', bg: '#00aeff', color: '#ffffff', name: 'admins' },
  });
  const env = makeEnv('/t/topic/1', 'Crixs', { 'ld-claude-local-identity': saved });
  const mine = buildPost('crixs', '指导顾问');
  const other = buildPost('alice', '活跃用户');
  env.body.append(mine.post, other.post);

  installLocalIdentity();
  env.triggerMutation();

  const myTitles = mine.names.querySelectorAll('.user-title');
  assert.equal(myTitles.length, 1);
  assert.equal(myTitles[0].textContent, '种子用户');
  assert.equal(myTitles[0].className, 'user-title user-title--种子用户');

  const myFlairs = mine.postAvatar.querySelectorAll(':scope > .avatar-flair');
  assert.equal(myFlairs.length, 1);
  assert.equal(myFlairs[0].className, 'avatar-flair avatar-flair-admins rounded');

  assert.equal(other.names.querySelector('.user-title').textContent, '活跃用户');
  assert.equal(other.postAvatar.querySelectorAll(':scope > .avatar-flair').length, 0);
}

// Test 2: preferences panel updates localStorage, rejects non-https URLs, prevents Enter submit, and resets cleanly
{
  const env = makeEnv('/u/Crixs/preferences/account', 'Crixs');
  const form = new NodeStub('form');
  const prefFlair = new NodeStub('div', { className: 'control-group pref-flair' });
  form.append(prefFlair);
  const mine = buildPost('Crixs', '指导顾问');
  env.body.append(form, mine.post);

  installLocalIdentity();
  const box = env.body.querySelector('.ld-local-box');
  assert(box, 'Local preferences box should be mounted');

  const [titleSelect, titleInput, flairSelect, flairInput] = box.querySelectorAll('.ld-local-input');
  titleSelect.value = 'premium';
  titleSelect.dispatchEvent(new Event('change'));
  assert.equal(JSON.parse(env.store.get('ld-claude-local-identity')).title, 'premium');
  assert.equal(mine.names.querySelector('.user-title').className, 'user-title user-title--premium');

  // Unsafe URL must be rejected
  flairSelect.value = '__custom__';
  flairInput.value = 'javascript:alert(1)';
  flairInput.dispatchEvent(new Event('change'));
  assert.equal(JSON.parse(env.store.get('ld-claude-local-identity')).flair, null);
  assert(box.querySelector('.ld-local-status').textContent.includes('https://'));

  // Enter key inside input must call preventDefault to avoid submitting outer account form
  const enterEv = new Event('keydown');
  enterEv.key = 'Enter';
  titleInput.dispatchEvent(enterEv);
  assert.equal(enterEv.defaultPrevented, true);

  // Reset restores original title and clears storage
  box.querySelector('button').dispatchEvent(new Event('click'));
  assert.equal(env.store.has('ld-claude-local-identity'), false);
  assert.equal(mine.names.querySelector('.user-title').textContent, '指导顾问');
  assert.equal(mine.names.querySelector('.user-title').className, 'user-title user-title--指导顾问');
}

// Test 3: detects current user from #current-user avatar URL (when #data-preloaded is cleared) and wraps profile title in span
{
  const saved = JSON.stringify({ title: '种子用户', flair: null });
  const env = makeEnv('/u/Crixs/summary', '', { 'ld-claude-local-identity': saved });
  env.body.querySelector('#data-preloaded').dataset.preloaded = '{}';
  const currentUser = new NodeStub('li', { id: 'current-user' });
  currentUser.append(new NodeStub('img', { className: 'avatar', attrs: { src: 'https://cdn.ldstatic.com/user_avatar/linux.do/crixs/96/574311_2.png' } }));
  const userMain = new NodeStub('div', { className: 'user-main' });
  const details = new NodeStub('div', { className: 'details' });
  const names = new NodeStub('div', { className: 'user-profile-names' });
  const titleDiv = new NodeStub('div', { className: 'user-profile-names__title', text: '指导顾问' });
  names.append(titleDiv);
  details.append(names);
  userMain.append(details);
  env.body.append(currentUser, userMain);

  installLocalIdentity();
  const innerSpan = titleDiv.querySelector(':scope > span.user-title');
  assert(innerSpan, 'Profile title should wrap text in span.user-title for native holographic CSS');
  assert.equal(innerSpan.className, 'user-title user-title--种子用户');
  assert.equal(innerSpan.textContent, '种子用户');
}

console.log('PASS: local title/flair overrides, isolation, idempotency, HTTPS validation, and reset.');
