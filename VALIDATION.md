# Validation

Theme checks before v1.3.0 used the public, signed-out LINUX DO site through the existing local proxy on 2026-11-28. The inline-reply feature has separate local-fixture evidence below. No account settings, posts, or replies were changed. Browser controls were exercised only in temporary test contexts.

## v1.3.1 Chinese reading font priority

- Topic detail headings, post bodies, and inline reply bodies share the reading stack, which now prefers Noto Serif CJK SC, then Noto Serif SC, then SimSun for Chinese glyphs. Songti SC has been removed from that stack.
- Rebuilt both installation formats. Build, generated-script syntax, shared CSS/palette/font checks, and whitespace checks pass.
- Browser rendering and extension-driven updates were not rechecked for this version. Actual glyph selection depends on locally installed fonts.

## v1.3.0 on-demand inline replies

- Added a userscript-only discussion panel below each eligible post's toolbar. Original posts stay in chronological order. The Stylus edition remains theme-only, with matching shared CSS.
- Used the standard Discourse replies endpoint and its 20-item `after` cursor. The current upstream post component and controller were inspected. Only explicit `reply_to_post_number` matches are treated as direct children. Quoted or related results keep an explicit relationship label.
- `node test-replies.mjs` runs the generated installation script in Chrome against intercepted HTTPS routes and synthetic Discourse-style DOM. It covers lazy loading, keyboard activation, fold/reopen behavior, cache expiry, native count updates, nested expansion, ancestor-cycle suppression, cursor pagination, deduplication, and retry after a nonadvancing page.
- The same tests cover malformed/cross-topic payloads, script/event/unsafe-link stripping, HTTP 401/403/404/429, rate-limit cooldown, request timeout, empty results, the native-view fallback, and native reply-button dispatch. No actual editor or post submission is exercised.
- Lifecycle tests cover title-free topic URLs, SPA navigation with stale DOM, article reuse, and simulated back/forward-cache page events. These use browser events and a synthetic DOM, not Discourse's live Ember runtime or an actual browser-history cache restoration.
- Captured the expanded panel at 1280px light/dark, 390px light, and 320px dark. Layout assertions also exercise deeper nesting, a long username, an unbroken word, code, and a wide table at 320px, 390px, and 1280px. No tested viewport has page-level horizontal overflow. Screenshots are local ignored artifacts in `.playwright-mcp/`.
- Build, generated-script syntax, shared CSS/palette/font checks, and whitespace checks pass. Playwright and Chrome are test tools only, with no added userscript dependency or grant.
- A live Chrome attempt through HTTP proxy `127.0.0.1:10808` failed with `net::ERR_EMPTY_RESPONSE` for `/t/topic/3208166`, after an earlier connection-reset attempt. No live nested-reply success is claimed. Current LINUX DO selectors, authenticated endpoint responses, Default/Horizon integration, native composer behavior, and installation through Tampermonkey still need live verification.

The panel is a read-only copy of the post body, with links into native actions. It does not recreate interactive plugins, polls, media players, lightboxes, or every cooked-content extension. Those remain available at the original post. Open panels are snapshots, refreshed on reopening after a minute. A missing native reply-count control leaves the post untouched.

## v1.2.5 author names and reference color audit

- The reported topic `/t/topic/3263332/4` is unavailable in the signed-out test context. Equivalent author components were inspected on public topic `/t/topic/3208166` and compared with the styled V2EX topic `/t/1260527` and pinned v1.6.0 CSS.
- The prior author rule only matched `.username`. Discourse also renders author identities as `.full-name`, including users with only one visible name. Those links retained native gray or an important blue staff override. Both author-name variants now use ink, while ordinary user titles and dates remain muted. Staff and badge icons retain their semantic styling.
- Removed the terracotta list-title hover override. The reference keeps unread titles in ink and visited titles muted. Inline code now inherits its surrounding text color, matching a temporary code sample rendered within the reference page's reply content, while code syntax highlighting remains untouched.
- Increased neutral tag-rule specificity so later site CSS cannot replace the reference fill with the darker line token. Added the reference's hover fill and ink text. Topic-summary numeric metadata now uses muted text instead of a generic link color.
- Live Horizon and Default topic checks confirmed the author-name, inline-code, tag, and statistic colors in both light and dark modes with the injected stylesheet before site CSS. Horizon's title hover retains ink for unread rows and muted text for the native `visited` class. Default tag hover resolves to ink over the reference hover fill.
- Every loaded Horizon topic element kept its native computed font size with the stylesheet enabled and disabled in both schemes. Build, syntax, shared-payload/palette/font checks, whitespace checks, and the targeted Impeccable source scan passed. The reported private topic, account read-state synchronization, and extension-driven updates remain untested.

