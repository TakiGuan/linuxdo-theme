# LD Claude Theme

A warm-paper and terracotta theme for [LINUX DO](https://linux.do/), available for Stylus and Tampermonkey. It adapts components from [KIY7086/LINUX-DO-Theme](https://github.com/KIY7086/LINUX-DO-Theme), keeps the palette of the [V2EX Claude v1.6.0 reference](https://cdn.jsdelivr.net/gh/yuyinws/v2ex-theme@v1.6.0/v2ex-claude.css), and uses the official Anthropic Sans and Anthropic Serif webfonts served by Claude.ai.

Choose one installation format. Do not enable both editions or the original KIY theme at the same time.

## Stylus, recommended

1. Install [Stylus](https://github.com/openstyles/stylus).
2. [Install LD Claude Theme for Stylus](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.css).
3. Confirm installation. The included URL rule limits it to `https://linux.do/`.
4. Refresh LINUX DO. Use the forum's existing Light, Dark, or Auto control.

If the browser shows source text, open the Stylus dashboard, create a style, choose **Import from Mozilla format**, paste the complete file, and save. This manual fallback needs no local-file permissions.

## Tampermonkey alternative

Install [Tampermonkey](https://www.tampermonkey.net/), then [install LD Claude Theme for Tampermonkey](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js) and refresh LINUX DO. If the browser shows source text, create a new script and replace all template text with the complete file. Enable script execution if Tampermonkey prompts for browser permission.

Only `GM_addStyle` is used. There are no polling loops, account-storage reads, or DOM replacements. The CSS loads official font files from `assets-proxy.anthropic.com`, using the browser's existing proxy and cache. If those requests fail or the site blocks remote fonts, text falls back to local fonts. Disable the style or script and refresh to restore the original appearance.

Both editions provide GitHub update URLs. Update checks and downloads follow the extension's own settings. If upgrading from the earlier local edition, disable any duplicate installation and keep only one copy enabled.

Version 1.2.4 renames the extension entry to **LD Claude Theme**. Use the existing entry's update action when upgrading. If reinstalling creates a second entry under the new name, disable the old entry to avoid overlapping styles.

## Design and scope

- Warm paper `#faf9f5`, dark ink `#141413`, and terracotta actions.
- Light and dark palettes follow the site's actual `color-scheme`, including manual overrides of the operating-system preference.
- v1.1.1 supports the Default and Horizon forum themes. Horizon's header icons, welcome heading, navigation states, page surfaces, and theme selector now use the same palette.
- Topic cards use pale borders, navigation uses warm gray, and announcements use neutral surfaces. Since v1.2.3, unread list titles use the reference's ink color and read titles use warm gray, following Discourse's native read state. Read titles have 6.40:1 contrast in light mode and 7.58:1 in dark mode. Terracotta remains on links, active states, and primary actions.
- Horizon's welcome-banner divider is removed and announcement emphasis uses warm gray. The welcome heading, topic detail headings, repeated sticky-header titles, and ordinary post/reply text use the reference's ink color, while quoted text uses warm gray.
- Since v1.2.5, post author IDs and display names also use ink, including staff names. Ordinary user titles and dates remain muted. List-title hover preserves the read/unread color, inline code inherits its surrounding text color, and topic statistics and neutral tags follow the reference's metadata colors. Category colors, decorated user titles, badge icons, reaction states, and list heat indicators remain site-specific. See `VALIDATION.md` for the element-by-element color comparison and remaining intentional differences.
- Existing forum navigation, topic structure, editor, and category colors remain available.
- All 13 light/dark palette pairs still match the v1.6.0 reference. The two forums have different HTML and components, so this is not a pixel-identical V2EX layout.
- Since v1.1.0, Anthropic Sans is used for controls and the topic list, and Anthropic Serif for topic headings, posts, and replies. Normal and italic faces support weights 300-800. Code retains the reference's monospace stack.
- The official fonts do not provide Chinese glyphs. Since v1.2.1, both fallback chains match the pinned V2EX reference after the first, official Claude Latin face. The reading chain includes Songti SC, Noto Serif CJK SC, **Noto Serif SC**, then SimSun. The UI chain retains system UI, PingFang SC, and Microsoft YaHei. Fonts must already be installed locally. No Chinese font download or system-font change is performed.
- On the test machine, both the styled V2EX topic and this theme render Chinese prose with Noto Serif SC. Since v1.2.4, font sizes come from the active LINUX DO theme and its text-size setting, including lists, detail headings, posts, replies, tags, and badges. The adaptation keeps its font families, weights, and line-height ratios. No separate character scaling is applied.
- Latin font URLs were read from the public Claude.ai login page on 2026-11-28. The login-only first-paint subsets are omitted. Proprietary font binaries are not included in the repository or generated files.
- Six existing KIY component styles are reused: header, buttons, topic list, dialogs, badges, and user cards. Whole-site layout rewrites, hidden controls, and the original JavaScript watcher are omitted.
- Requires a current browser with CSS nesting, `:has()`, and `light-dark()` support. Use current Chrome, Edge, Firefox, or Safari.

## Source and license

`vendor/kiy-components.css` contains the six component sources concatenated with source-path comments from upstream commit `811a879b78fc99cf556c4d03494ad55fb985e857`, with trailing whitespace removed. The GPL-3.0 license is included in `LICENSE`.

`claude.css` maps the reference palette and typography roles onto Discourse. `typography.css` holds the official Latin font URLs and the V2EX reference's fallback chains. `build.mjs` preserves the reference's non-typography tokens, replaces the upstream watcher-dependent dark selectors with selectors for Discourse's native stylesheet media attributes, then emits both installation formats. V2EX page-specific CSS is not included.

The original Poppins and Lora files in `vendor/fonts/` are retained as v1.0.0 reference assets under the SIL Open Font License, with their license notices alongside them. They are no longer loaded or embedded in the current build.

```powershell
node build.mjs
node --check linux-do-claude.user.js
node check.mjs
```

Node.js 18 or later is sufficient. No dependency installation is required. Commit both generated installation files after rebuilding.

The checks cover the pinned selector structure, unchanged palette tokens, official font URLs, Chinese fallback order, shared CSS payload, and absence of remote CSS imports. See [VALIDATION.md](VALIDATION.md) for browser checks and their limits, and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for attribution.
