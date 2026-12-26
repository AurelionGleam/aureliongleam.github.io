# Aurelion Gleam · 作品集网站

> **让好想法，真正发光。**  
> 一个采用 **Material 3 Expressive** 设计语言的个人作品集：暖调编辑感、原创 CSS 插画、明暗双主题与完整的交互细节。

站点地址：**https://aureliongleam.github.io/**  
设计文稿：[docs/DESIGN.md](docs/DESIGN.md)

<p>
  <img src="docs/screenshots/desktop-home.png" alt="桌面端首页，浅色主题：大标题「让好想法，真正发光。」与暖金色 Gleam 光球" width="76%" />
  &nbsp;
  <img src="docs/screenshots/mobile-home.png" alt="移动端首页，375px 宽度，底部为五项 Material 3 导航栏" width="19%" />
</p>

<p>
  <img src="docs/screenshots/dialog-desktop.png" alt="Luma 概念项目案例对话框，展示作品横幅、概述、挑战、方法与设计目标" width="90%" />
</p>

---

## 01 · 这是什么

这是 AurelionGleam 的单页作品集，也是一次对 Material 3 的完整实践：不只是圆角、胶囊按钮和配色，而是从 **色彩角色、字阶、形状、高程、状态层到动效与无障碍** 的系统化落地。

**页面结构**

1. **Hero 首屏** — 大字号中文衬线标题 + 原创「Gleam Object / 流动光球」CSS/SVG 主视觉，支持精确指针的轻微视差。
2. **能力跑马灯** — 8 个能力关键词，悬停暂停，减少动态模式下静态可读。
3. **精选作品** — 4 个概念项目，桌面 7/5 不对称 Bento 网格，3 秒内可完成分类筛选，点击打开完整案例对话框。
4. **关于与服务** — 个人介绍、工具栈与三张 Material 3 tonal 能力卡片。
5. **合作方式** — 倾听、定义、塑造、交付四步流程；移动端转为纵向时间线。
6. **联系 CTA** — 大色块联系面板、Gleam 光球与轨道文字、GitHub 入口、复制本页链接、Snackbar 反馈。
7. **页脚与全局控件** — 明暗主题、滚动进度、移动端底部导航、回到顶部 FAB、案例模态框、跳过导航链接。

**设计关键词**：Honey Gold 暖金主色 · 奶油纸感 · 星芒符号 · 流动光球 · 圆润而克制 · 有呼吸的动效。

> **内容说明**：当前四个项目（Luma、Morrow、Serein、Atlas）均为**概念项目**，文案中的目标与结果属于设计假设，用来展示思考与表达能力；不代表真实商业委托、客户评价或业绩。网站内已逐项标注「概念项目」，没有虚构头像、客户 Logo、推荐语或奖项。

---

## 02 · 功能清单

| 模块 | 已实现能力 |
| --- | --- |
| 设计系统 | Material 3 色彩角色（Light / Dark 各 30+ token）、流体字阶、形状、阴影、状态层、栅格与断点 |
| 明暗主题 | 跟随系统偏好；支持手动切换并持久化；首帧前内联脚本避免闪烁；同步 `theme-color` |
| 精选作品 | 4 个原创概念案例、分类筛选（含 `aria-pressed` 与结果数量播报）、Bento 网格、卡片摘要 |
| 案例详情 | 原生 `<dialog>`、完整案例结构、上一项 / 下一项、URL hash 同步与深链接、ESC/遮罩/按钮关闭、关闭后焦点恢复 |
| 动效 | 首屏错峰入场、滚动揭示、光球呼吸/漂浮、轨道文字、跑马灯、卡片 hover、Ripple、Snackbar 进入 |
| 导航 | 桌面顶部导航、移动五项底部导航、滚动区块高亮、滚动进度、回到顶部 FAB、锚点平滑滚动 |
| 移动体验 | 320 / 375px 适配、`safe-area-inset`、底部抽屉式对话框、可横向滚动的筛选 chips |
| 无障碍 | 语义化地标、跳过导航、键盘可达、焦点可见、对比度达标、触控目标 ≥44px、减少动态模式完整支持 |
| 构建与 SEO | 构建时 React 预渲染（首屏 HTML 含完整内容）、Canonical、Open Graph / Twitter Card、OG 封面、sitemap、robots、manifest、favicon |
| 工程化 | TypeScript 严格模式、自定义 Hooks、内容与视图分离、Vitest 组件测试、Playwright + axe 自动化验收、GitHub Actions 部署 |

