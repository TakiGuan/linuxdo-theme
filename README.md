# LINUX DO Theme

**Claude Paper** is a warm-paper and terracotta theme for [LINUX DO](https://linux.do/), available for Stylus and Tampermonkey. It adapts components from [KIY7086/LINUX-DO-Theme](https://github.com/KIY7086/LINUX-DO-Theme) using the exact font stacks, font files, and palette of the [V2EX Claude v1.6.0 reference](https://cdn.jsdelivr.net/gh/yuyinws/v2ex-theme@v1.6.0/v2ex-claude.css).

Choose one installation format. Do not enable both editions or the original KIY theme at the same time.

## Stylus, recommended

1. Install [Stylus](https://github.com/openstyles/stylus).
2. [Install Claude Paper for Stylus](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.css).
3. Confirm installation. The included URL rule limits it to `https://linux.do/`.
4. Refresh LINUX DO. Use the forum's existing Light, Dark, or Auto control.

If the browser shows source text, open the Stylus dashboard, create a style, choose **Import from Mozilla format**, paste the complete file, and save. This manual fallback needs no local-file permissions.

## Tampermonkey alternative

Install [Tampermonkey](https://www.tampermonkey.net/), then [install Claude Paper for Tampermonkey](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js) and refresh LINUX DO. If the browser shows source text, create a new script and replace all template text with the complete file. Enable script execution if Tampermonkey prompts for browser permission.

Only `GM_addStyle` is used. There are no network requests, polling loops, account-storage reads, or DOM replacements in the script. Site access still uses the browser's existing proxy. Disable the style or script and refresh to restore the original appearance.

Both editions provide GitHub update URLs. Update checks and downloads follow the extension's own settings. If upgrading from the earlier local edition, disable any duplicate installation and keep only one copy enabled.

## Design and scope

- Warm paper `#faf9f5`, dark ink `#141413`, and terracotta actions.
- Light and dark palettes follow the site's actual `color-scheme`, including manual overrides of the operating-system preference.
- Existing forum navigation, topic structure, editor, and category colors remain available.
- The v1.6.0 reference's complete font stacks and palette tokens are copied verbatim at build time. Poppins 400/600 is used for the UI and topic list. Lora 400-700 is used for topic headings, posts, and replies. Code retains the reference's monospace stack. Chinese fallbacks use the reference's exact order, including PingFang SC before Microsoft YaHei in the UI and Songti SC before Noto Serif CJK SC in reading text.
- The exact three reference WOFF2 files are embedded, so no fonts or CSS are downloaded at runtime. Fonts and color values match the reference. The two forums have different HTML and components, so this is not a pixel-identical V2EX layout.
- Six existing KIY component styles are reused: header, buttons, topic list, dialogs, badges, and user cards. Whole-site layout rewrites, hidden controls, and the original JavaScript watcher are omitted.
- Requires a current browser with CSS nesting, `:has()`, and `light-dark()` support. Use current Chrome, Edge, Firefox, or Safari.

## Source and license

`vendor/kiy-components.css` contains the six component sources concatenated with source-path comments from upstream commit `811a879b78fc99cf556c4d03494ad55fb985e857`, with trailing whitespace removed. The GPL-3.0 license is included in `LICENSE`.

`claude.css` maps the reference tokens and typography roles onto Discourse. `build.mjs` reads the extracted font declarations and tokens in `vendor/v2ex-claude-v1.6.0.tokens.css`, replaces the upstream watcher-dependent dark selectors with selectors for Discourse's native stylesheet media attributes, then emits both installation formats. V2EX page-specific CSS is not included.

The three WOFF2 files in `vendor/fonts/` use the same Google Fonts URLs as the reference. Poppins and Lora are redistributed under the SIL Open Font License, included beside the font files and embedded in both installation formats.

```powershell
node build.mjs
node --check linux-do-claude.user.js
node check.mjs
```

Node.js 18 or later is sufficient. No dependency installation is required. Commit both generated installation files after rebuilding.

The checks cover the pinned selector structure, exact reference tokens, font hashes, shared CSS payload, and absence of remote CSS dependencies. See [VALIDATION.md](VALIDATION.md) for browser checks and their limits, and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for attribution.
