export function installLocalIdentity() {
  const STORAGE_KEY = 'ld-claude-local-identity';
  const TITLE_PRESETS = [
    { label: '使用账号原生', value: '' },
    { label: '种子用户（全息渐变）', value: '种子用户' },
    { label: 'premium（全息渐变）', value: 'premium' },
    { label: '破界者（全息渐变）', value: '破界者' },
    { label: '领导者', value: '领导者' },
    { label: '龙行龘龘', value: '龙行龘龘' },
  ];
  const FLAIR_PRESETS = [
    { id: '', label: '使用账号原生' },
    { id: 'g-s-music', label: 'g-s-music（爱乐之城）', type: 'image', value: 'https://cdn3.ldstatic.com/original/4X/9/4/6/946273630545a004f60ea28551e47f2ca448a01e.gif', color: '#2acc57' },
    { id: 'g-s-acgn', label: 'g-s-acgn（二次元）', type: 'image', value: 'https://cdn3.ldstatic.com/original/4X/0/e/8/0e83c8a502c286423e8fd5fdd29b254d676b8940.gif' },
    { id: 'g-s-gaming-life', label: 'g-s-gaming-life（游戏人生）', type: 'image', value: 'https://cdn3.ldstatic.com/original/4X/f/c/f/fcf90d85ad757e9b994b1be73a53106b281bd14f.gif', color: '#FF0000' },
    { id: 'g-s-research', label: 'g-s-research（人类之光）', type: 'image', value: 'https://cdn3.ldstatic.com/original/4X/7/5/9/7591f23cdb46385750421a70cd227c771ede9f34.gif', bg: '#8da0cbbb', color: '#ffffff' },
    { id: 'trust_level_3', label: 'trust_level_3（三级徽章）', type: 'image', value: 'https://cdn3.ldstatic.com/original/3X/9/d/9d8a9be47928b3e1a35aaf632f9eeafa32600765.png', bg: '#2e303d', color: '#ffffff' },
    { id: 'admins', label: 'admins（蓝色电池）', type: 'icon', value: 'battery-quarter', bg: '#00aeff', color: '#ffffff' },
    { id: 'g-verified-staff', label: 'g-verified-staff（机构蓝标）', type: 'icon', value: 'id-badge', bg: '#3369FF', color: '#ffffff' },
  ];

  let me = '';
  let scheduled = false;

  function safeHttpsUrl(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return '';
    try {
      const url = new URL(raw.trim());
      if (url.protocol !== 'https:') return '';
      return url.href.replace(/["'()\\]/g, encodeURIComponent);
    } catch { return ''; }
  }

  function safeIconName(raw) {
    return typeof raw === 'string' && /^[a-z0-9-]+$/i.test(raw) ? raw : '';
  }

  function loadConfig() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!parsed || typeof parsed !== 'object') return { title: '', flair: null };
      const title = typeof parsed.title === 'string' ? parsed.title.trim().slice(0, 60) : '';
      let flair = null;
      if (parsed.flair && typeof parsed.flair === 'object') {
        const f = parsed.flair;
        if (f.type === 'image') {
          const url = safeHttpsUrl(f.value);
          if (url) flair = { id: String(f.id || 'custom'), type: 'image', value: url, bg: String(f.bg || ''), color: String(f.color || ''), name: String(f.name || f.id || 'custom') };
        } else if (f.type === 'icon') {
          const icon = safeIconName(f.value);
          if (icon) flair = { id: String(f.id || icon), type: 'icon', value: icon, bg: String(f.bg || ''), color: String(f.color || ''), name: String(f.name || f.id || icon) };
        }
      }
      return { title, flair };
    } catch { return { title: '', flair: null }; }
  }

  function saveConfig(config) {
    try {
      if (!config.title && !config.flair) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {}
  }

  function detectUser() {
    if (me) return me;
    const avatarSrc = document.querySelector('#current-user img.avatar')?.getAttribute('src') || '';
    const avatarMatch = avatarSrc.match(/\/user_avatar\/[^/]+\/([^/]+)\//i);
    if (avatarMatch) return (me = decodeURIComponent(avatarMatch[1]).toLowerCase());
    try {
      const emberUser = window.require?.('discourse/models/user')?.default?.current?.()?.username;
      if (emberUser) return (me = emberUser.toLowerCase());
    } catch {}
    try {
      const raw = document.getElementById('data-preloaded')?.dataset?.preloaded;
      if (raw) {
        const preloaded = JSON.parse(raw);
        const cu = typeof preloaded.currentUser === 'string' ? JSON.parse(preloaded.currentUser) : preloaded.currentUser;
        if (cu?.username) return (me = cu.username.toLowerCase());
      }
    } catch {}
    const link = document.querySelector('#current-user a[href^="/u/"]');
    const match = link?.getAttribute('href')?.match(/^\/u\/([^/?#]+)/i);
    if (match) return (me = decodeURIComponent(match[1]).toLowerCase());
    return '';
  }

  function sameUser(candidate) {
    return Boolean(me && candidate && candidate.trim().toLowerCase() === me);
  }

  function applyTitle(container, selector, title, tag = 'span', baseClass = 'user-title') {
    if (!container) return;
    let node = container.querySelector(selector);
    if (!title) {
      if (!node) return;
      if (node.dataset.ldLocal === '1') { node.remove(); return; }
      if (node.dataset.ldOrigText !== undefined) {
        node.textContent = node.dataset.ldOrigText;
        node.className = node.dataset.ldOrigClass || baseClass;
        delete node.dataset.ldOrigText;
        delete node.dataset.ldOrigClass;
      }
      return;
    }
    const targetClass = `${baseClass} user-title--${title}`;
    const setWrappedSpan = (el) => {
      const spanClass = `user-title user-title--${title}`;
      const existing = el.querySelector(':scope > span.user-title');
      if (existing && existing.className === spanClass && existing.textContent === title) return;
      const span = document.createElement('span');
      span.className = spanClass;
      span.textContent = title;
      el.replaceChildren(span);
    };
    if (!node) {
      node = document.createElement(tag);
      node.dataset.ldLocal = '1';
      node.className = targetClass;
      if (tag === 'span') node.textContent = title;
      else setWrappedSpan(node);
      container.append(node);
      return;
    }
    if (node.dataset.ldLocal !== '1' && node.dataset.ldOrigText === undefined) {
      node.dataset.ldOrigText = node.textContent;
      node.dataset.ldOrigClass = node.className;
    }
    if (node.className !== targetClass) node.className = targetClass;
    if (node.tagName === 'SPAN') {
      if (node.textContent.trim() !== title) node.textContent = title;
    } else {
      setWrappedSpan(node);
    }
  }

  function buildFlairIcon(iconName) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', `fa d-icon d-icon-${iconName} svg-icon fa-width-auto svg-string`);
    svg.setAttribute('width', '1em');
    svg.setAttribute('height', '1em');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#${iconName}`);
    svg.append(use);
    return svg;
  }

  function applyFlair(container, flair) {
    if (!container) return;
    let node = container.querySelector(':scope > .avatar-flair');
    if (!flair) {
      if (!node) return;
      if (node.dataset.ldLocal === '1') { node.remove(); return; }
      if (node.dataset.ldOrigClass !== undefined) {
        node.className = node.dataset.ldOrigClass;
        node.setAttribute('style', node.dataset.ldOrigStyle || '');
        node.title = node.dataset.ldOrigTitle || '';
        node.replaceChildren(...(node._ldOrigNodes || []));
        delete node.dataset.ldOrigClass;
        delete node.dataset.ldOrigStyle;
        delete node.dataset.ldOrigTitle;
        delete node.dataset.ldFlairSig;
      }
      return;
    }
    const sig = `${flair.type}:${flair.value}:${flair.bg}:${flair.color}`;
    if (!node) {
      node = document.createElement('div');
      node.dataset.ldLocal = '1';
      container.append(node);
    } else if (node.dataset.ldLocal !== '1' && node.dataset.ldOrigClass === undefined) {
      node.dataset.ldOrigClass = node.className;
      node.dataset.ldOrigStyle = node.getAttribute('style') || '';
      node.dataset.ldOrigTitle = node.title || '';
      node._ldOrigNodes = [...node.childNodes].map(child => child.cloneNode(true));
    }
    if (node.dataset.ldFlairSig === sig) return;
    node.dataset.ldFlairSig = sig;
    node.title = flair.name || flair.id || 'local-flair';
    node.style.backgroundImage = '';
    node.style.backgroundColor = flair.bg || '';
    node.style.color = flair.color || '';
    if (flair.type === 'image') {
      node.className = `avatar-flair avatar-flair-${flair.id} avatar-flair-image`;
      node.style.backgroundImage = `url("${flair.value}")`;
      node.replaceChildren();
    } else {
      node.className = `avatar-flair avatar-flair-${flair.id} rounded`;
      node.replaceChildren(buildFlairIcon(flair.value));
    }
  }

  function applyDisplays(config) {
    if (!detectUser()) return;
    // 1. Topic posts
    for (const post of document.querySelectorAll('.topic-post')) {
      const card = post.querySelector('.names a[data-user-card], .main-avatar[data-user-card]')?.dataset?.userCard;
      if (!sameUser(card)) continue;
      applyTitle(post.querySelector('.topic-meta-data .names'), '.user-title', config.title);
      applyFlair(post.querySelector('.topic-avatar .post-avatar'), config.flair);
    }
    // 2. User card popup
    const userCard = document.querySelector('#user-card.show, .user-card.show, #user-card');
    if (userCard) {
      const href = userCard.querySelector('.names a[href^="/u/"], .user-card-avatar a[href^="/u/"]')?.getAttribute('href') || '';
      const match = href.match(/^\/u\/([^/?#]+)/i);
      if (match && sameUser(decodeURIComponent(match[1]))) {
        applyTitle(userCard.querySelector('.names'), '.user-title', config.title, 'h3', 'user-title');
        applyFlair(userCard.querySelector('.user-card-avatar'), config.flair);
      }
    }
    // 3. User profile page (never touch preference form controls)
    const profileMatch = location.pathname.match(/^\/u\/([^/?#]+)/i);
    if (profileMatch && sameUser(decodeURIComponent(profileMatch[1]))) {
      const details = document.querySelector('.user-main .details');
      if (details) {
        applyTitle(details.querySelector('.user-profile-names'), '.user-profile-names__title, .user-title', config.title, 'h3', 'user-profile-names__title user-title');
        applyFlair(details.querySelector('.user-profile-avatar'), config.flair);
      }
    }
  }

  function mountPreferencesPanel() {
    if (!detectUser()) return;
    const prefMatch = location.pathname.match(/^\/u\/([^/?#]+)\/preferences\/account\/?$/i);
    if (!prefMatch || !sameUser(decodeURIComponent(prefMatch[1]))) return;
    const anchor = document.querySelector('.control-group.pref-flair') || document.querySelector('.control-group.pref-title') || document.querySelector('.control-group.pref-username');
    if (!anchor || document.querySelector('.ld-local-box')) return;

    const config = loadConfig();
    const box = document.createElement('div');
    box.className = 'control-group ld-local-box';

    const label = document.createElement('label');
    label.className = 'control-label';
    label.textContent = '本地头衔与资质（仅本机显示）';

    const controls = document.createElement('div');
    controls.className = 'controls ld-local-controls';

    // Title row
    const titleRow = document.createElement('div');
    titleRow.className = 'ld-local-row';
    const titleSelect = document.createElement('select');
    titleSelect.className = 'ld-local-input';
    titleSelect.setAttribute('aria-label', '本地头衔预设');
    for (const preset of TITLE_PRESETS) {
      const opt = document.createElement('option');
      opt.value = preset.value;
      opt.textContent = preset.label;
      titleSelect.append(opt);
    }
    const titleCustomOpt = document.createElement('option');
    titleCustomOpt.value = '__custom__';
    titleCustomOpt.textContent = '自定义文字…';
    titleSelect.append(titleCustomOpt);

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.maxLength = 60;
    titleInput.className = 'ld-local-input';
    titleInput.placeholder = '输入任意本地头衔，如 种子用户 / premium';
    titleInput.value = config.title;
    titleSelect.value = TITLE_PRESETS.some(p => p.value === config.title) ? config.title : '__custom__';
    titleRow.append(titleSelect, titleInput);

    // Flair row
    const flairRow = document.createElement('div');
    flairRow.className = 'ld-local-row';
    const flairSelect = document.createElement('select');
    flairSelect.className = 'ld-local-input';
    flairSelect.setAttribute('aria-label', '本地资质图标预设');
    for (const preset of FLAIR_PRESETS) {
      const opt = document.createElement('option');
      opt.value = preset.id;
      opt.textContent = preset.label;
      flairSelect.append(opt);
    }
    const flairCustomOpt = document.createElement('option');
    flairCustomOpt.value = '__custom__';
    flairCustomOpt.textContent = '自定义 HTTPS 图片 URL…';
    flairSelect.append(flairCustomOpt);

    const flairUrlInput = document.createElement('input');
    flairUrlInput.type = 'url';
    flairUrlInput.className = 'ld-local-input';
    flairUrlInput.placeholder = 'https://...（GIF/PNG/SVG 图标地址）';
    const matchedFlair = config.flair && FLAIR_PRESETS.find(p => p.id && p.id === config.flair.id);
    flairSelect.value = !config.flair ? '' : matchedFlair ? matchedFlair.id : '__custom__';
    flairUrlInput.value = config.flair?.type === 'image' ? config.flair.value : '';
    flairRow.append(flairSelect, flairUrlInput);

    // Actions + status
    const actionRow = document.createElement('div');
    actionRow.className = 'ld-local-actions';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-default btn-small';
    resetBtn.textContent = '恢复默认';
    const status = document.createElement('span');
    status.className = 'ld-local-status';
    actionRow.append(resetBtn, status);

    const hint = document.createElement('div');
    hint.className = 'instructions';
    hint.textContent = '独立于账号表单，修改立即保存到本机浏览器，不提交到论坛服务器。';

    function commit(note) {
      const nextTitle = titleInput.value.trim().slice(0, 60);
      let nextFlair = null;
      const preset = FLAIR_PRESETS.find(p => p.id && p.id === flairSelect.value);
      if (preset) {
        nextFlair = { id: preset.id, type: preset.type, value: preset.value, bg: preset.bg || '', color: preset.color || '', name: preset.id };
      } else if (flairSelect.value === '__custom__' && flairUrlInput.value.trim()) {
        const url = safeHttpsUrl(flairUrlInput.value);
        if (!url) { status.textContent = '图标地址仅支持 https://'; return; }
        nextFlair = { id: 'custom', type: 'image', value: url, bg: '', color: '', name: 'custom' };
      }
      const next = { title: nextTitle, flair: nextFlair };
      saveConfig(next);
      applyDisplays(next);
      status.textContent = note;
    }

    for (const input of [titleInput, flairUrlInput]) {
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); input.dispatchEvent(new Event('change')); }
      });
    }
    titleSelect.addEventListener('change', () => {
      if (titleSelect.value !== '__custom__') titleInput.value = titleSelect.value;
      commit('已保存本地头衔');
    });
    titleInput.addEventListener('change', () => {
      titleSelect.value = TITLE_PRESETS.some(p => p.value === titleInput.value.trim()) ? titleInput.value.trim() : '__custom__';
      commit('已保存本地头衔');
    });
    flairSelect.addEventListener('change', () => {
      const preset = FLAIR_PRESETS.find(p => p.id && p.id === flairSelect.value);
      if (preset) flairUrlInput.value = preset.type === 'image' ? preset.value : '';
      else if (flairSelect.value === '') flairUrlInput.value = '';
      commit('已保存本地资质');
    });
    flairUrlInput.addEventListener('change', () => {
      if (flairUrlInput.value.trim()) flairSelect.value = '__custom__';
      commit('已保存本地资质');
    });
    resetBtn.addEventListener('click', () => {
      titleSelect.value = '';
      titleInput.value = '';
      flairSelect.value = '';
      flairUrlInput.value = '';
      commit('已恢复账号原生显示');
    });

    controls.append(titleRow, flairRow, actionRow);
    box.append(label, controls, hint);
    anchor.after(box);
  }

  function scan() {
    scheduled = false;
    mountPreferencesPanel();
    const config = loadConfig();
    if (config.title || config.flair) applyDisplays(config);
  }

  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(scan); }
  }

  const observer = new MutationObserver(records => {
    if (records.some(r => !r.target.closest?.('.ld-local-box'))) schedule();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('popstate', schedule);
  scan();
}