---

## 03 · 技术栈

- **Vite 7** — 构建与本地开发服务器
- **React 19 + TypeScript 5.9** — 组件与类型安全
- **原生 CSS Custom Properties** — 设计 token、布局、动效与响应式（无 UI 框架、无 CSS-in-JS 运行时）
- **lucide-react** — 线性界面图标；品牌星芒、光球与作品画面均为自绘
- **本地可变字体与子集** — `Noto Serif SC`、`Noto Sans SC` 取自官方字体并按当前站点字形生成紧凑子集（约 300KB / 229KB）；`Roboto Flex` 来自 Fontsource；全部本地加载，不访问第三方 CDN
- **Vitest + Testing Library + jsdom** — 组件与交互测试
- **Playwright Core + axe-core** — 生产构建的浏览器验收与 WCAG A/AA 自动化扫描
- **GitHub Actions + GitHub Pages** — 官方 Pages Actions 自动构建发布

---

## 04 · 快速开始

环境要求：**Node.js ≥ 22**（CI 使用 Node 24）与 **pnpm 11.28.5**。

```bash
pnpm install
pnpm dev        # 本地开发，默认 http://127.0.0.1:5173
pnpm build      # 类型检查 → 客户端构建 → SSR 构建 → 预渲染到 dist/
pnpm preview    # 预览生产构建，默认 http://127.0.0.1:4173
```

> 仓库采用 `pnpm-workspace.yaml` 中的 `nodeLinker: hoisted` 与 `allowBuilds.esbuild: true`。扁平依赖布局可避开 Windows 下的一次 pnpm 符号链接异常，同时让 CI 允许 esbuild 执行安装脚本。

### 可用脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动 Vite 开发服务器（仅本地） |
| `pnpm build` | 类型检查、客户端与 SSR 构建、预渲染 HTML、清理临时 `.ssr` 目录 |
| `pnpm preview` | 预览 `dist/` |
| `pnpm typecheck` | 仅运行 `tsc --noEmit` |
| `pnpm test` | 运行 Vitest 组件测试（7 项） |
| `node scripts/verify.mjs` 或 `pnpm verify` | 启动本地静态服务器与无头浏览器，执行生产验收并输出报告；需要本机有 Edge / Chrome，可用 `BROWSER_PATH` 指定可执行文件 |
| `python scripts/subset_fonts.py` | 重新生成 Noto Sans/Serif SC 的 WOFF2 子集；首次需 `pip install fonttools brotli`，并会从 Google Fonts 仓库下载开发用完整字体到 `.fonttools/src`（已忽略） |

首次运行 `pnpm verify` 前请先执行 `pnpm build`。验证报告写入 `verification/report.json`，截图与中间产物位于 `verification/`（已加入 `.gitignore`）。

---

## 05 · 内容与自定义

### 5.1 最常改的地方

| 想修改什么 | 改哪里 |
| --- | --- |
| 姓名、身份、标语、简介、工具栈、GitHub 链接、邮箱 | `src/data/content.ts` → `profile` |
| 四个项目及案例文字、标签、角色、交付物 | `src/data/content.ts` → `projects` |
| 分类筛选选项 | `src/data/content.ts` → `filters` |
| 能力卡片与合作流程 | `src/data/content.ts` → `capabilities` / `processSteps` |
| 明暗主题颜色、字体、圆角、阴影、动效曲线 | `src/styles/tokens.css` |
| 字体声明 | `src/styles/fonts.css` 与 `public/fonts/`（新增大量文案后重跑 `scripts/subset_fonts.py`） |
| 布局、间距、断点、组件样式 | `src/styles/layout.css`、`base.css` |
| 四个原创作品画面 | `src/components/ProjectArt.tsx` + `src/styles/art.css` |
| 页面结构与交互状态 | `src/components/`、`src/App.tsx` |
| 分享封面 | 替换 `public/og-cover.png`（1200×630 PNG） |
| 应用图标 | `scripts/generate_icons.py`（Pillow）重新生成到 `public/`，或直接替换 PNG/SVG |