### Element-by-element comparison

Colors below describe the light palette. The existing token pairs supply the dark equivalents. This is a comparison of corresponding roles, not a claim of identical forum layouts or exhaustive account-screen coverage.

| Element | V2EX reference | LINUX DO result |
| --- | --- | --- |
| Page and content surfaces | Canvas `#faf9f5`, sheet `#fffefa` | Same tokens |
| Unread list title | Ink `#141413` | Same, including hover |
| Read list title | Muted `#625e55` | Same, native Discourse read state |
| Detail heading and prose | Ink | Same, native LINUX DO sizes |
| Reply author identity | Ink | Fixed both ID and display-name variants, including staff text |
| Opening-post author | Muted header metadata | Ink, following the requested consistent author identity treatment |
| Dates and ordinary auxiliary labels | Muted | Same role mapping |
| Topic-summary counts | Muted metadata | Fixed generic link-colored numbers |
| Prose links and mentions | Clay `#973f28` | Same |
| Inline code | Inherits surrounding text | Fixed former clay override |
| Neutral tag | Muted on fill `#f3f0e8` | Fixed darker native background |
| Neutral tag hover | Ink on hover fill `#eeeadf` | Same |
| Reply separators | Line `#e8e6dc` | Same |
| Quoted prose | Muted | Same text, lighter quote rail retained from the earlier divider request |
| Selected navigation and primary actions | Clay and clay tint | Same role mapping, native navigation structure |
| Forum-specific status | No direct equivalent | Category colors, staff/badge icons, decorated titles, topic-owner labels, reactions, and heat indicators retained |
| Post toolbar | Native V2EX action text includes `#333333` | Discourse controls retain mapped muted/control tones and native state behavior |
| Sticky-header tags | No direct equivalent | Compact text-only tags retained from the reused header component |
| Typography | Poppins/Lora, reference sizes | Official Anthropic Latin faces, matching Chinese fallback chains, native LINUX DO sizes by request |

Decorated user titles can use a gradient background with transparent text fill even when their computed `color` is muted. This was confirmed in both schemes and is an intentional retained site decoration, not proof that all visible title text is gray.

## v1.2.4 native font sizes and shorter name

- Removed fixed list-title, detail-heading, post, reply, and editor-preview sizes. Font shorthands were split into family, weight, and line-height declarations so they no longer override the site's font size.
- The build omits font-size declarations from the reused tag and badge components while preserving the pinned vendor source. The theme retains its existing fonts, weights, line-height ratios, and palette.
- Both editions now display `LD Claude Theme`. Filenames, namespace, and update URLs remain unchanged.
- Compared every loaded body element's computed font size with the injected stylesheet enabled and disabled. Horizon list/topic pages matched at 1440px and 390px, and Default list/topic pages matched at 1440px, including loaded replies. No tested page had horizontal overflow.
- Horizon's desktop list and post text return to approximately 18.38px, and its detail heading returns to approximately 28.02px. Its narrow detail heading uses approximately 24.25px. Default post and reply text use 16px. These are observed native values, not replacement constants in the theme.
- Build, JavaScript syntax, shared-payload/palette/font checks, whitespace checks, and the typography source scan passed. Generated CSS contains no font-size declarations or font shorthands. Signed-in editor and badge screens, account text-size preferences, and extension-driven updates were not exercised.

