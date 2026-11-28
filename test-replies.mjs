import assert from 'node:assert/strict';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// Reuse an installed Playwright, without adding a runtime userscript dependency.
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const script = readFileSync(new URL('linux-do-claude.user.js', import.meta.url), 'utf8');
const errors = [];
const post = (number, extra = {}) => ({
  id: number + 100, topic_id: 42, post_number: number, reply_to_post_number: 12,
  username: `reader${number}`, name: '', created_at: '2026-11-28T04:00:00Z', reply_count: 0,
  cooked: '<p>在原楼层下展开回复，阅读时就能保留上下文。</p>', ...extra,
});
const article = (number = 12, topic = 42, count = 3) => `
  <div class="topic-post" data-post-number="${number}">
    <article id="post_${number}" data-post-id="${number + 100}" data-topic-id="${topic}">
      <div class="names"><a class="username">${number === 12 ? 'chen · 楼主' : 'reader' + number}</a><span>#${number}</span></div>
      <div class="cooked"><p>${number === 12 ? '希望可以在原楼层下面直接展开回复，看完收起来，接着往下读。' : '这里是按时间排列的原楼层，仍然保留在原来的位置。'}</p></div>
      <section class="post-menu-area">${count ? `<button class="show-replies" onclick="window.nativeViews = (window.nativeViews || 0) + 1">${count} 条回复</button>` : ''}<button class="reply" onclick="window.nativeReplies = (window.nativeReplies || 0) + 1">回复</button></section>
    </article>
  </div>`;
const fixture = `<!doctype html><html lang="zh-CN" style="color-scheme:light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <style>
    * { box-sizing:border-box } body { margin:0; font-size:16px }
    header { padding:18px 24px; border-bottom:1px solid var(--vc-line); font:600 18px var(--vc-ui) }
    main { max-width:820px; margin:36px auto; padding:0 24px }
    h1 { font:600 26px var(--vc-reading); margin:0 0 12px }
    .fixture-note { color:var(--vc-muted); font:14px var(--vc-ui); margin-bottom:32px }
    article { padding:24px 0; border-top:1px solid var(--vc-line) }
    .names { display:flex; justify-content:space-between; font:14px var(--vc-ui) }
    .cooked { font:18px/1.85 var(--vc-reading); color:var(--vc-ink) }
    .post-menu-area { display:flex; align-items:center; justify-content:space-between }
    button { font:inherit; color:inherit; background:transparent; border:0; cursor:pointer }
    a { text-decoration:none } @media(max-width:600px) { main{padding:0 16px;margin:24px auto} h1{font-size:22px} }
  </style></head><body><header>LINUX DO</header><main><h1>让讨论留在原楼层下面</h1><p class="fixture-note">楼中楼功能 · 本地模拟数据</p>${article()}${article(13, 42, 0)}</main></body></html>`;

async function setup(handler, pathname = '/t/topic/42') {
  const context = await browser.newContext({ viewport: { width: 1280, height: 1100 } });
  const page = await context.newPage();
  const calls = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    const match = url.pathname.match(/^\/posts\/(\d+)\/replies.json$/);
    if (match) {
      const id = Number(match[1]);
      const after = Number(url.searchParams.get('after'));
      calls.push({ id, after });
      assert.equal(route.request().method(), 'GET');
      const result = await handler(id, after, calls.length);
      await route.fulfill(Array.isArray(result)
        ? { json: result }
        : { ...result, contentType: 'application/json' });
    } else if (url.origin === 'https://linux.do' && route.request().isNavigationRequest()) {
      await route.fulfill({ contentType: 'text/html', body: fixture });
    } else await route.abort();
  });
  await page.goto(`https://linux.do${pathname}`);
  await page.evaluate(source => {
    new Function('GM_addStyle', source)(css => {
      const style = document.createElement('style'); style.textContent = css; document.head.append(style);
    });
  }, script);
  const toggle = page.locator('#post_12 .post-menu-area .ld-replies-toggle');
  await toggle.waitFor();
  const panel = page.locator('#post_12 > .ld-replies-panel');
  return { context, page, calls, toggle, panel };
}

async function settled(panel) {
  await panel.page().waitForFunction(id => {
    const node = document.getElementById(id);
    return node && !node.hasAttribute('aria-busy');
  }, await panel.getAttribute('id'));
}

async function run(name, test) {
  await test();
  console.log(`PASS: ${name}`);
}