### 5.2 替换成真实资料

1. 更新 `src/data/content.ts` 的 `profile`：真实姓名、身份、简介、GitHub，以及**经确认**的邮箱。
   - `email` 留空时，联系区与页脚**不会渲染**邮件按钮；填入后会分别显示「发封邮件」与「邮件」。
   - 若暂时不能承诺回复时限，请把 `replyNote` 改成更中性的表述。
2. 替换 `projects` 为真实项目或继续使用概念项目。
   - 真实项目请把 `concept` 改为 `false`，并在案例中补充可公开的客户授权、真实结果与验证依据；卡片与对话框会相应隐藏「概念项目」标签。
   - 每个项目需要给出 `art` 字段（`luma` / `morrow` / `serein` / `atlas`）来选择画面。替换成新画面时，在 `ProjectArt.tsx` 增加对应组件与 `art.css` 样式，并同步扩展 `ArtKey`。
3. 若新增了当前页面没有出现过的汉字，重新运行 `python scripts/subset_fonts.py`；未包含的字符会自动回退到系统字体，不会乱码，但重新生成可保持统一的跨平台排版。
4. 更新 `docs/DESIGN.md` 的「示例内容」说明与验收记录；替换 `public/og-cover.png` 以反映新首屏。
5. 重新执行 `pnpm typecheck`、`pnpm test`、`pnpm build` 与 `pnpm verify`。

### 5.3 主题与 token

所有界面颜色均通过 `--md-sys-color-*` 角色引用，组件中不散落硬编码颜色。完整 Light / Dark 色值、对比度核验与字阶表见 [docs/DESIGN.md](docs/DESIGN.md) 第 5 节。

- 修改主色时，请同时提供每个角色的 Light / Dark 值，并重新做对比度检查；不要只改 `--md-sys-color-primary`。
- 作品画面内部使用固定的「品牌扩展色板」（Honey、Apricot、Berry、Aqua、Indigo、Lime），不随页面主题变化，以保证作品作为「图像」的完整性。
- `prefers-reduced-motion: reduce` 下，首屏/出入场/无限动画全部停用，所有内容立即可见。

---

## 06 · 部署到 GitHub Pages

仓库已包含 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

- **触发**：推送到 `main`，或在 Actions 页面手动 `workflow_dispatch`；
- **权限**：`contents: read`、`pages: write`、`id-token: write`；
- **构建**：checkout → pnpm 11.28.5 → Node 24（pnpm 缓存）→ `pnpm install --frozen-lockfile` → `pnpm build`；
- **发布**：`actions/configure-pages@v5`（尝试自动启用 Pages）→ `actions/upload-pages-artifact@v3` 上传 `dist` → `actions/deploy-pages@v4` 部署；
- **并发**：`group: pages`，不取消进行中的发布。

### 首次上线步骤