## v1.2.3 V2EX title hierarchy

- The pinned V2EX CSS uses `--vc-ink` for `.item_title a:any-link` and `--vc-muted` for `.item_title a:visited`. The earlier blanket warm-gray list styling erased that distinction.
- Removed the direct list-title color overrides and mapped Discourse's `--title-color` and `--title-color--read` to the corresponding reference tokens. Native row/link `visited` classes and signed-out browser `:visited` rules remain responsible for the read state. No click tracking or history storage was added.
- Following the clarified screenshots, detail headings, sticky header titles, and the welcome heading use the reference's ink color. This supersedes v1.2.2's muted heading choice. Announcement emphasis remains warm gray.
- Live Default and Horizon checks confirmed unread titles at `#141413` / `#faf9f5` and read titles at `#625e55` / `#b0aea5` in light/dark mode. Read-row and read-link classes were applied temporarily to the actual list DOM and then restored. This verifies the native CSS branches, not account read-state synchronization or browser-history persistence.
- Horizon detail and sticky-header titles use the ink color in both schemes, while announcements retain muted text. The welcome heading's live DOM also resolves to ink in both schemes, but its container is hidden for signed-out users, so the signed-in welcome layout was not exercised.
- Build, JavaScript syntax, shared-payload/palette/font checks, whitespace checks, and the targeted Impeccable source scan passed. Extension-driven updates were not exercised.

## v1.2.2 muted detail heading and banner emphasis

- Topic detail headings now use warm gray, including the nested title link that Discourse otherwise colors with `--primary`. This intentionally softens the reference's ink-colored heading at the user's request.
- Removed the explicit ink override on banner `strong` elements. They inherit the banner's warm gray and retain bold weight for emphasis.
- The sticky header's repeated topic title also uses warm gray through Discourse's `--title-color--header` variable.
- Live checks on Horizon and Default confirmed `#625e55` in light mode and `#b0aea5` in dark mode for the detail heading, its nested link, banner emphasis, and sticky topic title. The generated CSS was inserted before site stylesheets. The detail heading remains 24px/600 and banner emphasis remains 700.
- Banner text contrast against the neutral fill is 5.67:1 in light mode and 6.80:1 in dark mode. Detail-heading contrast against the paper surface remains 6.40:1 and 7.58:1 respectively.
- Build, JavaScript syntax, shared-payload/palette/font checks, whitespace checks, and the targeted Impeccable source scan passed. Extension-driven updates and signed-in screens were not exercised.

## v1.2.1 V2EX reading typography and divider cleanup

- Compared the styled public V2EX topic `/t/1260527` with LINUX DO `/t/topic/3208166`. The reference detail heading, ordinary post content, and replies all use `--vc-ink`, not the muted list-title color. Both pages rendered light-mode text as `#141413`. The reference reply separators and LINUX DO reply separators use `#e8e6dc`.
- Removed the welcome-banner wrapper's bottom border. Topic-card and reply separators retain the reference's pale line color, while input/control borders retain their stronger color.
- Fixed the detail-heading specificity so later site CSS cannot increase the reference's 24px desktop maximum to approximately 28px. Quoted text now uses `--vc-muted`, matching the reference blockquote rule.
- Both installation formats now display the requested name, `Linux DO CLAUDE Theme`, while preserving the existing update URLs and namespace.
- Default detail-page measurements confirmed 24px desktop and 18px narrow headings, 16px post content, 15px replies, and matching light/dark ink and muted colors. A 390px topic view had no page-level horizontal overflow.
- Horizon also confirmed the 24px detail heading, muted quotes, pale card borders, and a computed welcome-divider width of 0px. The welcome banner remains hidden for signed-out users, so this checks its live CSS rather than the signed-in composition.
- Rendered-font inspection of the styled V2EX page identified Noto Serif SC for Chinese prose and Noto Serif SC SemiBold for its heading. The earlier Claude.ai fallback chain omitted the `Noto Serif SC` family name. Version 1.2.1 now uses the exact fallback chains from the pinned V2EX CSS after replacing only Poppins/Lora with the official Anthropic faces.
- Rechecking Horizon confirmed the same Noto Serif SC regular, semibold, and intentional bold glyphs as the reference, alongside Anthropic Serif for Latin prose. Both pages use 24px/1.28/600 for desktop reading headings, 16px/1.85/400 for main content, and 15px/1.7/400 for ordinary replies. UI text uses the separate V2EX UI fallback chain. This supersedes the all-sans-serif Chinese choice in v1.2.0.