try {
  await run('lazy loading, keyboard, nesting, relationships, links and cached reopen', async () => {
    const { context, page, calls, toggle, panel } = await setup(id => id === 112
      ? [post(18, { reply_count: 1, actions_summary: [{ id: 2, count: 4 }] }), post(21), post(22, { reply_to_post_number: 99 })]
      : [post(27, { reply_to_post_number: 18 }), post(18, { reply_to_post_number: 18 })]);
    assert.equal(calls.length, 0);
    assert.equal(await panel.isVisible(), false);
    assert.equal(await toggle.getAttribute('aria-controls'), await panel.getAttribute('id'));
    await toggle.focus(); await page.keyboard.press('Enter'); await settled(panel);
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    assert.equal(await panel.locator(':scope > .ld-replies-list > .ld-reply').count(), 3);
    assert.equal(await panel.getByText('引用或关联 #12').count(), 1);
    assert.equal(calls.length, 1);
    const nested = panel.locator('.ld-replies-branch');
    await panel.locator('.ld-replies-toggle').click(); await settled(nested);
    assert.deepEqual(calls, [{ id: 112, after: 1 }, { id: 118, after: 1 }]);
    assert.equal(await nested.locator('.ld-reply').count(), 1, 'Ancestor cycles are omitted');
    assert.equal(await nested.getByText('回复 reader18 · #18').count(), 1);
    assert.equal(await panel.getByRole('link', { name: '前往原楼', exact: true }).first().getAttribute('href'), '/t/topic/42/18');
    await page.locator('main').evaluate((main, html) => main.insertAdjacentHTML('beforeend', html), article(18));
    await panel.getByRole('link', { name: '回复', exact: true }).first().click();
    assert.equal(await page.evaluate(() => window.nativeReplies), 1);
    await toggle.click(); await toggle.click(); assert.equal(calls.length, 2);
    await page.locator('#post_12 .show-replies').evaluate(node => { node.firstChild.nodeValue = '4 条回复'; });
    await page.waitForFunction(() => document.querySelector('#post_12 .ld-replies-toggle').textContent.includes('4 条'));
    await page.clock.install(); await page.clock.fastForward(61000);
    await toggle.click(); await toggle.click(); await settled(panel);
    assert.equal(calls.length, 3, 'Reopen refreshes old data');
    await context.close();
  });

  await run('20-item cursor pagination, deduplication and nonprogress recovery', async () => {
    let stalled = false;
    const { context, calls, toggle, panel } = await setup((id, after) => after === 1
      ? Array.from({ length: 20 }, (_, i) => post(i + 18))
      : stalled ? [post(37)] : [post(37), post(38)]);
    await toggle.click(); await settled(panel);
    const more = panel.locator(':scope > .ld-replies-more');
    assert.equal(await more.isVisible(), true);
    stalled = true; await more.click(); await settled(panel);
    assert.match(await panel.locator(':scope > .ld-replies-status').innerText(), /后续回复/);
    // Error responses must not poison the cursor cache.
    stalled = false;
    await more.click(); await settled(panel);
    assert.equal(await panel.locator(':scope > .ld-replies-list > .ld-reply').count(), 21);
    assert.deepEqual(calls.map(call => call.after), [1, 37, 37]);
    assert.equal(await more.isVisible(), false);
    await context.close();
  });

  await run('untrusted markup and cross-topic data validation', async () => {
    let invalid = true;
    const { context, page, toggle, panel } = await setup(() => invalid ? [post(18, { topic_id: 99 })] : [post(18, {
      cooked: '<script>window.exploited=1</script><img src="x" onerror="window.exploited=2"><a href="javascript:window.exploited=3" id="post_12" onclick="window.exploited=4">bad</a><iframe srcdoc="bad"></iframe><svg onload="window.exploited=5"></svg><p>Safe text <strong>and bold</strong></p><details open><summary>Spoiler</summary>Hidden</details>',
    })]);
    await toggle.click(); await settled(panel);
    assert.match(await panel.innerText(), /回复数据不可用/);
    invalid = false;
    await panel.locator(':scope > .ld-replies-more').click(); await settled(panel);
    const body = panel.locator('.ld-reply-cooked');
    assert.equal(await body.locator('script,iframe,svg,[onclick],[onerror],[id],a[href^="javascript:"]').count(), 0);
    assert.equal(await body.locator('strong').innerText(), 'and bold');
    assert.equal(await page.evaluate(() => window.exploited), undefined);
    await context.close();
  });

  await run('HTTP failures, retry, rate-limit cooldown, empty result and native fallback', async () => {
    const replies = [401, 403, 404, 429, 200];
    const { context, page, calls, toggle, panel } = await setup(() => {
      const status = replies.shift();
      return status === 200 ? [] : { status, headers: { 'Retry-After': '12' }, body: '{}' };
    });
    await page.clock.install();
    await toggle.click(); await settled(panel);
    assert.match(await panel.innerText(), /登录|权限/);
    const retry = panel.locator(':scope > .ld-replies-more');
    await retry.click(); await settled(panel); assert.match(await panel.innerText(), /登录|权限/);
    await retry.click(); await settled(panel); assert.match(await panel.innerText(), /删除|不可用/);
    await retry.click(); await settled(panel); assert.match(await panel.innerText(), /频繁/);
    await retry.click(); await settled(panel); assert.equal(calls.length, 4);
    await page.clock.fastForward(13000);
    await retry.click(); await settled(panel); assert.match(await panel.innerText(), /暂无可查看/);
    await panel.getByRole('button', { name: '使用原生回复查看' }).click();
    assert.equal(await page.evaluate(() => window.nativeViews), 1);
    assert.equal(await toggle.count(), 0);
    assert.equal(await page.locator('#post_12 .show-replies').isVisible(), true);
    await context.close();
  });

  await run('SPA navigation, stale DOM, recycled articles and bfcache restore', async () => {
    let finish;
    const gate = new Promise(resolve => { finish = resolve; });
    const { context, page, toggle, panel } = await setup(async (id, after, count) => {
      if (count === 1) await gate;
      return [post(18)];
    }, '/t/42/12');
    await toggle.click();
    await page.waitForFunction(() => document.querySelector('.ld-replies-panel[aria-busy]'));
    await page.evaluate(() => { history.pushState({}, '', '/t/other/43'); document.body.append(document.createElement('div')); });
    await toggle.waitFor({ state: 'detached' });
    finish();
    assert.equal(await page.locator('.ld-replies-toggle').count(), 0, 'Old-topic DOM is ignored');
    await page.evaluate(() => { history.pushState({}, '', '/t/42/12'); window.dispatchEvent(new PopStateEvent('popstate')); });
    await toggle.waitFor(); await toggle.click(); await settled(panel);
    assert.equal(await panel.locator('.ld-reply').count(), 1);
    await page.locator('#post_12').evaluate(node => { node.dataset.postId = '212'; });
    await page.waitForFunction(() => !document.querySelector('#post_12 .ld-reply'));
    await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide')));
    await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
    await toggle.waitFor();
    assert.equal(await page.locator('#post_12 .post-menu-area .ld-replies-toggle').count(), 1);
    await context.close();
  });

  await run('request timeout and malformed-response recovery', async () => {
    let finish;
    const gate = new Promise(resolve => { finish = resolve; });
    const { context, page, toggle, panel } = await setup(async (id, after, count) => {
      if (count === 1) { await gate; return []; }
      return count === 2 ? { status: 200, body: '<html>Login</html>' } : [post(18)];
    });
    await page.clock.install();
    await toggle.click(); await page.clock.fastForward(21000); await settled(panel);
    assert.match(await panel.innerText(), /超时/);
    finish();
    await panel.locator(':scope > .ld-replies-more').click(); await settled(panel);
    assert.match(await panel.innerText(), /回复数据不可用/);
    await panel.locator(':scope > .ld-replies-more').click(); await settled(panel);
    assert.equal(await panel.locator('.ld-reply').count(), 1);
    await context.close();
  });

  await run('desktop and narrow light/dark layouts, deep nesting and rich content', async () => {
    const { context, page, toggle, panel } = await setup(id => ({
      112: [post(18, { name: 'Lin', username: 'lin', reply_count: 1, actions_summary: [{ id: 2, count: 8 }] }), post(21, { name: 'Mika', username: 'mika', cooked: '<p>同意，展开后仍然能看到上一层在说什么。长讨论按需继续加载就好。</p>' }), post(22, { name: 'Alex', username: 'alex', reply_to_post_number: 21, cooked: '<p>也可以保留引用关系，方便回到讨论的出处。</p>' })],
      118: [post(27, { username: 'chen', reply_to_post_number: 18, reply_count: 1, cooked: '<p>是的，读完可以收起，再继续浏览后面的原楼层。</p>' })],
      127: [post(31, { username: 'reader31', reply_to_post_number: 27, reply_count: 1, cooked: '<p>更深的讨论也可以继续展开。</p>' })],
      131: [post(32, { username: 'a_very_long_username_'.repeat(6), reply_to_post_number: 31, cooked: `<p>${'a_long_unbroken_word'.repeat(12)}</p><pre><code>${'const veryLongLine = "example"; '.repeat(10)}</code></pre><table><tr><td>${'wide_table_'.repeat(30)}</td></tr></table><blockquote>引用内容也保留阅读层次。</blockquote>` })],
    })[id] || []);
    await toggle.click(); await settled(panel);
    await panel.locator('.ld-replies-toggle').first().click(); await settled(panel.locator('.ld-replies-branch').first());
    const screenshotDir = fileURLToPath(new URL('.playwright-mcp/', import.meta.url));
    if (process.env.REPLIES_SCREENSHOTS) mkdirSync(screenshotDir, { recursive: true });
    for (const [width, scheme] of [[1280, 'light'], [1280, 'dark'], [390, 'light'], [320, 'dark']]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.evaluate(scheme => { document.documentElement.style.colorScheme = scheme; }, scheme);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      if (process.env.REPLIES_SCREENSHOTS) await page.screenshot({ path: `${screenshotDir}inline-replies-${width}-${scheme}.png`, fullPage: true });
    }
    await panel.locator('.ld-replies-toggle[aria-expanded="false"]').first().click();
    await settled(panel.locator('.ld-replies-branch').nth(1));
    await panel.locator('.ld-replies-toggle[aria-expanded="false"]').first().click();
    await settled(panel.locator('.ld-replies-branch').nth(2));
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 1100 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${width}px deep thread overflow`);
      const box = await panel.locator('.ld-replies-flat').last().boundingBox();
      assert(box.width > width * .45, 'Deep nesting stays readable');
    }
    await context.close();
  });
  assert.deepEqual(errors, [], 'No uncaught browser errors');
} finally {
  await browser.close();
}