1. 仓库：`https://github.com/AurelionGleam/aureliongleam.github.io`（用户站点仓库，默认分支 `main`）。
2. 将代码推送到 `main`（若本地尚未连接远端）：

   ```bash
   git init -b main            # 若仓库尚未初始化
   git add .
   git commit -m "feat: launch Material 3 portfolio"
   git remote add origin https://github.com/AurelionGleam/aureliongleam.github.io.git
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。  
   工作流中的 `configure-pages` 已设置 `enablement: true` 尝试自动开启；若仓库或组织策略禁止工作流自动启用，请在此处手动切换一次。
4. 等待 **Deploy to GitHub Pages** 工作流完成，访问 **https://aureliongleam.github.io/**。
5. 后续每次推送 `main` 都会自动重新构建并发布。

### 发布状态

**站点已部署上线：https://aureliongleam.github.io/**  
GitHub Pages 的 Source 已设为 GitHub Actions（`build_type: workflow`，强制 HTTPS）。首次部署对应提交 [`361ebdd`](https://github.com/AurelionGleam/aureliongleam.github.io/commit/361ebdde837abf3a08dd443dcaf78920d2509b0a)，Actions 运行 [#51941027019](https://github.com/AurelionGleam/aureliongleam.github.io/actions/runs/51941027019) 的 **Build** 与 **Deploy** 均成功。  
上线后另行以无头 Edge 打开真实域名验证：HTTP 200、字体加载完成、主题切换、Luma 案例对话框打开/关闭均正常，控制台 0 错误。

### 自定义域名（可选）

1. 将域名写入 `public/CNAME`（构建后位于 `dist/CNAME`，会随 Pages 产物上传）。
2. 在 DNS 添加对应记录：apex 域名用 A/AAAA 指向 GitHub Pages，`www` 用 CNAME 指向 `AurelionGleam.github.io`。
3. 在 **Settings → Pages → Custom domain** 填写域名并启用 **Enforce HTTPS**。
4. 把 `index.html`、`public/sitemap.xml`、`public/robots.txt` 中的 `https://aureliongleam.github.io/` 替换为新域名，并更新 `src/data/content.ts` 中无域名依赖的内容（如需要）。

当前版本不预设自定义域名，所有绝对地址保持 `https://aureliongleam.github.io/`。

---

## 07 · 目录结构

```text
.
├─ .github/workflows/deploy.yml        # GitHub Pages 自动部署
├─ docs/
│  ├─ DESIGN.md                         # 设计文稿（设计定稿）
│  └─ screenshots/                      # README 使用的最终预览图
├─ public/
│  ├─ favicon.svg                       # 星芒图标
│  ├─ icon-192.png / icon-512.png       # PWA 图标
│  ├─ apple-touch-icon.png
│  ├─ fonts/                            # Noto Sans/Serif SC 子集 + OFL 许可文本
│  ├─ og-cover.png                      # 1200×630 社交分享封面
│  ├─ manifest.webmanifest
│  ├─ robots.txt / sitemap.xml
│  └─ .nojekyll
├─ scripts/
│  ├─ prerender.mjs                     # 将 SSR 的 HTML 注入 dist/index.html
│  ├─ verify.mjs                        # Playwright + axe 生产验收
│  ├─ generate_icons.py                 # Pillow 生成 PNG 图标
│  └─ subset_fonts.py                   # 按站点字形生成 Noto SC WOFF2 子集
├─ src/
│  ├─ components/                       # Header、Hero、Work、ProjectArt、ProjectDialog、About、Process、Contact、Footer、BottomNav、Snackbar、BackToTop
│  ├─ data/
│  │  ├─ content.ts                     # 全部可编辑内容
│  │  └─ navigation.ts
│  ├─ hooks/                            # useTheme、useActiveSection、useReveal、useRipple
│  ├─ styles/                           # fonts、tokens、base、layout、art、motion
│  ├─ test/setup.ts
│  ├─ App.tsx / App.test.tsx
│  ├─ main.tsx                          # 客户端入口（水合预渲染 HTML）
│  ├─ entry-server.tsx                  # SSR 入口
│  └─ vite-env.d.ts
├─ index.html                           # 首帧主题脚本、SEO 与社交元数据
├─ package.json / pnpm-lock.yaml
├─ pnpm-workspace.yaml                  # nodeLinker: hoisted、allowBuilds: esbuild
├─ tsconfig.json / vite.config.ts / vitest.config.ts
└─ README.md
```

---

## 08 · 验收记录

验证日期：**2026-12-26**；环境：Windows，Node 24.22.3，pnpm 11.28.5，Microsoft Edge 无头模式。

