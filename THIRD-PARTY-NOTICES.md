# Third-party notices

## KIY7086 / LINUX-DO-Theme

- Source: https://github.com/KIY7086/LINUX-DO-Theme
- Commit: `811a879b78fc99cf556c4d03494ad55fb985e857`
- License: GNU General Public License v3.0, included in `LICENSE`.
- Reused files: `src/header.css`, `src/button.css`, `src/topic-list.css`, `src/dialog.css`, `src/badge.css`, and `src/user-card.css`.

The source files are concatenated without behavioral changes in `vendor/kiy-components.css`, with trailing whitespace removed. The build adapts dark-mode selectors and omits component font-size declarations to preserve native site sizes. `claude.css` supplies the local typography and palette mappings. Modified on 2026-11-28. The resulting adaptation is distributed under GPL-3.0.

## V2EX Claude visual reference

- Author and repository: https://github.com/yuyinws/v2ex-theme
- Pinned source: https://cdn.jsdelivr.net/gh/yuyinws/v2ex-theme@v1.6.0/v2ex-claude.css
- SHA-256 of the full source: `53e7aee417ed8578eb2e9f512f77417d5cf24653df67bbc28861ac5b3e3329b5`

`vendor/v2ex-claude-v1.6.0.tokens.css` records only the reference's font declarations and design-token values. The complete V2EX stylesheet and its page-specific styling are not redistributed. This attribution does not assert a license for the upstream repository.

## Poppins and Lora

The original WOFF2 font files are distributed under the SIL Open Font License 1.1. Copyright and license notices are included in `vendor/fonts/Poppins-OFL.txt` and `vendor/fonts/Lora-OFL.txt`. These files remain as reference assets for v1.0.0 and are not embedded in the current build.

Original font URLs:

- https://fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJfecnFHGPc.woff2
- https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFd2JQEk.woff2
- https://fonts.gstatic.com/s/lora/v37/0QIvMX1D_JOuMwr7I_FMl_E.woff2

## Claude.ai typography

`typography.css` references the Anthropic Sans and Anthropic Serif webfont URLs observed on https://claude.ai/login on 2026-11-28. Both normal and italic faces remain hosted on `assets-proxy.anthropic.com`. The local fallback chains derive from the pinned V2EX reference, with Noto Serif preferred for Chinese reading since v1.3.1. Those local fonts are not bundled or downloaded by the theme. No proprietary font binaries are redistributed or covered by this project's GPL license. Their availability and any applicable usage terms are controlled by the provider.

This is an unofficial community theme, not affiliated with LINUX DO, V2EX, or Anthropic. Product names and trademarks belong to their respective owners.
