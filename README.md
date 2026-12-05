# LD Claude Theme

**让 LINUX DO，多一点纸上的阅读感。**

暖纸色、墨色文字与陶土色点缀，为 [LINUX DO](https://linux.do/) 带来 Claude 风格的阅读体验。支持浅色与深色模式，中文正文优先使用思源宋体，Tampermonkey 版另支持按需展开楼中楼与本地头衔 / 资质显示。

**简体中文** · [English](README.en.md)

[安装 Tampermonkey 版](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js) · [安装 Stylus 版](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.css) · [反馈问题](https://github.com/TakiGuan/linuxdo-theme/issues)

![LD Claude Theme 预览：浅色与深色阅读界面，以及展开的楼中楼回复](docs/assets/theme-preview.png)

<sub>使用 v1.3.1 主题与楼中楼脚本在本地渲染的示例内容，不是线上论坛截图。点击图片查看大图。</sub>

## 为阅读留出空间

- **白天温润，夜晚沉静。** 暖纸色与深墨色两套配色，跟随论坛的浅色、深色或自动设置。
- **中文有宋体的韵味。** 正文、主题详情标题与楼中楼优先使用思源宋体，西文搭配 Anthropic Serif。界面使用 Anthropic Sans 与系统中文字体。
- **讨论就在原楼层下面。** Tampermonkey 版点击回复数即可展开讨论，支持嵌套回复与继续加载，随时回到原楼。
- **本地自定义头衔与资质。** Tampermonkey 版在个人账号设置页提供独立小区块，可在本机显示「种子用户」「premium」等头衔（自动触发站内全息渐变特效）与自定义资质图标，不提交服务器。
- **保留熟悉的论坛。** 沿用原有导航、帖子顺序、编辑器和字号设置，保留分类色与有意义的状态色。支持 Default 与 Horizon 主题布局。

## 选择安装方式

| | Tampermonkey 版 | Stylus 版 |
| --- | --- | --- |
| 浅色 / 深色主题与字体 | 支持 | 支持 |
| 按需展开楼中楼 | 支持 | 不包含 |
| 本地头衔与资质 | 支持 | 不包含 |
| 适合 | 想要主题、楼中楼与本地头衔 | 只想调整外观 |
| 安装入口 | [安装脚本](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.js) | [安装样式](https://raw.githubusercontent.com/TakiGuan/linuxdo-theme/main/linux-do-claude.user.css) |

1. 安装对应扩展：[Tampermonkey](https://www.tampermonkey.net/) 或 [Stylus](https://github.com/openstyles/stylus)。
2. 点击上方安装入口，在扩展中确认安装。
3. 刷新 LINUX DO，通过论坛原有设置选择浅色、深色或自动模式。

**只启用一个版本。** 请同时停用原版 KIY 主题或其他重复安装，避免样式叠加。

<details>
<summary>安装链接显示源码，或需要更新 / 卸载？</summary>

- **Tampermonkey 显示源码：** 新建脚本，用完整文件替换模板并保存。若扩展提示开启脚本执行权限，请按提示操作。
- **Stylus 显示源码：** 在管理面板中新建样式，选择「从 Mozilla 格式导入」，粘贴完整文件并保存。
- **更新：** 两个版本均提供 GitHub 更新地址，在现有的 **LD Claude Theme** 条目中检查更新。自动检查频率由扩展设置决定。旧版升级后若出现重复条目，只保留一份启用。
- **卸载：** 禁用或删除对应样式 / 脚本，然后刷新页面。

</details>

## 在原楼层下，接着读完讨论

Tampermonkey 版在点击回复数后才加载内容。回复仍保留在论坛原来的时间顺序中，展开区提供局部阅读视图。

- 回复的回复可以继续展开，窄屏会减少缩进，给正文留出空间。
- 点击楼层号或「前往原楼」回到上下文。「回复」会调用已呈现原楼的回复按钮，否则先跳转到原楼。点赞只显示数量。
- 支持普通文字、图片、引用、代码、表格与折叠内容。投票、视频、交互嵌入和其他复杂组件请在原楼查看。
- 加载失败可以重试，也可通过「使用原生回复查看」切回论坛原有的回复入口。

楼中楼已通过本地浏览器模拟测试。此前线上验证因代理连接失败中断，真实站点与登录后场景仍需验证，详见 [验证记录](VALIDATION.md)。

<details>
<summary>楼中楼的加载与显示规则</summary>

- 每次最多加载 20 条，可手动继续加载。切换主题会清除内存缓存并取消待处理请求。
- 关闭后重新展开会复用近期结果，超过一分钟后刷新第一页。已展开的讨论为快照，不会实时追加。
- 只有明确记录回复对象的内容才标为直接回复，其他结果会标注为引用或关联内容。
- 展开区保留 HTTPS 链接与图片，并过滤脚本、表单及不安全链接。其他协议的链接请从原楼打开。
- 增强功能依赖论坛原有的回复数入口，缺少入口时不改变该楼层，已经展开的原生回复面板也不会被替换。

</details>

## 字体与兼容性

| 区域 | 字体选择 |
| --- | --- |
| 导航、按钮、帖子列表 | Anthropic Sans，中文回退到系统字体、苹方或微软雅黑 |
| 正文、详情标题、楼中楼 | Anthropic Serif，中文按 `Noto Serif CJK SC → Noto Serif SC → SimSun` 回退 |
| 代码 | 系统等宽字体 |

中文字体需已安装在本机，主题不会下载或安装它们。推荐安装 **Noto Serif SC（思源宋体）**。字号沿用论坛主题与个人设置，不额外缩放文字。

请使用当前版本的 Chrome、Edge、Firefox 或 Safari。样式依赖现代 CSS 特性，已记录的浏览器验证主要来自 Chromium，手机验证使用窄屏模拟。外观与字体渲染可能因系统及论坛主题而不同。

## 权限与资源

主题仅作用于 `https://linux.do/`。脚本声明的扩展权限只有 `GM_addStyle`。楼中楼在展开时使用现有登录会话读取本站回复，不自动发帖。本地头衔与资质设置仅保存在本机 `localStorage`，不会提交到论坛服务器，自定义资质图片地址仅允许 `https://`。

西文字体从 Anthropic 官方资源域名 `assets-proxy.anthropic.com` 加载。若请求失败，会回退到本地字体。仓库不包含这些专有字体文件，也不加载远程 CSS。

## 开发与验证

构建与静态检查需要 Node.js 18 或更新版本，无需安装依赖：

```powershell
node build.mjs
node --check linux-do-claude.user.js
node check.mjs
node test-identity.mjs
```

修改源文件后重新构建，并提交 `linux-do-claude.user.css` 与 `linux-do-claude.user.js` 两个安装文件。检查覆盖共享 CSS、配色、字体顺序与资源地址。

| 文件 | 用途 |
| --- | --- |
| `claude.css` / `typography.css` | 主题样式与字体 |
| `inline-replies.mjs` / `inline-replies.css` | 楼中楼交互与样式 |
| `local-identity.mjs` / `local-identity.css` | 本地头衔与资质设置及展示 |
| `build.mjs` | 生成两种安装格式 |
| `check.mjs` / `test-identity.mjs` / `test-replies.mjs` | 静态检查、本地头衔测试与浏览器模拟测试 |

<details>
<summary>运行楼中楼浏览器测试</summary>

需要已安装的 Playwright（含 clock API）与 Google Chrome。Playwright 仅用于测试，不会打包进脚本。

```powershell
# Optional when Playwright is installed outside this checkout.
$env:PLAYWRIGHT_MODULE = 'C:/path/to/node_modules/playwright'
# Optional local screenshots, ignored by Git.
$env:REPLIES_SCREENSHOTS = '1'
node test-replies.mjs
```

测试拦截请求并使用模拟帖子，不连接真实论坛或登录账户。完整证据与限制见 [VALIDATION.md](VALIDATION.md)。

</details>

## 致谢与许可

主题复用了 [KIY7086/LINUX-DO-Theme](https://github.com/KIY7086/LINUX-DO-Theme) 的六组组件样式，配色参考 [yuyinws/v2ex-theme](https://github.com/yuyinws/v2ex-theme) v1.6.0，西文字体来自 Claude.ai 的公开资源。两站结构不同，本项目并非 V2EX 布局的像素级复刻。

项目采用 [GPL-3.0](LICENSE)。上游版本、字体许可和资源来源见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。这是非官方社区主题，与 LINUX DO、V2EX 或 Anthropic 无隶属关系。

## 特别致谢

感谢 [linux.do 论坛](https://linux.do/) 提供开放、活跃的技术交流社区，也感谢社区成员持续分享经验与反馈。