## v1.2.0 softer hierarchy and Chinese typography

- The 13 palette pairs still match the pinned reference. Topic cards now use `--vc-line` instead of Horizon's control-strength borders. Their contrast against the paper surface falls from 3.53:1 to 1.24:1 in light mode and from 3.93:1 to 1.36:1 in dark mode. Input and selector borders keep the stronger control color.
- Topic-list titles, author/time metadata, inactive navigation, sidebar links, and the welcome heading use warm gray. Title contrast is 6.40:1 in light mode and 7.58:1 in dark mode. Hovered titles and active navigation retain terracotta.
- Informational notices and the site banner use the neutral fill. Announcement text, links, bold emphasis, dismiss controls, category colors, and warning/error classes remain available. Card hover shadows are removed.
- Both font stacks now prefer local Noto Sans CJK SC, Source Han Sans SC, or Noto Sans SC, followed by Microsoft YaHei and PingFang SC. Songti/SimSun/serif Chinese fallbacks are omitted. This intentionally differs from the official Claude.ai fallback sequence.
- Chromium's rendered-font inspection confirmed Noto Sans CJK SC for Chinese in both Horizon topic-list titles and post content, Anthropic Sans for Latin list text, and Anthropic Serif for Latin prose. Titles and main posts remain 16px, replies remain 15px, and code retains its monospace stack. No per-character scaling is applied.
- Verified Horizon light/dark, manual mode against the opposite system preference, sidebar expansion/collapse, full reload, topic navigation and browser back. CSS was placed before the site's stylesheets to check cascade order. Desktop 1440px and 390px/320px list/topic views had no page-level horizontal overflow.
- Default light/dark and a 390px list were checked as regression controls. Impeccable's targeted source detector returned no findings. This source scan supplements the rendered color/font checks and does not constitute a complete accessibility audit.
- Build, JavaScript syntax, shared payload, pinned palette, and revised font-stack checks passed. Chinese appearance on other machines still depends on installed fonts. Extension-driven updates and signed-in screens were not exercised.

## v1.1.1 Horizon compatibility

- Reproduced the reported mismatch by selecting Horizon (theme ID `-2`) with v1.1.0. Its served palette CSS declares literal accent-derived colors with `!important`, overriding ordinary custom-property mappings.
- The fix maps those palette variables with matching importance and higher specificity. It also keeps the header on the paper surface. No theme detection, DOM mutation, or polling was added.
- With the generated CSS before the site's stylesheets, Horizon light mode produced canvas `#faf9f5`, header/content `#fffefa`, header icons `#625e55`, welcome heading and active/hover navigation `#973f28`, and selected theme-menu background `#f7e7dd`.
- Horizon dark mode produced canvas `#141413`, header/content `#1e1d1a`, header icons `#b0aea5`, welcome heading and active navigation `#f0a88e`, and selected surface `#3a2820`.
- Tested Auto light/dark and manual Light/Dark against the opposite system preference, expanded/collapsed sidebar, and a full reload. Desktop 1440px and narrow 390px/320px views had no page-level horizontal overflow. Narrow Horizon views retain the native single content-surface background and navigation dropdown.
- Default light/dark colors and the Anthropic font stack were checked as a regression control. Build, syntax, shared-payload/font/palette checks, and `git diff --check` passed.
- The signed-out site hides the welcome banner. Its real DOM element and computed title color were checked, but its signed-in layout and search interaction were not exercised. MOYU and account-only screens remain untested.

