// ==UserScript==
// @name         LD Claude Theme
// @namespace    local.linux-do-claude-paper
// @version      1.4.0
// @description  Warm paper theme with on-demand inline replies and local title/flair overrides for LINUX DO.
// @author       Local adaptation, component styles by KIY7086
// @license      GPL-3.0
// @homepageURL  https://github.com/TakiGuan/linuxdo-theme
// @supportURL   https://github.com/TakiGuan/linuxdo-theme/issues
// @updateURL    https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js
// @downloadURL  https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js
// @match        https://linux.do/*
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// ==/UserScript==

GM_addStyle("/* Adapted from KIY7086/LINUX-DO-Theme, commit 811a879b78fc99cf556c4d03494ad55fb985e857. GPL-3.0. */\n/* Palette reference: https://cdn.jsdelivr.net/gh/yuyinws/v2ex-theme@v1.6.0/v2ex-claude.css */\n/* Upstream: src/header.css */\n.discourse-no-touch .drop-down-mode .d-header-icons {\n  & .btn-flat {\n    border: none;\n    border-radius: 6px !important;\n    transition:\n      box-shadow 0.3s ease,\n      background 0.4s ease;\n  }\n\n  & .active .icon,\n  & .header-color-scheme-toggle .-expanded {\n    border: none;\n    box-shadow: var(--pebble-shadow);\n    background-color: var(--surface-bg);\n  }\n\n  & .icon:hover,\n  & .icon:focus {\n    border: none;\n  }\n}\n\n.d-header-wrap {\n  padding: 10px;\n  padding-top: 12px;\n}\n\n.d-header {\n  background-color: var(--header-bg);\n  border-radius: 10px;\n  backdrop-filter: blur(14px);\n  border: 1px solid var(--d-sidebar-border-color);\n  box-shadow: var(--panel-shadow);\n\n  & .title {\n    padding: 6px;\n    border-radius: 6px;\n    transition: background-color 0.2s ease;\n    justify-content: center;\n\n    &:hover {\n      background-color: rgba(0, 0, 0, 0.06);\n    }\n\n    & #site-logo {\n      height: calc(var(--d-logo-height) - 4px);\n    }\n  }\n\n  #current-user img.avatar {\n    border: none !important;\n    transform: scale(1.1);\n  }\n\n  & .btn,\n  .btn-flat,\n  .btn-icon {\n    border-radius: 6px;\n  }\n\n  & .header-sidebar-toggle button {\n    margin-right: 7px;\n  }\n\n  & .topic-header-extra .discourse-tags {\n    display: inline-flex;\n    gap: 6px;\n\n    & .discourse-tag.box {\n      padding: 0;\n      margin-right: 0;\n      background: none;\n    }\n  }\n}\n\n.d-header-icons {\n  .ai-bot-button {\n    align-items: center;\n\n    .d-icon.d-icon-robot {\n      margin-top: -6px;\n      width: 38px;\n      height: 38px;\n      color: transparent;\n      mask-image: var(--chat-bot);\n      mask-repeat: no-repeat;\n      mask-size: contain;\n      background-color: var(--header_primary-low-mid);\n    }\n\n    &:hover .d-icon.d-icon-robot {\n      color: transparent;\n      background-color: var(--primary-medium);\n    }\n  }\n}\n\n:root:has(link.dark-scheme[media=\"all\"]) {\n  .d-header {\n    background-color: var(--header-bg-dark);\n    backdrop-filter: blur(10px);\n    box-shadow: var(--panel-shadow-dark);\n\n    & .title:hover {\n      background-color: #ffffff1a;\n    }\n  }\n\n  &.discourse-no-touch .drop-down-mode .d-header-icons {\n    & .active .icon,\n    & .header-color-scheme-toggle .-expanded {\n      background-color: var(--surface-bg-dark);\n      box-shadow: var(--pebble-shadow-dark);\n      border: none;\n      width: calc(2.2857em + 2px);\n      height: calc(2.2857em + 1px);\n    }\n  }\n}\n\n/* Upstream: src/button.css */\n.btn {\n  border-radius: 6px;\n\n  transition:\n    background-color ease-in-out 0.24s,\n    background-image ease-in-out 0.24s,\n    color ease-in-out 0.24s;\n\n  & .d-icon {\n    transition:\n      background-color ease 0.24s,\n      color ease 0.24s;\n  }\n\n  &.btn-default,\n  &.btn-icon-text.show-summary,\n  &.category-expert-endorse-btn,\n  &.btn-icon-text:has(.d-icon-user-plus) {\n    color: var(--primary-very-high);\n    background-color: var(--surface-bg);\n    border: 1px solid var(--d-sidebar-border-color);\n\n    & svg.d-icon,\n    & span {\n      color: var(--primary-very-high);\n    }\n\n    &:hover {\n      background-color: var(--primary-low);\n\n      & svg.d-icon,\n      & span {\n        color: var(--primary-very-high);\n      }\n    }\n  }\n}\n\n.dropdown-menu {\n  & .btn-default,\n  & .btn-icon-text {\n    border: none;\n\n    &:hover {\n      border: none !important;\n    }\n  }\n}\n\n:root:has(link.dark-scheme[media=\"all\"]) {\n  .btn {\n    &.btn-default,\n    &.btn-icon-text.show-summary,\n    &.category-expert-endorse-btn,\n    &.btn-icon-text:has(.d-icon-user-plus) {\n      background-color: var(--surface-bg-dark);\n\n      &:hover {\n        background-color: var(--primary-low);\n      }\n    }\n  }\n}\n\n/* Upstream: src/topic-list.css */\n.topic-list {\n  & .topic-list-header {\n    & tr {\n      border-bottom: none;\n      padding: 6px 8px;\n\n      & th {\n        padding-bottom: 0;\n\n        &:hover {\n          background: none;\n        }\n      }\n    }\n  }\n\n  & .topic-list-body {\n    border-top: none;\n\n    & .topic-list-data {\n      padding: 10px 12px;\n    }\n\n    & .topic-list-item-separator .topic-list-data {\n      padding: 0;\n    }\n\n    & .topic-list-item:first-child {\n      .topic-list-data.main-link{\n        border-radius: 8px 0 0 0;\n      }\n\n      .topic-list-data.age{\n        border-radius: 0 8px 0 0;\n      }\n    }\n\n    & .topic-list-item:last-child {\n      border-bottom: none;\n\n      .topic-list-data.main-link{\n        border-radius: 0 0 0 8px;\n      }\n\n      .topic-list-data.age{\n        border-radius: 0 0 8px 0;\n      }\n    }\n  }\n\n  & tr td:first-of-type,\n  & .topic-list-item td:first-of-type {\n    transition: box-shadow 0.4s ease;\n  }\n\n  & .link-bottom-line .discourse-tag.box {\n  }\n\n  & .d-icon.d-icon-far-square {\n    color: transparent;\n    width: 0.8em;\n    height: 0.8em;\n    mask-image: var(--question-not-solved);\n    mask-repeat: no-repeat;\n    mask-size: contain;\n    background-color: var(--primary-high);\n  }\n}\n\n#list-area .show-more {\n  position: static;\n}\n\n.sticky-header .topic-list-header {\n  background: none;\n\n  & .topic-list-data.bulk-select {\n    padding-left: 0.67em;\n  }\n\n  & .topic-list-data.default {\n    padding: 0;\n  }\n}\n\n:root:has(link.dark-scheme[media=\"all\"]) {\n  .topic-list .topic-list-body .topic-list-item {\n    background-color: var(--surface-bg-dark);\n  }\n}\n/* Upstream: src/dialog.css */\n.dialog-content {\n  border-radius: 10px;\n\n  & .dialog-footer {\n    border-top: none;\n    gap: 8px;\n    justify-content: end;\n    background-color: var(--background);\n    padding: 8px;\n    margin: 12px 10px;\n    border-radius: 8px;\n    box-shadow: inset 0 1px 2px #8d8d8d13;\n\n    & > * {\n      margin: 0;\n    }\n\n    & .btn {\n      border-radius: 6px;\n    }\n  }\n}\n\n/* Upstream: src/badge.css */\n.container.show-badge,\n.container.badges {\n  padding: 14px 10px;\n}\n\n.badge-group-list,\n.show-badge-details {\n  & .badge-card {\n    border-radius: 8px;\n    border: 1px solid var(--d-sidebar-border-color);\n    background-color: var(--surface-bg);\n\n    & .btn.no-text {\n      border: none;\n    }\n\n    & .check-display.status-checked {\n      border-radius: 6px;\n      top: 4px;\n      right: 4px;\n    }\n  }\n}\n\n.show-badge-details {\n  & .badge-set-title {\n    padding: 1em 1.1em;\n    border-radius: 8px;\n\n    & .select-kit .select-kit-header:not(.btn) {\n      border-radius: 8px;\n      outline: 1px solid var(--d-sidebar-border-color);\n      border: none;\n      outline-offset: -1px;\n      transition: outline-color 0.3s ease;\n\n      &:focus {\n        outline: 2px solid var(--tertiary);\n        outline-offset: -2px;\n      }\n    }\n  }\n\n  & .grant-info-item {\n    padding: 1em 1.1em;\n    margin: 0;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n\n    & .btn {\n      padding: 0.4em 0.55em;\n      transform: scale(0.9);\n    }\n  }\n}\n\n:root:has(link.dark-scheme[media=\"all\"]) {\n  .badge-group-list .badge-card,\n  .show-badge-details .badge-card {\n    background-color: var(--surface-bg-dark);\n  }\n}\n\n/* Upstream: src/user-card.css */\n.fk-d-menu .fk-d-menu__inner-content:has( .user-card) {\n  border-radius: 10px;\n  border: none;\n\n  & .user-card {\n    border-radius: 10px !important;\n\n    & .btn {\n      border-radius: 6px;\n    }\n\n    & .card-content {\n      border-radius: 10px;\n\n      & .badge-section {\n        & .user-card-badge-link .user-badge {\n          border-radius: 6px;\n        }\n\n        & .more-user-badges a.ember-view {\n          border-radius: 6px;\n          background-color: var(--surface-bg);\n        }\n      }\n    }\n  }\n}\n\n@media (prefers-color-scheme: dark) {\n:root:has(link.dark-scheme[media=\"(prefers-color-scheme: dark)\"]) {\n  .d-header {\n    background-color: var(--header-bg-dark);\n    backdrop-filter: blur(10px);\n    box-shadow: var(--panel-shadow-dark);\n\n    & .title:hover {\n      background-color: #ffffff1a;\n    }\n  }\n\n  &.discourse-no-touch .drop-down-mode .d-header-icons {\n    & .active .icon,\n    & .header-color-scheme-toggle .-expanded {\n      background-color: var(--surface-bg-dark);\n      box-shadow: var(--pebble-shadow-dark);\n      border: none;\n      width: calc(2.2857em + 2px);\n      height: calc(2.2857em + 1px);\n    }\n  }\n}\n:root:has(link.dark-scheme[media=\"(prefers-color-scheme: dark)\"]) {\n  .btn {\n    &.btn-default,\n    &.btn-icon-text.show-summary,\n    &.category-expert-endorse-btn,\n    &.btn-icon-text:has(.d-icon-user-plus) {\n      background-color: var(--surface-bg-dark);\n\n      &:hover {\n        background-color: var(--primary-low);\n      }\n    }\n  }\n}\n:root:has(link.dark-scheme[media=\"(prefers-color-scheme: dark)\"]) {\n  .topic-list .topic-list-body .topic-list-item {\n    background-color: var(--surface-bg-dark);\n  }\n}\n:root:has(link.dark-scheme[media=\"(prefers-color-scheme: dark)\"]) {\n  .badge-group-list .badge-card,\n  .show-badge-details .badge-card {\n    background-color: var(--surface-bg-dark);\n  }\n}\n}\n:root:root {\n  --vc-mono: ui-monospace, \"SFMono-Regular\", Menlo, Consolas, monospace;\n  --vc-canvas: light-dark(#faf9f5, #141413);\n  --vc-sheet: light-dark(#fffefa, #1e1d1a);\n  --vc-fill: light-dark(#f3f0e8, #282621);\n  --vc-hover: light-dark(#eeeadf, #312d27);\n  --vc-line: light-dark(#e8e6dc, #37342d);\n  --vc-control: light-dark(#8e877a, #82796b);\n  --vc-ink: light-dark(#141413, #faf9f5);\n  --vc-muted: light-dark(#625e55, #b0aea5);\n  --vc-clay: light-dark(#973f28, #f0a88e);\n  --vc-clay-tint: light-dark(#f7e7dd, #3a2820);\n  --vc-action: light-dark(#973f28, #d97757);\n  --vc-action-hover: light-dark(#7b321f, #e68f73);\n  --vc-on-action: light-dark(#fffefa, #141413);\n  --vc-radius: 14px;\n  --vc-pad: 20px;\n  --vc-gutter: clamp(14px, 3vw, 28px);\n  --vc-logo-filter: brightness(0) invert(.08);\n}\n:root:root { --primary-rgb: 20, 20, 19;\n--secondary-rgb: 255, 254, 250;\n--tertiary-rgb: 151, 63, 40;\n--highlight-rgb: 247, 231, 221;\n--primary-low-rgb: 232, 230, 220;\n--primary-very-low-rgb: 243, 240, 232;\n--header_primary-rgb: 20, 20, 19;\n--header_background-rgb: 255, 254, 250; }\n:root:has(link.dark-scheme[media=\"all\"]) { --primary-rgb: 250, 249, 245;\n--secondary-rgb: 30, 29, 26;\n--tertiary-rgb: 240, 168, 142;\n--highlight-rgb: 58, 40, 32;\n--primary-low-rgb: 55, 52, 45;\n--primary-very-low-rgb: 40, 38, 33;\n--header_primary-rgb: 250, 249, 245;\n--header_background-rgb: 30, 29, 26; }\n@media (prefers-color-scheme: dark) { :root:has(link.dark-scheme[media=\"(prefers-color-scheme: dark)\"]) { --primary-rgb: 250, 249, 245;\n--secondary-rgb: 30, 29, 26;\n--tertiary-rgb: 240, 168, 142;\n--highlight-rgb: 58, 40, 32;\n--primary-low-rgb: 55, 52, 45;\n--primary-very-low-rgb: 40, 38, 33;\n--header_primary-rgb: 250, 249, 245;\n--header_background-rgb: 30, 29, 26; } }\n/* V2EX palette and Chinese fallbacks, with Claude Latin fonts. */\n/* Keep Discourse's own color-scheme and layout. */\n:root:root {\n  --font-family: var(--vc-ui);\n  --heading-font-family: var(--vc-ui);\n  --primary: var(--vc-ink);\n  --primary-very-low: var(--vc-fill);\n  --primary-low: var(--vc-line);\n  --primary-low-mid: var(--vc-control);\n  --primary-medium: var(--vc-muted);\n  --primary-high: var(--vc-muted);\n  --primary-very-high: var(--vc-ink);\n  --primary-50: var(--vc-fill);\n  --primary-100: var(--vc-line);\n  --primary-200: var(--vc-line);\n  --primary-300: var(--vc-control);\n  --primary-400: var(--vc-control);\n  --primary-500: var(--vc-muted);\n  --primary-600: var(--vc-muted);\n  --primary-700: var(--vc-ink);\n  --primary-800: var(--vc-ink);\n  --primary-900: var(--vc-ink);\n  --secondary: var(--vc-sheet);\n  --secondary-low: var(--vc-ink);\n  --secondary-medium: var(--vc-muted);\n  --secondary-high: var(--vc-fill);\n  --secondary-very-high: var(--vc-fill);\n  --tertiary: var(--vc-clay);\n  --tertiary-hover: var(--vc-action-hover) !important;\n  --tertiary-low: var(--vc-clay-tint);\n  --tertiary-very-low: var(--vc-clay-tint);\n  --tertiary-25: var(--vc-clay-tint);\n  --tertiary-50: var(--vc-clay-tint);\n  --tertiary-100: var(--vc-clay-tint);\n  --tertiary-200: var(--vc-clay-tint);\n  --tertiary-300: var(--vc-clay-tint);\n  --tertiary-400: var(--vc-clay);\n  --tertiary-500: var(--vc-clay);\n  --tertiary-600: var(--vc-clay);\n  --tertiary-700: var(--vc-clay);\n  --tertiary-800: var(--vc-clay);\n  --tertiary-900: var(--vc-clay);\n  --tertiary-or-white: var(--vc-clay);\n  --tertiary-or-tertiary-low: var(--vc-clay);\n  --tertiary-medium: var(--vc-clay);\n  --tertiary-high: var(--vc-clay);\n  --tertiary-med-or-tertiary: var(--vc-clay);\n  --tertiary-low-or-tertiary-high: var(--vc-clay-tint);\n  --primary-low-mid-or-secondary-high: var(--vc-line);\n  --primary-low-mid-or-secondary-low: var(--vc-line);\n  --primary-med-or-secondary-med: var(--vc-muted);\n  --primary-low-or-secondary-high: var(--vc-fill);\n  --primary-low-mid-or-secondary-low-mid: var(--vc-control);\n  --highlight: var(--vc-clay-tint);\n  --highlight-medium: var(--vc-clay-tint);\n  --highlight-high: var(--vc-clay);\n  --heat-low: var(--vc-clay);\n  --heat-medium: var(--vc-clay);\n  --heat-high: var(--vc-clay);\n  --d-selected: var(--vc-clay-tint) !important;\n  --d-selected-hover: var(--vc-hover);\n  --d-hover: var(--vc-hover) !important;\n  --d-nav-color: var(--vc-muted);\n  --d-nav-color--active: var(--vc-clay) !important;\n  --d-nav-bg-color--active: transparent;\n  --d-nav-underline-color: var(--vc-clay);\n  --d-sidebar-border-color: var(--vc-line) !important;\n  --d-sidebar-background: var(--vc-canvas);\n  --d-sidebar-footer-fade: var(--vc-canvas);\n  --d-sidebar-highlight-background: var(--vc-clay-tint);\n  --d-sidebar-highlight-color: var(--vc-clay) !important;\n  --d-sidebar-link-color: var(--vc-muted) !important;\n  --topic-timeline-border-color: var(--vc-line);\n  --topic-timeline-handle-color: var(--vc-clay);\n  --header_background: var(--vc-sheet);\n  --header_primary: var(--vc-ink);\n  --header_primary-low-mid: var(--vc-muted) !important;\n  --header_primary-medium: var(--vc-muted) !important;\n  --header_primary-high: var(--vc-muted);\n  --header_primary-very-high: var(--vc-ink);\n  --title-color: var(--vc-ink);\n  --title-color--read: var(--vc-muted);\n  --title-color--header: var(--vc-ink);\n  --input-bg: var(--vc-sheet);\n  --input-text-color: var(--vc-ink);\n  --input-border-color: var(--vc-control);\n  --d-input-bg-color: var(--vc-sheet);\n  --d-input-text-color: var(--vc-ink);\n  --d-input-border: 1px solid var(--vc-control);\n\n  /* Horizon compiles literal colors into !important palette variables. */\n  --accent-color: var(--vc-action) !important;\n  --accent-text-color: var(--vc-on-action);\n  --background-color: var(--vc-canvas) !important;\n  --d-content-background: var(--vc-sheet) !important;\n  --search-color: var(--vc-clay) !important;\n  --link-color: var(--vc-clay) !important;\n  --link-color-hover: var(--vc-action-hover) !important;\n  --d-nav-color--hover: var(--vc-ink) !important;\n  --d-sidebar-active-color: var(--vc-clay) !important;\n  --d-sidebar-suffix-color: var(--vc-muted) !important;\n  --d-sidebar-active-prefix-background: var(--vc-clay-tint) !important;\n  --d-sidebar-highlight-prefix-background: var(--vc-clay-tint) !important;\n  --button-box-shadow: var(--vc-line) !important;\n\n  /* Map the reused KIY components onto the same light/dark palette. */\n  --ld-70: var(--vc-clay);\n  --ld-80: var(--vc-clay);\n  --surface-bg: var(--vc-sheet);\n  --surface-bg-dark: var(--vc-sheet);\n  --header-bg: var(--vc-sheet);\n  --header-bg-dark: var(--vc-sheet);\n  --background: var(--vc-canvas);\n  --background-dark: var(--vc-canvas);\n  --panel-shadow: 0 2px 8px #14141308;\n  --panel-shadow-dark: 0 2px 8px #00000018;\n  --pebble-shadow: none;\n  --pebble-shadow-dark: none;\n\n  background: var(--vc-canvas);\n  color: var(--vc-ink);\n  accent-color: var(--vc-clay);\n  caret-color: var(--vc-clay);\n  scrollbar-color: var(--vc-control) var(--vc-canvas);\n}\n\nbody { background: var(--vc-canvas); color: var(--vc-ink); font-family: var(--vc-ui) !important; }\n::selection { background: var(--vc-clay-tint); color: var(--vc-ink); }\n:is(a, button, input, textarea, select, summary, [tabindex]):focus-visible {\n  outline: 2px solid var(--vc-clay);\n  outline-offset: 3px;\n}\n::placeholder { color: var(--vc-muted); opacity: 1; }\n:is(input, textarea) { caret-color: var(--vc-clay); }\n\n/* The reference uses paper surfaces instead of translucent chrome. */\nhtml .d-header { background: var(--vc-sheet); backdrop-filter: none; box-shadow: none; border-color: var(--vc-line); }\n/* Keep native SVGs instead of the upstream theme's optional icon masks. */\n.d-header-icons .ai-bot-button .d-icon.d-icon-robot,\n.topic-list .d-icon.d-icon-far-square {\n  color: var(--vc-muted); background: none; mask-image: none;\n}\n.sidebar-wrapper, .sidebar-container, .sidebar-footer-wrapper, .sidebar-hamburger-dropdown {\n  background: var(--vc-canvas);\n  /* The site also declares these variables on body. */\n  --d-sidebar-link-color: var(--vc-muted);\n  --d-sidebar-active-color: var(--vc-clay);\n}\n.sidebar-section-link-wrapper .sidebar-section-link.active {\n  background: var(--vc-clay-tint); color: var(--vc-clay); border-radius: 6px;\n}\n.sidebar-section-link-wrapper .sidebar-section-link.active .d-icon { color: var(--vc-clay); }\n.sidebar-section-link-wrapper .sidebar-section-link:hover { background: var(--vc-hover); }\nhtml .welcome-banner__title { color: var(--vc-ink); }\nhtml .welcome-banner__wrap { border-bottom: 0; }\n\n.topic-list { background: var(--vc-sheet); border-radius: 12px; }\n#list-area .topic-list .topic-list-item { border-color: var(--vc-line); box-shadow: none; }\n.topic-list .topic-list-item:hover { background-color: var(--vc-canvas); }\n.topic-list .topic-list-item .main-link a.title { font-family: var(--vc-ui); font-weight: 400; line-height: 1.45; }\n.topic-list :is(.posts, .views, .age) { font-variant-numeric: tabular-nums; }\n.topic-list :is(.topic-activity__username, .relative-date) { color: var(--vc-muted); }\n.topic-list :is(.badge-posts, .views) .number { color: var(--vc-muted); }\n.topic-list [class*=\"heatmap-\"] .number { color: var(--vc-clay); }\n.topic-list .link-bottom-line { margin-top: 5px; }\nhtml .discourse-tag.box { background: var(--vc-fill); color: var(--vc-muted); border-radius: 4px; }\nhtml .discourse-tag.box:hover { background: var(--vc-hover); color: var(--vc-ink); }\n\nhtml #topic-title h1 { color: var(--vc-ink); font-family: var(--vc-reading); font-weight: 600; line-height: 1.28; text-wrap: balance; }\nhtml #topic-title h1 a { color: inherit; }\n.topic-body { border-top-color: var(--vc-line); }\n.topic-body .regular.contents { background: var(--vc-sheet); }\n/* The site applies !important group colors to author links. */\n.topic-meta-data .names :is(.username, .full-name) > a { color: var(--vc-ink) !important; }\nhtml .topic-map .topic-map__contents .topic-map__stats .number { color: var(--vc-muted); }\n.topic-body .cooked, .d-editor-preview {\n  font-family: var(--vc-reading); font-weight: 400; line-height: 1.7;\n  color: var(--vc-ink); overflow-wrap: break-word;\n}\n#post_1 .cooked, .d-editor-preview { line-height: 1.85; }\n.cooked :is(h1, h2, h3, h4) { font-family: var(--vc-reading); line-height: 1.5; }\n.cooked a { color: var(--vc-clay); text-decoration: underline; text-underline-offset: 0.17em; }\n.cooked a:hover { text-decoration: underline; }\n.cooked :is(blockquote, aside.quote .title) { background: var(--vc-fill); border-color: var(--vc-line); color: var(--vc-muted); }\n.cooked :is(code, pre), .d-editor-input { font-family: var(--vc-mono); }\n.cooked pre { background: var(--vc-fill); border: 1px solid var(--vc-line); border-radius: 8px; }\n.cooked code { background-color: var(--vc-fill); }\n.cooked :not(pre) > code { color: inherit; }\n.cooked :is(th, td), .cooked aside.onebox { border-color: var(--vc-line); }\n.timeline-container .topic-timeline :is(.timeline-handle, .timeline-scrollarea) {\n  border-color: var(--vc-clay);\n}\n.timeline-container .topic-timeline .timeline-handle { background: var(--vc-clay); }\n\n.btn.btn-primary {\n  background: var(--vc-action); color: var(--vc-on-action); border-color: var(--vc-action);\n}\n.btn.btn-primary :is(.d-icon, .d-button-label) { color: inherit; }\n.btn.btn-primary:not(:disabled):hover { background: var(--vc-action-hover); color: var(--vc-on-action); }\n.btn:disabled { cursor: not-allowed; }\nhtml .alert.alert-info, html #banner { background: var(--vc-fill); color: var(--vc-muted); border-radius: 8px; }\n.alert.alert-info a { color: var(--vc-clay); }\n:is(.d-modal__container, .dialog-content, .menu-panel, .fk-d-menu__inner-content) {\n  background: var(--vc-sheet); color: var(--vc-ink); border-color: var(--vc-line);\n}\n#reply-control, .d-editor-textarea-wrapper { background: var(--vc-sheet); }\n\n@media (max-width: 767px) {\n  .d-header-wrap { padding: 6px; }\n  .d-header .title { padding: 2px; }\n  .topic-list .topic-list-body .topic-list-data { padding: 10px 8px; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .btn, .btn .d-icon, .d-header .title, .d-header-icons .btn-flat,\n  .topic-list tr td:first-of-type { transition: none !important; }\n}\n\n/* Inline discussion copies keep the native chronological post stream intact. */\n.ld-replies-replaced { display: none !important; }\n.ld-replies-toggle, .ld-replies-more, .ld-replies-native {\n  font: inherit; font-family: var(--vc-ui); cursor: pointer;\n  border: 0; border-radius: 4px; background: transparent; color: var(--vc-clay);\n}\n.ld-replies-toggle { display: inline-flex; align-items: center; gap: 6px; padding: 6px 4px; min-height: 32px; }\n.ld-replies-toggle:hover, .ld-replies-more:hover, .ld-reply-link:hover { color: var(--vc-action-hover); }\n.ld-replies-toggle svg, .ld-replies-panel svg {\n  width: 1em; height: 1em; fill: none; stroke: currentColor; stroke-width: 1.65;\n  stroke-linecap: round; stroke-linejoin: round; flex-shrink: 0;\n}\n.ld-replies-panel {\n  clear: both; margin: 12px 0 4px; padding: 0 16px; border-radius: 9px;\n  background: var(--vc-fill); color: var(--vc-ink); font-family: var(--vc-ui);\n}\n.ld-replies-panel[hidden], .ld-replies-panel [hidden] { display: none !important; }\n.ld-replies-heading { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 12px 0; border-bottom: 1px solid var(--vc-line); font-size: .8em; color: var(--vc-muted); }\n.ld-reply { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 10px; padding: 15px 0 12px; }\n.ld-reply + .ld-reply { border-top: 1px solid var(--vc-line); }\n.ld-reply-avatar { width: 28px; height: 28px; display: grid; place-items: center; overflow: hidden; border-radius: 50%; background: var(--vc-line); color: var(--vc-muted); font-size: .8em; }\n.ld-reply-avatar img { width: 100%; height: 100%; object-fit: cover; }\n.ld-reply-meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; font-size: .85em; }\n.ld-reply-author { color: var(--vc-ink); font-weight: 600; overflow-wrap: anywhere; }\n.ld-reply-handle, .ld-reply-time, .ld-reply-context { color: var(--vc-muted); font-size: .85em; }\n.ld-reply-time { margin-left: auto; }\n.ld-reply-meta .ld-reply-floor { margin-left: auto; color: var(--vc-muted); }\n.ld-reply-time + .ld-reply-floor { margin-left: 0; }\n.ld-reply-floor svg { display: none; }\n.ld-reply-context { margin: 5px 0; font-size: .75em; }\n.ld-reply-cooked { margin: 6px 0 8px; font-family: var(--vc-reading); font-size: 1em; line-height: 1.8; overflow-wrap: anywhere; }\n.ld-reply-cooked > :first-child { margin-top: 0; }\n.ld-reply-cooked > :last-child { margin-bottom: 0; }\n.ld-reply-cooked img { max-width: 100%; height: auto; }\n.ld-reply-cooked img.emoji { width: 1.2em; height: 1.2em; vertical-align: middle; }\n.ld-reply-cooked pre { overflow: auto; max-width: 100%; white-space: pre; padding: 8px; background: var(--vc-sheet); }\n.ld-reply-cooked code { font-family: var(--vc-mono); }\n.ld-reply-cooked table { display: block; overflow: auto; max-width: 100%; }\n.ld-reply-cooked blockquote, .ld-reply-cooked aside.quote { margin: 8px 0; padding: 0 12px; border-left: 1px solid var(--vc-control); color: var(--vc-muted); }\n.ld-reply-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 14px; font-size: .8em; color: var(--vc-muted); }\n.ld-reply-link, .ld-reply-likes { display: inline-flex; align-items: center; gap: 5px; color: var(--vc-muted); min-height: 30px; }\n.ld-reply-actions > .ld-reply-link:last-child { margin-left: auto; }\n.ld-replies-branch { padding: 0 0 0 12px; margin-top: 6px; border-radius: 0; border-left: 1px solid var(--vc-control); }\n.ld-replies-branch .ld-replies-heading { border-bottom: 0; padding: 6px 0 0; }\n.ld-replies-flat { padding-left: 0; border-left: 0; }\n.ld-replies-flat > .ld-replies-list > .ld-reply { grid-template-columns: minmax(0, 1fr); }\n.ld-replies-flat > .ld-replies-list > .ld-reply > .ld-reply-avatar { display: none; }\n.ld-replies-more { display: block; width: 100%; min-height: 42px; padding: 10px 4px; border-top: 1px solid var(--vc-line); font-size: .85em; }\n.ld-replies-more:disabled { color: var(--vc-muted); cursor: wait; }\n.ld-replies-status { font-size: .85em; line-height: 1.6; color: var(--vc-muted); }\n.ld-replies-status:not(:empty) { padding: 12px 0; }\n.ld-replies-native { display: block; margin-left: auto; padding: 8px 0 12px; font-size: .75em; color: var(--vc-muted); text-decoration: underline; text-underline-offset: 3px; }\n@media (max-width: 600px) {\n  .ld-replies-panel { padding-inline: 10px; }\n  .ld-reply { grid-template-columns: 24px minmax(0, 1fr); gap: 8px; }\n  .ld-reply-avatar { width: 24px; height: 24px; }\n  .ld-reply-handle, .ld-reply-time { display: none; }\n  .ld-replies-branch { padding: 0; border-left: 0; }\n  .ld-replies-branch > .ld-replies-list > .ld-reply { grid-template-columns: minmax(0, 1fr); }\n  .ld-replies-branch > .ld-replies-list > .ld-reply > .ld-reply-avatar { display: none; }\n  .ld-replies-toggle, .ld-reply-actions .ld-reply-link, .ld-replies-more, .ld-replies-native { min-height: 44px; }\n}\n\n/* Local-only title and flair controls rendered on the account preferences page. */\n.ld-local-box {\n  margin-top: 16px; padding: 14px 16px; border-radius: 8px;\n  background: var(--vc-fill); border: 1px solid var(--vc-line);\n}\n.ld-local-controls { display: flex; flex-direction: column; gap: 8px; }\n.ld-local-row { display: flex; flex-wrap: wrap; gap: 8px; }\n.ld-local-input {\n  flex: 1 1 180px; min-width: 0; margin: 0 !important;\n  background: var(--vc-sheet); color: var(--vc-ink);\n  border: 1px solid var(--vc-line); border-radius: 6px; padding: 6px 8px;\n}\n.ld-local-actions { display: flex; align-items: center; gap: 10px; }\n.ld-local-status { font-size: .85em; color: var(--vc-clay); }\n\n/* Latin font faces observed on https://claude.ai/login on 2026-11-28.\n * Fonts remain hosted by Anthropic. No proprietary font binaries are bundled.\n */\n@font-face { font-family: anthropic-sans; src: url(\"https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/c03e914a7-Cbkh73en.woff2\") format(\"woff2\"); font-weight: 300 800; font-style: normal; font-display: swap; font-feature-settings: \"dlig\" 0, \"pnum\"; unicode-range: U+20-A3, U+A5-357, U+3A9-3C0, U+1D37-1D5B, U+1D9C-1DBB, U+1E00-1EF9, U+2002-20AC, U+2122-2199, U+2202-2265, U+2329-232A, U+25CA-25E6, U+2E18-2E3B, U+A789, U+E801-E832, U+E91A-E91E, U+FB01-FB02; }\n\n@font-face { font-family: anthropic-sans; src: url(\"https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/c9d3a3a49-CJtkx3-S.woff2\") format(\"woff2\"); font-weight: 300 800; font-style: italic; font-display: swap; font-feature-settings: \"dlig\" 0; }\n\n@font-face { font-family: anthropic-serif; src: url(\"https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/c66fc489e-2VcCjn5t.woff2\") format(\"woff2\"); font-weight: 300 800; font-style: normal; font-display: swap; font-feature-settings: \"dlig\" 0; unicode-range: U+20-17F, U+1CD-331, U+1D37-1D5B, U+1D9C-1DBB, U+1E02-1EF3, U+2002-20AC, U+2122-2199, U+2202-2265, U+2329-232A, U+25E6, U+2E18-2E3B, U+E001-E032, U+E101-E136, U+FB01-FB02; }\n\n@font-face { font-family: anthropic-serif; src: url(\"https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/cc410af59-Dcb-9NUS.woff2\") format(\"woff2\"); font-weight: 300 800; font-style: italic; font-display: swap; font-feature-settings: \"dlig\" 0; }\n\n:root:root {\n  /* Prefer Noto Serif for Chinese reading while retaining Claude's Latin faces. */\n  --vc-ui: \"anthropic-sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  --vc-reading: \"anthropic-serif\", Georgia, \"Noto Serif CJK SC\", \"Noto Serif SC\", SimSun, serif;\n}\n");

(() => {
  const inlineReplies = function installInlineReplies() {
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
};
  const localIdentity = function installLocalIdentity() {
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
};
  const start = () => { inlineReplies(); localIdentity(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
