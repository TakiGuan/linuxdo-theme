# LD Claude Theme

**A little more paper. A little more room to read.**

Warm paper, dark ink, and terracotta accents bring a Claude-inspired reading experience to [LINUX DO](https://linux.do/). Includes light and dark modes, local Noto Serif for Chinese prose, and in the Tampermonkey edition, on-demand inline reply discussions and local-only title/flair overrides.

[简体中文](README.md) · **English**

[Install for Tampermonkey](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js) · [Install for Stylus](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.css) · [Report an issue](https://github.com/TakiGuan/linuxdo-theme/issues)

![LD Claude Theme preview showing light and dark reading surfaces with expanded inline replies](docs/assets/theme-preview.png)

<sub>Sample content rendered locally with the v1.3.1 theme and inline reply script, not a screenshot of the live forum. Click to view full size.</sub>

## Made for reading

- **Warm by day, quiet after dark.** Paper and ink palettes follow the forum's Light, Dark, or Auto setting.
- **Typography with character.** Chinese prose, topic detail headings, and inline replies prefer local Noto Serif. Latin text uses Anthropic Serif, with Anthropic Sans for controls and topic lists.
- **Keep the conversation close.** The Tampermonkey edition expands replies below a post, with nested discussions, load more, and links back to the original floor.
- **Local title and flair overrides.** The Tampermonkey edition adds an isolated section in your account preferences page to display titles such as `种子用户` or `premium` (with the site's native holographic effect) and custom flair icons locally, without submitting anything to the forum.
- **A familiar forum.** Navigation, chronological posts, the editor, and native text sizes stay available. Category colors and meaningful states remain distinct. Supports Default and Horizon theme layouts.

## Choose your edition

| | Tampermonkey | Stylus |
| --- | --- | --- |
| Light / dark theme and fonts | Included | Included |
| On-demand inline replies | Included | Not included |
| Local title and flair overrides | Included | Not included |
| Best for | Theme, inline replies, and local title/flair | Appearance only |
| Install | [Get the script](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js) | [Get the style](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.css) |

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Stylus](https://github.com/openstyles/stylus).
2. Open the matching install link above and confirm in the extension.
3. Refresh LINUX DO and select Light, Dark, or Auto in the forum's existing settings.

**Enable only one edition.** Disable the original KIY theme and duplicate installations to avoid overlapping styles.

<details>
<summary>Seeing source text, updating, or uninstalling?</summary>

- **Tampermonkey shows source text:** create a script, replace the entire template with the file, and save. Follow any extension prompt to enable script execution.
- **Stylus shows source text:** create a style in its dashboard, choose **Import from Mozilla format**, paste the complete file, and save.
- **Updates:** both editions include GitHub update URLs. Check for updates in the existing **LD Claude Theme** entry. Automatic checks follow your extension settings. Keep only one entry enabled when upgrading from an older version.
- **Uninstall:** disable or remove the style or script, then refresh the page.

</details>

## Read the discussion where it started

The Tampermonkey edition fetches replies only after you click a reply count. Original posts remain in chronological order, with the expanded panel providing a local reading view.

- Expand replies to replies, with shallower indentation on narrow screens.
- Floor numbers and **前往原楼** open the original post. **回复** uses that post's native reply button when rendered, or navigates to it first. Likes are counts only.
- Read ordinary text, images, quotes, code, tables, and details. Open the original post for polls, video, interactive embeds, and other rich widgets.
- Retry failed requests or choose **使用原生回复查看** to restore the native reply control.

Inline replies have local browser-fixture coverage. Earlier live validation stopped after proxy connection failures. Current site integration and signed-in behavior still need verification. See [the validation record](VALIDATION.md).

<details>
<summary>Loading and display behavior</summary>

- Load up to 20 replies per page, with an explicit load-more control. Topic navigation clears the in-memory cache and cancels pending requests.
- Reopening uses recent results and refreshes the first page after one minute. Open panels are snapshots, not live feeds.
- Only replies with an explicit parent are shown as direct children. Other results are labelled as references or related posts.
- Panels retain HTTPS links and images while filtering scripts, forms, and unsafe links. Open other URL schemes from the original post.
- The enhancement requires the native reply-count control. Missing controls leave the post untouched, and already-open native reply panels are preserved.

</details>

## Fonts and compatibility

| Area | Font selection |
| --- | --- |
| Navigation, controls, topic list | Anthropic Sans, then system UI, PingFang SC, or Microsoft YaHei for Chinese |
| Prose, detail headings, inline replies | Anthropic Serif, with `Noto Serif CJK SC → Noto Serif SC → SimSun` for Chinese |
| Code | System monospace fonts |

Chinese fonts must already be installed locally. The theme does not download or install them. **Noto Serif SC** is recommended. Text sizes follow your forum theme and personal settings without extra character scaling.

Use a current Chrome, Edge, Firefox, or Safari. The stylesheet requires modern CSS features. Recorded browser checks primarily use Chromium, with mobile checks based on narrow viewport emulation. Rendering varies by operating system and forum theme.

## Permissions and resources

The theme applies only to `https://linux.do/`. The script's only declared extension grant is `GM_addStyle`. Expanding replies reads the forum through your existing session without automatic posting. Local title and flair overrides are stored only in browser `localStorage`, never submitted to the forum, and custom flair image URLs require `https://`.

Latin fonts load from Anthropic's `assets-proxy.anthropic.com`. Local fallbacks keep text visible if those requests fail. No proprietary font binaries or remote CSS are bundled or imported.

## Development and checks

Building and static checks require Node.js 18 or later, with no dependency installation:

```powershell
node build.mjs
node --check linux-do-claude.user.js
node check.mjs
node test-identity.mjs
```

Rebuild after source changes and commit both `linux-do-claude.user.css` and `linux-do-claude.user.js`. Checks cover shared CSS, palette values, font order, and resource URLs.

| File | Purpose |
| --- | --- |
| `claude.css` / `typography.css` | Theme styles and fonts |
| `inline-replies.mjs` / `inline-replies.css` | Inline reply behavior and styles |
| `local-identity.mjs` / `local-identity.css` | Local-only title and flair controls and overrides |
| `build.mjs` | Both installation formats |
| `check.mjs` / `test-identity.mjs` / `test-replies.mjs` | Static checks, local identity tests, and browser fixtures |

<details>
<summary>Run the inline reply browser tests</summary>

Use an installed Playwright with its clock API and Google Chrome. Playwright is a test tool only and is not bundled into the userscript.

```powershell
# Optional when Playwright is installed outside this checkout.
$env:PLAYWRIGHT_MODULE = 'C:/path/to/node_modules/playwright'
# Optional local screenshots, ignored by Git.
$env:REPLIES_SCREENSHOTS = '1'
node test-replies.mjs
```

Tests intercept requests and use synthetic posts. They do not contact the live forum or use a signed-in account. See [VALIDATION.md](VALIDATION.md) for evidence and limits.

</details>

## Credits and license

Adapted from six component styles in [KIY7086/LINUX-DO-Theme](https://github.com/KIY7086/LINUX-DO-Theme), with the palette of [yuyinws/v2ex-theme](https://github.com/yuyinws/v2ex-theme) v1.6.0 and Latin fonts served by Claude.ai. The forums have different structures, so this is not a pixel-identical V2EX layout.

Licensed under [GPL-3.0](LICENSE). See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for pinned sources, font licenses, and attribution. This is an unofficial community theme, not affiliated with LINUX DO, V2EX, or Anthropic.

## Special thanks

Thanks to the [linux.do forum](https://linux.do/) for providing an open, active community for technical discussion, and to its members for sharing ideas and feedback.