## v1.1.0 typography update

- Replaced Poppins/Lora with the four normal/italic Anthropic Sans and Anthropic Serif faces served by the public Claude.ai page. No proprietary font binaries are bundled.
- On the test machine, Chromium's rendered-font inspection reported Anthropic Serif Variable Text for Latin prose and PingFang SC for Chinese on both the official page and the themed public LINUX DO topic.
- All four official font faces loaded successfully from the LINUX DO origin. This verifies current CORS access through the existing proxy.
- Desktop light and 390px dark topic rendering were inspected. At 320px the topic still had no page-level horizontal overflow, and inline code retained the monospace stack.
- With requests to the official font host deliberately blocked, font faces reported errors while all 944 characters of the test post remained visible through local fallbacks.
- The 13 reference light/dark palette pairs remain unchanged. The two UI/reading font stacks intentionally differ from v1.0.0. Code fonts are unchanged.
- `node build.mjs`, `node --check linux-do-claude.user.js`, and `node check.mjs` pass. The two installation formats have identical CSS payloads.
- Font URLs may change or become inaccessible. Fallback behavior is part of the theme, and the official font files contain no Chinese glyphs. The observed official CJK sequence is retained without adding SimSun.

## v1.0.0 baseline checks

- `node build.mjs` and `node --check linux-do-claude.user.js`.
- The Stylus and Tampermonkey editions contain identical CSS payloads.
- All 20 `--vc-*` declarations from the pinned v1.6.0 reference remain unchanged. This includes all 13 light/dark palette pairs, the three font stacks, and spacing/logo tokens.
- The same three font files used by the reference are embedded. All three loaded successfully on the live topic page.
- Manual Light with a dark system preference and manual Dark with a light system preference. The latter produced canvas `rgb(20, 20, 19)` and terracotta `rgb(240, 168, 142)`.
- Auto mode follows light and dark system preferences. No polling or JavaScript theme watcher is used.
- Topic list to topic navigation, browser back, and refresh preserve the style.
- The userscript CSS was also injected before the site's own stylesheets to simulate `document-start`. Font family, 16px list titles, palette, and heatmap colors still applied correctly.
- Desktop 1440px, narrow viewport 390px, and 320px topic-list and topic views had no page-level horizontal overflow.
- Primary, muted, link, and primary-button text contrast pairs exceed 4.5:1. The lowest checked pair was dark button text at 5.90:1.
- Upstream native SVG controls remain visible without importing the optional icon-mask asset pack.

## Boundaries

- Tested the actual CSS and userscript payload using a `GM_addStyle` shim in Chromium, not installation through the Stylus or Tampermonkey extension UI.
- Signed-in composer, private messages, notifications, moderation, and other account-only screens were not exercised.
- Mobile checks used Chromium viewport emulation, not physical mobile devices.
- Category colors, site logos, avatars, images, and semantic warning/error colors retain their original meaning. Palette definitions match the reference, while typography and component mappings include the intentional changes recorded above. Discourse and V2EX layouts differ.
- Chinese glyph rendering still depends on locally installed fonts. The fallback order cannot guarantee identical pixels across operating systems.
- The published edition includes GitHub update URLs. Extension-driven installation and update checks have not been exercised.

## Reference hashes

SHA-256:

```text
v2ex-claude-v1.6.0.reference.css  53e7aee417ed8578eb2e9f512f77417d5cf24653df67bbc28861ac5b3e3329b5
poppins-400.woff2                3dc5d0c52428fe1696264907a1054ebbaac07f8cbe45832c105f819c2ae397c0
poppins-600.woff2                872e862918591a9e824dc03ed92f05729435ffbb8ebbb10eff7eda26592b1798
lora-variable.woff2              6b102ab35aa1f2b315788bb4853434ed1e52137603bf7a3da71a682276748d45
```

The full reference stylesheet hash above identifies the source used for comparison. This repository ships only its font declarations and design tokens. Screenshots remain local review artifacts and are not part of the distributable.
