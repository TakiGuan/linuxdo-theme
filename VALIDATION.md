# Validation

Checked on 2026-11-28 using the public, signed-out LINUX DO site through the existing local proxy. No account settings, posts, or replies were changed. Browser theme controls were exercised only in a temporary test context.

## Passed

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
- Category colors, site logos, avatars, images, and semantic warning/error colors retain their original meaning. Font and palette definitions match the reference, but Discourse and V2EX layouts differ.
- Chinese glyph rendering still depends on locally installed fonts, exactly as in the reference. Preserving the same fallback order cannot guarantee identical pixels across operating systems.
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
