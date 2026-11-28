// Bundled by build.mjs without a runtime module loader.
export function installInlineReplies() {
  const rootSelector = 'article[data-post-id]';
  const roots = new Map();
  const cache = new Map();
  const requests = new Map();
  const controllers = new Set();
  const nativeOnly = new WeakSet();
  let topicId = currentTopic();
  let sequence = 0;
  let scheduled = false;
  let cooldown = 0;

  function currentTopic() {
    const route = location.pathname.match(/^\/t\/([^/]+)(?:\/(\d+))?(?:\/\d+)?\/?$/);
    return route ? positive(/^\d+$/.test(route[1]) ? route[1] : route[2]) : 0;
  }

  function positive(value) {
    const number = Number(value);
    return Number.isSafeInteger(number) && number > 0 ? number : 0;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', {
      down: 'm6 9 6 6 6-6', up: 'm6 15 6-6 6 6',
      arrow: 'M6 18 18 6M7 6h11v11', reply: 'm9 5-6 6 6 6M3 11h10a7 7 0 0 1 7 7',
      heart: 'M20 5c-2-2-5-1-8 2-3-3-6-4-8-2-5 5 2 10 8 15 6-5 13-10 8-15Z',
    }[name]);
    svg.append(path);
    return svg;
  }

  function button(className, label, action) {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', event => { event.preventDefault(); action(); });
    return node;
  }

  function safeUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value, location.origin);
      return url.protocol === 'https:' ? url.href : '';
    } catch { return ''; }
  }

  function cooked(html) {
    const doc = new DOMParser().parseFromString(typeof html === 'string' ? html : '', 'text/html');
    const allowed = new Set('P BR DIV SPAN A IMG BLOCKQUOTE ASIDE PRE CODE STRONG B EM I U S DEL SMALL SUB SUP UL OL LI H1 H2 H3 H4 H5 H6 HR TABLE THEAD TBODY TFOOT TR TH TD DETAILS SUMMARY KBD MARK'.split(' '));
    for (const node of [...doc.body.querySelectorAll('*')]) {
      if (!allowed.has(node.tagName)) {
        if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|SVG|MATH|FORM|INPUT|BUTTON|TEXTAREA|SELECT|TEMPLATE|LINK|META)$/.test(node.tagName)) node.remove();
        else node.replaceWith(...node.childNodes);
        continue;
      }
      for (const attr of [...node.attributes]) {
        if (!['class', 'href', 'src', 'alt', 'title', 'colspan', 'rowspan'].includes(attr.name)) node.removeAttribute(attr.name);
      }
      for (const attr of ['href', 'src']) {
        if (!node.hasAttribute(attr)) continue;
        const url = safeUrl(node.getAttribute(attr));
        if (url) node.setAttribute(attr, url);
        else node.removeAttribute(attr);
      }
      if (node.tagName === 'A') node.setAttribute('rel', 'noopener noreferrer');
      if (node.tagName === 'IMG') { node.loading = 'lazy'; node.decoding = 'async'; }
    }
    const body = element('div', 'ld-reply-cooked');
    body.append(...doc.body.childNodes);
    return body;
  }

  async function getPage(id, after, signal) {
    const key = `${topicId}:${id}:${after}`;
    const saved = cache.get(key);
    if (saved && Date.now() - saved.time < 60000) return saved.posts;
    if (requests.has(key)) return requests.get(key);
    if (Date.now() < cooldown) throw new Error('请求较频繁，请稍后重试');
    const requestTopic = topicId;
    const request = (async () => {
      const timeout = new AbortController();
      const cancel = () => timeout.abort();
      signal.addEventListener('abort', cancel, { once: true });
      if (signal.aborted) cancel();
      const timer = setTimeout(cancel, 20000);
      let response;
      let posts;
      try {
        response = await fetch(`/posts/${id}/replies.json?after=${after}`, {
          credentials: 'same-origin', signal: timeout.signal,
          headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        });
        if (response.ok) posts = await response.json();
      } catch (error) {
        if (timeout.signal.aborted && !signal.aborted) throw new Error('请求超时，请重试');
        if (signal.aborted) throw error;
        throw new Error(response ? '回复数据不可用，请重试' : '网络连接失败，请重试');
      } finally {
        clearTimeout(timer); signal.removeEventListener('abort', cancel);
      }
      if (!response.ok) {
        if (response.status === 429) {
          const retry = response.headers.get('Retry-After');
          const delay = /^\d+$/.test(retry || '') ? Number(retry) * 1000 : Date.parse(retry) - Date.now();
          cooldown = Date.now() + Math.min(300000, Math.max(12000, delay || 0));
        }
        throw new Error(response.status === 429 ? '请求较频繁，请稍后重试'
          : [401, 403].includes(response.status) ? '需要登录或没有查看权限'
            : [404, 410].includes(response.status) ? '该楼层已删除或不可用' : `加载失败（${response.status}）`);
      }
      if (!Array.isArray(posts) || posts.some(post => !post || !positive(post.id) || !positive(post.post_number) || Number(post.topic_id) !== requestTopic)) {
        throw new Error('回复数据不可用，请重试');
      }
      if (posts.length && Math.max(...posts.map(post => post.post_number)) <= after) {
        throw new Error('没有取得后续回复，请重试');
      }
      if (requestTopic === topicId && !signal.aborted) {
        if (cache.size >= 100) cache.delete(cache.keys().next().value);
        cache.set(key, { time: Date.now(), posts });
      }
      return posts;
    })();
    requests.set(key, request);
    try { return await request; }
    finally { if (requests.get(key) === request) requests.delete(key); }
  }

  function originalLink(post, label, actionIcon = 'arrow') {
    const link = element('a', 'ld-reply-link', label);
    link.href = `/t/topic/${topicId}/${post.post_number}`;
    link.append(icon(actionIcon));
    if (actionIcon === 'reply') {
      link.title = '使用原楼层的回复功能';
      link.addEventListener('click', event => {
        if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const target = document.querySelector(`${rootSelector}[data-post-id="${post.id}"]`);
        const nativeReply = target?.querySelector('.post-menu-area button.reply');
        if (nativeReply) { event.preventDefault(); nativeReply.click(); }
        // Off-screen posts keep their native permalink and editor entry.
      });
    }
    return link;
  }

  function renderPost(post, parent, ancestors, depth, owner) {
    const row = element('div', 'ld-reply');
    const avatar = element('span', 'ld-reply-avatar', (post.name || post.username || '?').slice(0, 1));
    const avatarUrl = safeUrl(post.avatar_template?.replace('{size}', '48'));
    if (avatarUrl) {
      const img = document.createElement('img');
      img.src = avatarUrl; img.alt = ''; img.loading = 'lazy';
      img.addEventListener('error', () => img.remove(), { once: true });
      avatar.replaceChildren(img);
    }
    const content = element('div', 'ld-reply-content');
    const meta = element('div', 'ld-reply-meta');
    const author = element('a', 'ld-reply-author', post.name || post.username || '用户');
    author.href = `/u/${encodeURIComponent(post.username || '')}`;
    meta.append(author);
    if (post.name && post.name !== post.username) meta.append(element('span', 'ld-reply-handle', post.username));
    const time = new Date(post.created_at);
    if (!Number.isNaN(time.valueOf())) {
      const date = element('time', 'ld-reply-time', time.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }));
      date.dateTime = time.toISOString(); date.title = time.toLocaleString('zh-CN'); meta.append(date);
    }
    const floor = originalLink(post, `#${post.post_number}`);
    floor.classList.add('ld-reply-floor'); meta.append(floor);
    content.append(meta);
    const direct = Number(post.reply_to_post_number) === parent.post_number;
    if (!direct || depth > 1) {
      content.append(element('div', 'ld-reply-context', direct
        ? `回复 ${parent.username || ''} · #${parent.post_number}` : `引用或关联 #${parent.post_number}`));
    }
    content.append(cooked(post.cooked || '<p>该回复没有可显示的正文。</p>'));
    const actions = element('div', 'ld-reply-actions');
    const likes = post.actions_summary?.find(action => action.id === 2)?.count;
    if (positive(likes)) {
      const count = element('span', 'ld-reply-likes', String(likes));
      count.title = '点赞数'; count.prepend(icon('heart')); actions.append(count);
    }
    actions.append(originalLink(post, '回复', 'reply'), originalLink(post, '前往原楼'));
    content.append(actions);
    row.append(avatar, content);
    if (positive(post.reply_count) && !ancestors.has(post.id)) {
      const child = createBranch(post, depth, new Set([...ancestors, post.id]), owner);
      actions.prepend(child.toggle);
      content.append(child.panel);
    }
    return row;
  }

  function createBranch(parent, depth, ancestors, owner) {
    const panel = element('section', 'ld-replies-panel');
    panel.id = `ld-replies-${++sequence}`;
    panel.hidden = true;
    if (depth) panel.classList.add('ld-replies-branch');
    if (depth >= 2) panel.classList.add('ld-replies-flat');
    const heading = element('div', 'ld-replies-heading');
    const count = element('span', 'ld-replies-count');
    heading.append(element('span', '', depth ? `回复 #${parent.post_number}` : '回复此楼'), count);
    const list = element('div', 'ld-replies-list');
    const status = element('div', 'ld-replies-status');
    status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    const more = button('ld-replies-more', '加载更多回复', () => load());
    const toggle = button('ld-replies-toggle', '', () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden && loaded && Date.now() - loadedAt >= 60000 && !busy) {
        list.replaceChildren(); seen.clear(); after = 1; loaded = false; complete = false;
      }
      update();
      if (!panel.hidden && !loaded && !busy) load();
    });
    toggle.setAttribute('aria-controls', panel.id);
    const native = button('ld-replies-native', '使用原生回复查看', () => owner.fallback());
    panel.append(heading, list, status, more);
    if (!depth) panel.append(native);
    let busy = false;
    let loaded = false;
    let loadedAt = 0;
    let complete = false;
    let after = 1;
    const seen = new Set();

    function update() {
      toggle.replaceChildren(icon(panel.hidden ? 'down' : 'up'), document.createTextNode(`${panel.hidden ? '展开' : '收起'}${parent.reply_count ? ` ${parent.reply_count} 条` : ''}回复`));
      toggle.setAttribute('aria-expanded', String(!panel.hidden));
      count.textContent = seen.size ? `已显示 ${seen.size} 条${complete ? '' : ' · 可继续加载'}` : '';
      more.hidden = complete || (!loaded && !status.textContent);
      more.disabled = busy;
    }

    async function load() {
      if (busy || complete || !owner.valid()) return;
      busy = true;
      status.textContent = '正在加载回复…';
      panel.setAttribute('aria-busy', 'true');
      update();
      try {
        const posts = await getPage(parent.id, after, owner.controller.signal);
        if (!owner.valid()) return;
        const next = Math.max(after, ...posts.map(post => post.post_number));
        for (const post of posts) {
          if (post.post_number <= after || seen.has(post.id) || ancestors.has(post.id)) continue;
          seen.add(post.id);
          list.append(renderPost(post, parent, ancestors, depth + 1, owner));
        }
        after = next;
        if (!loaded) loadedAt = Date.now();
        loaded = true;
        complete = posts.length < 20;
        status.textContent = seen.size ? '' : complete ? '暂无可查看的回复。' : '本批没有新的可显示回复，可继续加载。';
        more.textContent = '加载更多回复';
      } catch (error) {
        if (!owner.valid()) return;
        status.textContent = error.name === 'AbortError' ? '加载已取消。' : error.message || '加载失败，请重试';
        more.textContent = '重试';
      } finally {
        busy = false;
        panel.removeAttribute('aria-busy');
        update();
      }
    }
    update();
    return { toggle, panel, update };
  }

  function release(article, owner) {
    owner.controller.abort(); controllers.delete(owner.controller);
    owner.toggle.remove(); owner.panel.remove();
    owner.native.classList.remove('ld-replies-replaced');
    roots.delete(article);
  }

  function scan() {
    scheduled = false;
    const current = currentTopic();
    if (current !== topicId) {
      for (const [article, owner] of roots) release(article, owner);
      for (const controller of controllers) controller.abort();
      cache.clear(); requests.clear(); topicId = current;
    }
    for (const [article, owner] of roots) {
      if (!article.isConnected || !owner.native.isConnected || !owner.toggle.isConnected || !owner.panel.isConnected || Number(article.dataset.postId) !== owner.post.id || (article.dataset.topicId && Number(article.dataset.topicId) !== topicId)) {
        release(article, owner);
      } else {
        const count = positive(owner.native.textContent.trim().match(/^(\d+)\s/)?.[1]);
        if (count !== owner.post.reply_count) { owner.post.reply_count = count; owner.update(); }
      }
    }
    if (!topicId) return;
    for (const article of document.querySelectorAll(rootSelector)) {
      if (roots.has(article) || nativeOnly.has(article) || article.closest('.ld-replies-panel')) continue;
      if (article.dataset.topicId && Number(article.dataset.topicId) !== topicId) continue;
      const native = article.querySelector('.post-menu-area .show-replies');
      const menu = native?.closest('.post-menu-area');
      const id = positive(article.dataset.postId);
      const number = positive(article.closest('[data-post-number]')?.dataset.postNumber || article.id.match(/post_(\d+)/)?.[1]);
      if (!native || !menu || !id || !number || article.querySelector('.embedded-posts.bottom')) continue;
      const nativeCount = native.textContent.trim().match(/^(\d+)\s/);
      const post = { id, post_number: number, reply_count: positive(nativeCount?.[1]) };
      const controller = new AbortController();
      controllers.add(controller);
      const owner = { native, controller, post,
        valid: () => !controller.signal.aborted && article.isConnected && currentTopic() === topicId && owner.panel.isConnected,
        fallback: () => { nativeOnly.add(article); release(article, owner); native.click(); },
      };
      const branch = createBranch(post, 0, new Set([id]), owner);
      Object.assign(owner, branch);
      roots.set(article, owner);
      native.classList.add('ld-replies-replaced');
      native.after(branch.toggle);
      menu.after(branch.panel);
    }
  }

  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(scan); }
  }
  const observer = new MutationObserver(records => {
    if (records.some(record => !record.target.closest?.('.ld-replies-panel, .ld-replies-toggle'))) schedule();
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['data-post-id', 'data-topic-id'] });
  window.addEventListener('popstate', schedule);
  window.addEventListener('pagehide', () => {
    for (const [article, owner] of roots) release(article, owner);
    cache.clear();
  });
  window.addEventListener('pageshow', schedule);
  scan();
}