| 检查 | 结果 |
| --- | --- |
| `pnpm typecheck` | 通过，0 错误 |
| `pnpm test`（Vitest + Testing Library） | **7 / 7** 通过：结构、筛选、弹窗切换与焦点恢复、深链接、主题持久化、复制成功 / 失败反馈 |
| `node scripts/verify.mjs`（生产构建） | **40 / 40** 通过；日志 `PASS` 全部通过，报告位于 `verification/report.json` |
| axe-core WCAG 2.0/2.1/2.2 A + AA（桌面、案例弹窗、移动端） | **0 项违规**（装饰性 `aria-hidden` 作品画面按 WCAG「纯装饰」豁免范围排除） |
| 视口 | 1440、1024、768、375、320px；均无横向溢出，移动端弹窗完整位于视口内 |
| 主题 | 浅色 / 深色切换、`localStorage` 持久化、刷新保留、`theme-color` 同步、无闪烁初始化 |
| 键盘与焦点 | 跳过导航、原生对话框焦点约束、ESC 关闭、关闭后焦点返回触发的作品卡、可见焦点样式 |
| 减少动态模式 | 光球/跑马灯/首屏入场动画停止，内容立即可见，滚动改为即时 |
| 自动化覆盖的交互 | 分类筛选与结果计数、打开/切换/关闭案例、深链接 `#work-serein`、顶部导航滚动高亮、复制链接 Snackbar、回到顶部 FAB、移动端底部导航 |
| 运行时错误 | 桌面与移动端控制台 / 页面 / 请求错误均为 0 |
| GitHub Pages 部署 | Actions run `51941027019`：Build 与 Deploy 均成功；真实域名 HTTP 200，字体、主题切换与案例弹窗上线验证通过，控制台 0 错误 |
| 未在本环境执行 | Lighthouse 量化跑分（当前环境未安装 Lighthouse；设计目标见设计文稿第 1.4 节，部署后建议复测） |

> 重新生成验收报告：`pnpm build` 后运行 `node scripts/verify.mjs`。如果浏览器不在默认路径，请先设置 `BROWSER_PATH`。

---

## 09 · 设计取舍与已知边界

- **为什么不用现成 UI 库**：Material 3 Expressive 的定制视觉需要直接控制 token、DOM 与动效；自己用原生 CSS 实现能获得更小的运行时与更高的还原度。
- **为什么没有头像、客户 Logo 和推荐语**：没有经确认的真实素材，宁可诚实地保留概念项目与字母组合标识，也不使用图库肖像或虚构社会证明。
- **没有后端**：不收集访客信息、无 Cookie、无分析脚本、无联系表单。当前联系入口为 GitHub；邮箱需手动确认后才显示。
- **字体体积**：`scripts/subset_fonts.py` 从官方 Noto Sans/Serif SC 可变字体中抽取当前站点使用的 800 余个字符，生成约 229KB 与 300KB 的两份本地 WOFF2 子集；相比加载完整的 Fontsource 中文分包（首屏约 2MB、36 个字体请求），首次加载体积显著降低。代价是新增未收录汉字时需重新运行脚本，否则会回退到系统字体（布局不会损坏）；README 与脚本中已注明步骤。
- **对话框关闭动效**：打开有 240ms 强调曲线过渡；关闭由浏览器原生收起（确保焦点与滚动锁定立即恢复），不再额外延迟。减少动态模式下均无动画。
- **无 JavaScript 时**：构建产物已预渲染全部核心内容，可正常阅读与通过锚点定位；主题切换、筛选、复制与案例对话框属于渐进增强交互。
- **后续方向**：真实资料替换；可选双语切换；长文案例页；隐私友好的访问统计；自定义域名与更完整的社交预览。

---

## 10 · 字体与图标来源

- [Noto Sans SC / Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notosanssc)：官方可变字体，按站点字形生成子集（SIL Open Font License 1.1；许可文本见 `public/fonts/OFL-*.txt`）
- [Fontsource](https://fontsource.org/)：`Roboto Flex Variable`（SIL Open Font License 1.1）
- [Lucide](https://lucide.dev/)：界面线性图标（ISC License）
- 其余图形（Gleam 星芒、光球 SVG、Gleam monogram、四幅作品画面、OG 封面）均为本项目原创。

---

*Built with care · Material 3 · React · Vite*
