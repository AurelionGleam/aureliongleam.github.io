# Aurelion Gleam 作品集网站 · 设计文稿

> 版本：v1.0（2026-12-26）  
> 状态：设计定稿，作为实现与验收依据  
> 站点地址：https://aureliongleam.github.io/  
> 设计方向：**Material 3 Expressive × 暖调编辑感 × 会呼吸的数字物件**

---

## 1. 项目概述

### 1.1 背景与目标

Aurelion Gleam 需要一个能代表个人专业能力、同时具有鲜明记忆点的线上作品集。网站不是简历的网页化翻版，而应像一件经过设计的产品：第一眼建立气质，接下来用作品证明能力，最后让潜在合作方轻松发起联系。

**核心目标**

1. **30 秒内建立认知**：访客能迅速理解「我是谁、做什么、能带来什么价值」。
2. **让作品成为主角**：用四个完整的概念案例展示从产品策略、视觉表达到前端落地的综合能力。
3. **体现 Material 3 的设计功力**：不只是使用圆角和阴影，而是系统化运用色彩角色、字阶、形状、层级、状态和动效。
4. **轻量、可靠、可维护**：纯静态站点，无后端依赖；内容与视图分离，替换真实资料即可上线。
5. **完整覆盖 GitHub Pages 工作流**：本地构建、自动部署工作流、自定义域名扩展说明一应俱全。

### 1.2 目标访客

| 访客 | 他们关心什么 | 网站要给出的答案 |
| --- | --- | --- |
| 潜在客户 / 合作方 | 做过什么、审美是否匹配、如何合作 | 风格鲜明的案例、清晰的服务范围、直接的联系入口 |
| 招聘方 / 同行 | 能力边界、思考过程、落地质量 | 案例拆解、方法流程、对细节与可访问性的关注 |
| 普通访问者 | 是否有趣、是否值得停留 | 有节奏的叙事、舒服的动效、愉悦的细节 |

### 1.3 设计原则

- **Clarity before decoration**：先让信息可读、层级清晰，再叠加装饰。
- **Warm precision**：暖色与有机形态带来亲近感，网格、对齐与字距保证精确感。
- **Tonal, not noisy**：用 Material 3 的色调层级组织信息，避免滥用阴影和描边。
- **Show, don't tell**：用作品本身证明能力，不用未经证实的数字或虚构客户背书。
- **Motion with meaning**：动效服务于反馈、引导与空间关系，并始终尊重「减少动态效果」偏好。
- **Honest content**：当前四个项目均明确标注为「概念项目」，不虚构商业客户、奖项或业绩。

### 1.4 成功指标（上线后建议测量）

- 首屏主标题与主 CTA 在 2 秒内可读，LCP 目标 < 2.5s（4G 移动网络）。
- 作品详情弹窗打开率、联系入口点击率、作品区滚动到达率。
- Lighthouse：Performance ≥ 90、Accessibility ≥ 95、Best Practices ≥ 95、SEO ≥ 95。
- 键盘可完成全部操作，无横向滚动，375px–1440px 视口视觉稳定。

---

## 2. 品牌与视觉概念

### 2.1 品牌命名与语气

以 GitHub 用户名 **AurelionGleam** 作为品牌主体，简称 **Aurelion**。名字取意于「金色的微光」：不喧哗，但有温度、有方向感。中文传播语定为：

- 主标语：**让好想法，真正发光。**
- 英文辅助：**Ideas, made luminous.**
- 身份定位：**Product Designer & Creative Developer / 产品设计师 · 创意开发者**

**文案语气**：简洁、有画面感、自信但不自夸。少用行业黑话，中文为主，英文只作为导航标签、分类与装饰性副标。

### 2.2 视觉母题：「鎏光 / Liquid Gold」

整个站点围绕一个核心视觉隐喻展开：**想法像光一样，从模糊、流动，到被塑造成清晰而稳定的形态。**

三个可复用母题：

1. **Gleam 星芒**：四角星光 / 花瓣状符号，用作 Logo、项目标记和点缀，呼应「Gleam」。
2. **流动光球**：多层径向渐变与玻璃高光构成的有机形体，出现在首屏主视觉、联系区和 Logo 背景中；仅用 CSS/SVG 实现，无外部图片依赖。
3. **暖调纸感**：以奶油白 `#FFF8F0` 为底的编辑式版面、细颗粒纹理与衬线中文大标题，平衡 Material 3 的理性系统感，避免「模板化的科技蓝」。

### 2.3 艺术指导

- **版式**：12 栏网格；非对称首屏（左侧 6 栏文字 + 右侧 6 栏主视觉）；超大衬线标题搭配小号大写英文标签（Eyebrow）。
- **色彩**：以蜂蜜金为主角色、青绿与莓果色为辅助角色；大面积使用暖中性色 surface 层级，彩色仅出现在关键强调与作品画面中。
- **形状**：大圆角（28–48px）卡片与胶囊按钮；局部使用非对称「叶片」曲线作为作品画面轮廓。
- **质感**：极轻的噪点、细描边、克制的色调叠加；不使用厚重投影、拟物渐变按钮或霓虹发光字。
- **图像**：所有作品封面均为原创 CSS/SVG 构成，不依赖第三方图库，加载快、风格统一、无版权风险。

---

## 3. 信息架构与用户旅程

### 3.1 单页结构与锚点

| 顺序 | 区块 | 锚点 | 目的 |
| --- | --- | --- | --- |
| 0 | 顶部应用栏 | `#top` | 品牌、导航、主题切换、联系入口 |
| 1 | Hero 首屏 | `#home` | 建立身份与主张，引导浏览作品 |
| 2 | 能力滚动条 | — | 快速传达能力关键词，形成节奏过渡 |
| 3 | 精选作品 | `#work` | 用四个概念案例证明能力，可筛选、可打开详情 |
| 4 | 关于与服务 | `#about` | 补充工作观、能力范围与工具栈 |
| 5 | 合作方式 | `#process` | 降低合作不确定性，说明四步流程 |
| 6 | 联系 CTA | `#contact` | 发起联系、复制链接、返回顶部 |
| 7 | 页脚 | — | 次级导航、版权、技术署名 |

### 3.2 典型用户旅程

1. **吸引**：首屏标题「让好想法，真正发光。」+ 流动光球视觉 + 可接项目状态，5 秒内传达身份与风格。
2. **探索**：向下看到能力词条与精选作品；通过筛选 chip 聚焦感兴趣的方向，点击卡片打开 Material 3 案例对话框。
3. **信服**：在关于区看到设计观、三项服务与工具栈；在合作方式区了解从倾听到交付的流程。
4. **行动**：联系区的主按钮前往 GitHub；次按钮复制当前页面链接，底部 Snackbar 给予反馈。

### 3.3 低保真线框

**桌面端（≥ 1024px）**

```text
┌──────────────────────────────────────────────────────────────────────┐
│ ✦ Aurelion   首页  作品  关于  合作  联系     [☾]   [ 一起合作 ↗ ]      │  72px 顶栏
├──────────────────────────────────────────────────────────────────────┤
│  ● 可接受新项目 · 2026                                                │
│                                                                      │
│  让好想法，                     ┌───────────────────────┐             │
│  真正发光。                     │    ✦ 流动光球主视觉     │             │
│                                 │  ┌───────────────┐    │             │
│  我是 Aurelion……                │  │ 身份 / 状态卡  │    │             │
│  [查看精选作品 →] [认识我]      └───────────────────────┘             │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│  ✦ 产品策略  ✦ 品牌叙事  ✦ 界面设计  ✦ 创意开发  ✦ 设计系统  …       │  跑马灯
├──────────────────────────────────────────────────────────────────────┤
│  01 / 精选作品                                                        │
│  把复杂，做得举重若轻。                      [全部] [产品] [品牌] [开发] │
│  ┌──────────────────────────────┐  ┌────────────────────────┐        │
│  │ Luma · 大幅封面与说明        │  │ Morrow · 封面与说明     │        │
│  └──────────────────────────────┘  └────────────────────────┘        │
│  ┌────────────────────────┐  ┌──────────────────────────────┐        │
│  │ Serein · 封面与说明     │  │ Atlas · 大幅封面与说明       │        │
│  └────────────────────────┘  └──────────────────────────────┘        │
├──────────────────────────────────────────────────────────────────────┤
│  02 / 关于我                          03 / 我能带来什么               │
│  ┌──────────────────────┐  ┌────────────┐┌────────────┐┌────────────┐│
│  │ 大字 A + 介绍 + 签名  │  │ 产品设计    ││ 视觉品牌    ││ 创意开发    ││
│  └──────────────────────┘  └────────────┘└────────────┘└────────────┘│
├──────────────────────────────────────────────────────────────────────┤
│  04 / 合作方式                                                        │
│  ① 倾听 ──── ② 定义 ──── ③ 塑造 ──── ④ 交付与迭代                    │
├──────────────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ 下一束光，也许来自你的想法。        [在 GitHub 找到我 ↗] [复制链接] │  │
│  └────────────────────────────────────────────────────────────────┘  │
│  ✦ Aurelion    © 2026 AurelionGleam    GitHub · 回到顶部              │
└──────────────────────────────────────────────────────────────────────┘
```

**移动端（< 720px）**

```text
┌─────────────────────────┐
│ ✦ Aurelion         [☾]  │  64px 顶栏
├─────────────────────────┤
│  ● 可接受新项目 · 2026   │
│  让好想法，              │
│  真正发光。              │
│  简介……                  │
│  [查看精选作品 →]        │
│  [认识我]                │
│  ┌───────────────────┐  │
│  │   流动光球主视觉   │  │
│  └───────────────────┘  │
├─────────────────────────┤
│  → 能力词条自动横向滚动  │
├─────────────────────────┤
│  01 / 精选作品           │
│  [全部][产品][品牌][开发] │
│  ┌───────────────────┐  │
│  │   作品卡片（单列） │  │
│  └───────────────────┘  │
│  …                       │
├─────────────────────────┤
│  单列关于 / 服务 / 流程  │
│  联系 CTA / 页脚         │
├─────────────────────────┤
│ [首页][作品][关于][合作][联系] │ M3 底部导航栏
└─────────────────────────┘
```

---

## 4. 页面区块设计

### 4.1 顶部应用栏（Top App Bar）

- 高度 72px（移动端 64px），固定在顶部；初始为 surface 透明感背景，滚动后出现细底边与轻微色调变化。
- 左侧：Gleam 星芒 Logo + `Aurelion` 字标，点击回到 `#top`。
- 中间（桌面）：5 个导航项「首页 / 作品 / 关于 / 合作 / 联系」，当前区块使用 `secondary-container` 胶囊背景与 `on-secondary-container` 前景，符合 M3 导航指示器语言。
- 右侧：「主题切换」Icon Button（带 `aria-label`）+「一起合作」Filled Button（指向 `#contact`）。
- 顶栏底部有 2px 滚动进度指示条，使用 primary → tertiary 渐变；纯装饰，对辅助技术隐藏。
- 移动端隐藏中间导航，改由底部导航栏承担；顶栏保留 Logo 与主题切换，空间不足时可隐藏「联系我」。

### 4.2 Hero 首屏

- **Eyebrow**：状态胶囊（绿色呼吸点 +「可接受新项目 · 2026」）。
- **H1**：两行超大衬线字「让好想法，/ 真正**发光**。」；「发光」采用金色渐变字并附带小型星芒图标。
- **导语**：两到三行，说明身份、工作范围与价值；桌面端最大宽度约 30em。
- **CTA**：主按钮「查看精选作品」为 Filled Button（带向下箭头）；次按钮「认识我」为 Outline Button。
- **工作方式短语**：用三个简洁短语表达协作方式——「从问题到体验的清晰思考」「从设计到代码的完整落地」「从一个想法到一束光」——不堆砌未经证实的数字或客户数据。
- **右侧主视觉「Gleam Object」**：
  - 大尺寸圆角舞台（`surface-container` + 叶形大圆角），内部为多层渐变光球、旋转轨道文字环、玻璃高光、星芒。
  - 两张浮动 M3 小卡片：`Currently / 正在探索 AI 产品的温度与信任感` 与 `Design × Code / 一双手，走完从想法到上线`。
  - 指针在舞台内移动时，各层产生 4–12px 的视差；离开后平滑复位；触屏和减少动态模式下不启用。
  - 轨道文字使用 SVG `textPath`，缓慢旋转；光球呼吸与形变周期 12–24s。
- 首屏高度桌面端约 `min(880px, 100svh)` 并预留顶栏空间；移动端内容优先，主视觉高度约 420–480px。

### 4.3 能力跑马灯

- 位于 Hero 与作品区之间，横跨整个视口，由两行相反方向或一行滚动内容组成；推荐单行，胶囊标签带星芒分隔符。
- 关键词：品牌叙事、产品策略、体验设计、界面设计、原型动效、设计系统、创意开发、前端实现。
- 纯 CSS 无限滚动，两侧渐隐遮罩；悬停暂停；减少动态模式下静止并允许横向滚动。语义上提供一个隐藏的能力列表，重复内容对辅助技术隐藏。

### 4.4 精选作品

- 区块标题：Eyebrow `01 / Selected work`；H2「把复杂，做得**举重若轻**。」；右侧为简介与筛选 chips。
- **筛选 Chips**：全部 / 产品设计 / 品牌体验 / 创意开发。Material 3 Filter Chip：未选为 outlined + 透明背景；选中为 `secondary-container`，前置勾选图标。`aria-pressed` 同步。切换时用 `aria-live` 报告结果数量。
- **作品网格**：桌面 12 栏，两行非对称 Bento：`7 + 5` / `5 + 7`；平板 2 栏等宽；移动端单列。行间距 24px，卡片间距 24px。
- **作品卡片**：
  - 容器：`surface-container-low`，1px `outline-variant` 描边，圆角 32px，默认无明显投影；悬停上移 4px，出现 Level 2 投影，描边变为主色 30% 混合。
  - 上半部为 16:10 的原创作品画面（每案独立配色与构图，宽容器中约 1.0:0.625），圆角继承；hover 时内部主体做小幅位移或旋转。
  - 画面左上或右上可叠放年份 / 概念项目胶囊。
  - 文字区：分类与年份（label-medium）、项目名（headline-medium，中文名 + 英文名）、一句话价值说明（body-medium）、角色标签组（Assist Chip 风格）、右下角圆形箭头按钮。
  - 整张卡片为可点击的 `<a>`，点击后打开案例对话框；在 7/5 Bento 中，较窄的两张卡在桌面端额外显示 3 行项目摘要，使同一行卡片的内容留白更均衡。
  - 可访问名称由可见文本自然组成并带有隐藏前缀「打开概念项目：」，不使用与可见文字不一致的 `aria-label`，以满足 WCAG 2.5.3 Label in Name。
- **项目内容（示例）**：

| ID | 项目 | 分类 | 年份 | 一句话 | 画面主色 |
| --- | --- | --- | --- | --- | --- |
| `luma` | Luma · 流光灵感工作台 | 产品设计 | 2026 | 把散落的灵感，收束成清晰的一束光。 | 蜂蜜金 / 炭黑 |
| `morrow` | Morrow · 慢一点习惯 App | 产品设计 | 2025 | 不催促的自律工具，让改变像日出一样自然。 | 鼠尾草绿 / 晨光橙 |
| `serein` | Serein · 晚晴茶事 | 品牌体验 | 2025 | 用一口茶的时间，把黄昏还给自己。 | 莓果红 / 奶油 |
| `atlas` | Atlas · 星图设计系统 | 创意开发 | 2024 | 让 120+ 个组件像星座一样，各司其职又彼此相连。 | 靛蓝 / 青柠 |

> 说明：上述项目、名称与描述均为作品集概念演示内容，不代表真实商业委托；详情中统一标注「概念项目」，不包含虚构客户证言、真实销售数据或奖项。

- **案例详情对话框（Basic Dialog）**：
  - 点击卡片打开原生 `<dialog>`（`showModal()`），宽 780px、最大高度 88dvh、圆角 28px、`surface-container-high` 背景、Level 3 投影；遮罩为 60% scrim + 背景模糊。
  - 顶部：对应作品画面的横幅 `clamp(190px, 51vw, 380px)` 高（页面内 16:10 画面居中裁切），右上角圆形关闭按钮（44px 点击区）；小屏（<720px）改为靠近底部展开的全宽面板。
  - 正文：分类 / 年份 / 概念项目标签 → 大标题 → 概述 → 三栏「挑战 / 方法 / 设计目标」→ 关键设计决策 → 角色、交付物、工具标签 → 概念声明 → 上一项 / 下一项切换。
  - 关闭方式：关闭按钮、ESC、点击遮罩；关闭后焦点返回触发卡片，URL hash 清理。背景滚动锁定。
  - 打开使用 opacity + scale(0.965→1) + translateY(14→0)，240ms emphasized-out 曲线；关闭由原生 dialog 立即收起，确保焦点与滚动锁定即时恢复。

### 4.5 关于与服务

- 区块 Eyebrow `02 / About & expertise`；H2「在设计理性与**感性**之间。」。
- **左栏 About 卡片**：大圆角 `surface-container` 面板；左上为「Gleam monogram」方形头像/字标（渐变底 + 大号衬线 A + 星芒）；右上为姓名与身份；正文三段：
  1. 我在设计与代码的交界处工作，把模糊问题变成清晰、好用、有记忆点的数字体验。
  2. 关注品牌、产品与前端之间的连续性：视觉不是最后一层皮肤，代码也不是交付的终点。
  3. 当前专注于 AI 产品的可解释与信任感、慢节奏健康产品，以及有温度的品牌系统。
  - 配置化字段：姓名、角色、简介、头像替代 monogram、社交链接；底部「我的工具箱」Assist Chips：Figma、React、TypeScript、CSS、Vite、Storybook。
- **右栏三张能力卡**（`Filled tonal card`，每种一个色调角色）：
  1. **产品设计**（primary-container）— 用户研究、信息架构、交互原型、可用性验证。
  2. **品牌体验**（secondary-container）— 品牌策略、视觉识别、版式系统、动态图形。
  3. **创意开发**（tertiary-container）— 响应式前端、设计系统、微动效、可访问性。
  - 每张卡：44px 圆形图标底、序号 `01`、图标、标题、简述、底部关键词标签。
- 移动端单列，能力卡纵向堆叠或横向滚动（取决于宽度），保持 16px 页面边距。

### 4.6 合作方式

- Eyebrow `03 / How we work`；H2「从一个问题，到**一束光**。」，副标一句「过程透明，节奏可控，每一步都有可讨论的成果。」
- 四步流程（桌面四列，移动端纵向时间线）：
  1. **倾听 / Listen** — 理解业务目标、用户与约束条件，明确真正的问题。
  2. **定义 / Define** — 梳理信息架构与关键路径，对齐范围、优先级与成功标准。
  3. **塑造 / Shape** — 从草图、原型到高保真视觉与交互细节，快速验证、持续打磨。
  4. **交付 / Deliver** — 输出可落地的组件、规范与前端实现，跟进上线和迭代。
- 每步为圆角 28px 的 `surface-container-low` 卡片，顶部有 48px 圆形编号 + 线描图标；卡片之间用 1px 虚线连接线（桌面横向，移动端纵向）；hover 时编号变为 primary 填充。

### 4.7 联系 CTA 与页脚

- 联系区为整页最醒目的大色块：`primary-container` 背景，圆角 48px，内边距 `clamp(32px, 6vw, 80px)`；右上角装饰性 Gleam 光球（`aria-hidden`，柔和不抢文字）。
- 文案：Eyebrow `04 / Say hello`；H2「下一束光，也许来自**你的想法**。」；说明「无论是一个待打磨的产品、一次品牌焕新，还是一场大胆的实验，都欢迎聊聊。」；状态提示由 `profile.replyNote` 控制，当前为「看到消息后会尽快回复」。
- 按钮：主按钮「在 GitHub 找到我 ↗」→ `https://github.com/AurelionGleam`（新标签打开，提示外部链接）；次按钮「复制本页链接」→ 复制 `window.location.href`，Snackbar 提示「链接已复制」。
- 可选邮件入口：若 `profile.email` 填入真实地址则显示「发封邮件」Outlined Button；为空时不渲染，绝不显示示例邮箱。具体联系方式全部来自 `src/data/content.ts`。
- 页脚：三列/两列——品牌签名语、主导航、社交链接（GitHub 为真实可用链接，其他未配置项不渲染）；底行版权 `© 2026 AurelionGleam` 与「Built with Material 3 · React · Vite」。
- 桌面端在离开首屏后于右下角显示 M3 FAB「回到顶部」（56px，primary-container，Level 2）；移动端抬高到底部导航上方 16px，避免遮挡。

### 4.8 全局反馈组件

- **Snackbar**：底部居中（移动端位于底部导航上方），`inverse-surface` 背景、`inverse-on-surface` 文字、圆角 12px、Level 3，持续 3s，带关闭按钮；`role="status"` 与 `aria-live="polite"`。用于复制链接等结果反馈。
- **Theme Toggle**：明暗主题切换，图标从月亮变为太阳，旋转/淡入过渡 220ms；`localStorage` 记忆选择；首次访问跟随系统 `prefers-color-scheme`；同步 `<meta name="theme-color">` 与 `color-scheme`。
- **No-JS 降级**：构建时预渲染全部核心内容，关闭 JavaScript 后仍可阅读并采用亮色主题；筛选、主题切换、复制与案例对话框属于渐进增强，入口链接仍指向对应锚点。

---

## 5. Material 3 设计系统

### 5.1 色彩角色（Color Roles）

使用品牌种子色「Honey Gold」定制的 Material 3 色调方案，替代默认紫色。所有界面颜色通过角色 token 引用，不在组件中散落硬编码色值（作品画面内部固定色除外）。

#### Light Scheme

| 角色 | Hex | 典型用途 |
| --- | --- | --- |
| `primary` | `#7A5600` | 主按钮、强调文字、进度条起点、Logo 深色部分 |
| `on-primary` | `#FFFFFF` | 主色上的文字/图标 |
| `primary-container` | `#FFDEA6` | 联系区大色块、强调卡片、FAB |
| `on-primary-container` | `#271900` | 主色容器上的文字/图标 |
| `secondary` | `#006B5F` | 次强调、链接 hover、选中状态文字 |
| `on-secondary` | `#FFFFFF` | 次色上的文字/图标 |
| `secondary-container` | `#9FF2E3` | 选中导航指示器、选中 Filter Chip、能力卡 2 |
| `on-secondary-container` | `#00201C` | 次色容器上的文字/图标 |
| `tertiary` | `#9B3F65` | 装饰强调、能力卡 3、Snackbar 图标点缀 |
| `on-tertiary` | `#FFFFFF` | 第三色上的文字/图标 |
| `tertiary-container` | `#FFD8E5` | 能力卡 3、点缀色块 |
| `on-tertiary-container` | `#3F0021` | 第三色容器上的文字/图标 |
| `error` / `on-error` | `#BA1A1A` / `#FFFFFF` | 错误反馈 |
| `error-container` / `on-error-container` | `#FFDAD6` / `#410002` | 错误容器 |
| `surface` | `#FFF8F0` | 页面基础背景 |
| `on-surface` | `#211A12` | 正文与标题 |
| `surface-variant` | `#F0E0CA` | 低强调的填充与分隔底色 |
| `on-surface-variant` | `#504538` | 次级正文、说明、标签 |
| `surface-container-lowest` | `#FFFFFF` | 浮层、输入、最亮层级 |
| `surface-container-low` | `#FCF4E8` | 作品卡、流程卡 |
| `surface-container` | `#F7EEE2` | About 卡、Hero 舞台 |
| `surface-container-high` | `#F1E8DC` | 对话框、悬浮小卡 |
| `surface-container-highest` | `#EBE2D6` | 最高层级容器、悬停底色 |
| `outline` | `#7C6E60` | 输入框、重要描边（与 surface 对比度 > 3:1） |
| `outline-variant` | `#D5C4AE` | 卡片细描边、分隔线 |
| `inverse-surface` / `inverse-on-surface` | `#362F27` / `#FBEFE1` | Snackbar |
| `inverse-primary` | `#FFB951` | 反色背景上的主色元素 |
| `scrim` | `#000000` | 对话框遮罩（45% 透明度） |

#### Dark Scheme

| 角色 | Hex | 角色 | Hex |
| --- | --- | --- | --- |
| `primary` | `#FFB951` | `on-primary` | `#422C00` |
| `primary-container` | `#5F4200` | `on-primary-container` | `#FFDEA6` |
| `secondary` | `#83D5C7` | `on-secondary` | `#003731` |
| `secondary-container` | `#005046` | `on-secondary-container` | `#9FF2E3` |
| `tertiary` | `#FFB1CD` | `on-tertiary` | `#5E1136` |
| `tertiary-container` | `#7D294D` | `on-tertiary-container` | `#FFD8E5` |
| `error` | `#FFB4AB` | `on-error` | `#690005` |
| `error-container` | `#93000A` | `on-error-container` | `#FFDAD6` |
| `surface` | `#17130D` | `on-surface` | `#EDE0D1` |
| `surface-variant` | `#504538` | `on-surface-variant` | `#D5C4AE` |
| `surface-container-lowest` | `#110D08` | `surface-container-low` | `#1F1A13` |
| `surface-container` | `#241E17` | `surface-container-high` | `#2E2820` |
| `surface-container-highest` | `#3A332A` | `outline` | `#9E8F80` |
| `outline-variant` | `#504538` | `inverse-surface` | `#EDE0D1` |
| `inverse-on-surface` | `#362F27` | `inverse-primary` | `#7A5600` |

**对比度核验**：正文 `on-surface/surface` Light 16.33:1、Dark 14.25:1；主按钮 Light 6.65:1、Dark 7.73:1；次级正文 `on-surface-variant/surface` Light 8.86:1、Dark 10.87:1；容器配对文字均 ≥ 7:1。装饰图形（非文字）对比度至少 3:1。

#### 品牌画面扩展色板（仅用于作品画面）

- Honey `#F6B74B`、Apricot `#F38B5B`、Berry `#D65A7D`、Aqua `#5BB8A6`、Indigo `#4C63D2`、Lime `#C8E064`、Ink `#1C1916`、Paper `#FFF4E2`。这些颜色不承担页面文字角色，且每个作品画面需保证其内部文字有足够对比度。

### 5.2 字体系统（Typography Scale）

- 正文/界面：`Roboto Flex`（拉丁与数字）+ `Noto Sans SC`（中文），本地打包 Web Font，`font-display: swap`，不依赖运行时 CDN。
- 展示标题：`Noto Serif SC`（中文衬线），字重 600–700；英文标签使用 Roboto Flex 600，全大写 + 0.08–0.14em 字距。
- **实现注记（字体子集）**：为了把首屏中文字体从约 2MB（36 个字体请求）降到约 529KB（2 个请求），`scripts/subset_fonts.py` 从官方 Noto Sans SC / Noto Serif SC 完整可变字体中抽取当前站点用到的 800 余个字符，输出 `public/fonts/noto-sans-sc-subset.woff2`（约 229KB）与 `noto-serif-sc-subset.woff2`（约 300KB），由 `src/styles/fonts.css` 的 `@font-face` 引入。若新增文案包含未收录汉字，浏览器会回退到 `PingFang SC` / `Microsoft YaHei`；要恢复完整一致性，请重新运行脚本（首次需要 `pip install fonttools brotli`，脚本会自动下载开发用完整字体到已忽略的 `.fonttools/src/`）。
- 代码/技术性标签可直接复用界面字体的大写样式，不额外引入等宽字体，减少请求。

| M3 Token | 字号 / 行高 | 字重 | 字距 | 用途 |
| --- | --- | --- | --- | --- |
| `display-large` | `clamp(3.5rem, 7.4vw, 6.75rem)` / 1.06 | 650 | -0.035em | Hero H1（中文衬线） |
| `display-medium` | `clamp(2.5rem, 5vw, 4.25rem)` / 1.12 | 620 | -0.025em | 区块 H2（中文衬线） |
| `headline-large` | `clamp(2rem, 3vw, 2.75rem)` / 1.15 | 620 | -0.02em | 对话框标题、联系 H2 |
| `headline-medium` | `1.5rem–1.75rem` / 1.2 | 620 | -0.015em | 项目卡标题 |
| `title-large` | `1.375rem` / 1.35 | 600 | 0 | 能力卡标题 |
| `title-medium` | `1rem` / 1.5 | 600 | 0.008em | 小标题、导航 |
| `body-large` | `1rem–1.125rem` / 1.75 | 400 | 0 | 主要正文 |
| `body-medium` | `0.9375rem` / 1.7 | 400 | 0.01em | 卡片说明、次级文字 |
| `label-large` | `0.875rem` / 1.4 | 550–650 | 0.02em | 按钮、Chip、导航标签 |
| `label-medium` | `0.75rem` / 1.4 | 600 | 0.08em | Eyebrow、元信息、全大写标签 |
| `label-small` | `0.6875rem` / 1.4 | 600 | 0.1em | 画面内微型标签 |

### 5.3 形状（Shape Scale）

| Token | 圆角 | 用途 |
| --- | --- | --- |
| `shape-xs` | 4px | 微型标记 |
| `shape-sm` | 8px | 小型标签、工具提示 |
| `shape-md` | 12px | Snackbar、输入框、小按钮 |
| `shape-lg` | 16px | 作品画面内部 UI、小卡片 |
| `shape-xl` | 28px | 作品卡、能力卡、流程卡、对话框 |
| `shape-xxl` | 36px | Hero 舞台、About 大卡 |
| `shape-xxxl` | 48px | 联系 CTA、页脚大容器 |
| `shape-full` | 999px | 按钮、Chips、状态胶囊、圆形 Icon Button |

### 5.4 间距、布局与栅格

- 基础单位：4px；常用阶梯：4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80 / 96 / 120 / 152。
- 内容最大宽度：`1240px`；左右安全边距：桌面 `32px`、平板 `24px`、手机 `16px`。
- 12 栏网格（桌面）：`12 × 1fr`，列间距 24px；移动端退化为单栏，间距 16px。
- 区块垂直内边距：`clamp(88px, 10vw, 144px)`；Hero 例外，采用视口相关的高度。
- 正文章节间距 80px；标题到内容 40–56px；卡片内边距 `clamp(20px, 2.4vw, 28px)`。
- 断点：`480px`（小屏微调）、`720px`（手机/平板）、`960px`（桌面导航出现/底部导航隐藏的分界建议 `960px`）、`1200px`（大桌面）。平板 720–959px 保留底部导航但采用双栏作品；≥ 960px 使用顶部导航。

### 5.5 高程（Elevation）

采用「色调高程优先、投影辅助」的 M3 原则：

| Level | 用途 | Light 阴影参考 |
| --- | --- | --- |
| 0 | 页面、静态卡片、按钮默认 | 无 |
| 1 | 导航栏滚动后、Hero 浮动小卡 | `0 1px 2px rgba(42,29,10,.10), 0 2px 8px rgba(42,29,10,.05)` |
| 2 | 作品卡 hover、FAB、按钮 hover | `0 4px 12px rgba(42,29,10,.10), 0 8px 24px rgba(42,29,10,.06)` |
| 3 | 对话框、Snackbar | `0 12px 32px rgba(20,14,6,.20), 0 24px 64px rgba(20,14,6,.12)` |

深色主题下投影透明度更低，主要依靠 `surface-container-*` 层级和描边区分。

### 5.6 组件映射

| 页面组件 | Material 3 对应 | 关键规格 |
| --- | --- | --- |
| 顶部应用栏 | Top App Bar | 64/72px 高，surface 背景，滚动后 Level 1 |
| 桌面导航项 | Navigation pill | 高 40px，圆角 full，选中 secondary-container |
| 移动端底部导航 | Navigation Bar | 高约 72px + safe-area，5 项，选中项 56×32 指示胶囊 |
| 主按钮 | Filled Button | 高 48px、水平内边距 24px、圆角 full、状态层叠加 |
| 次按钮 | Outlined / Tonal Button | 高 48px、1px outline、hover 叠加 primary 8% 状态层 |
| 图标按钮 | Icon Button | 44–48px 圆形或圆角方形，最小点击区 44px |
| 状态标签 | Assist Chip | 高 32px、圆角 full、可选前置图标 |
| 筛选器 | Filter Chip | 高 44px，选中 secondary-container + 勾选图标 |
| 作品 / 能力 / 流程卡 | Filled / Outlined Card | 28px 圆角、按角色选用 surface 或 tonal container |
| 联系区 | 自定义 tonal surface | primary-container、48px 圆角 |
| 回到顶部 | FAB | 56px、primary-container、Level 2 |
| 案例详情 | Basic Dialog | 28px 圆角、Level 3、原生 `<dialog>` |
| 复制反馈 | Snackbar | inverse-surface、12px 圆角、3s 自动消失 |
| 主题切换 | Icon Button + 状态切换 | 静态 `aria-label="切换明暗主题"`；sun / moon 图标由 `data-theme` 切换并带旋转过渡 |

### 5.7 状态与交互反馈

- **Hover**：按钮与导航叠加当前前景色 8% 状态层；卡片上移 4px；箭头由右上转为水平或位移 3px。
- **Focus-visible**：统一 2px `primary` 外描边，偏移 3px；暗色下使用亮金 primary；绝不移除键盘焦点。
- **Pressed**：按钮缩放至 0.98，叠加 12% 状态层；支持 Pointer 的控件产生从按压点扩散的 Material Ripple。
- **Disabled**：降低至 38% 不透明度，无状态层（当前站点主要为可选内容的隐藏，不使用伪禁用）。
- **Active**：导航当前区块以容器色 + 字重变化 + `aria-current="location"` 表示。
- **Drag**：无拖拽交互，避免移动端手势冲突。

---

## 6. 动效系统

| 动效 | 规格 | 触发 / 说明 |
| --- | --- | --- |
| 首屏入场 | opacity 0→1，translateY 22→0，720ms emphasized-out；子元素 0.04–0.36s 错峰 | 页面加载后自动播放；CSS 动画，无 JS 依赖即可显示最终状态 |
| 区块滚动揭示 | opacity 0→1，translateY 24→0，680ms | IntersectionObserver（threshold 0.1、底部 -7%）+ MutationObserver 监听动态卡片，进入一次后移除观察 |
| 光球呼吸 | 有机缩放/旋转形变，约 11–12s 无限循环；外加 8s 缓慢浮动 | 仅装饰；`prefers-reduced-motion` 下停止 |
| 轨道文字 | 线性 44s/圈（Hero）与 54s/圈（联系区）旋转 | SVG `textPath`；减少动态时静止 |
| 指针视差 | 各层 ±7–14px，带 0.32s 平滑复位 | 仅 `pointerType === 'mouse'` 且非减少动态；离开复位 |
| 能力跑马灯 | 线性 44s，无限循环，悬停暂停 | 减少动态时停止并允许横向滚动；重复内容对辅助技术隐藏 |
| 卡片 hover | transform translateY(-4px)、阴影 Level 2、画面主体微位移，约 320ms | 仅 hover-capable 设备；触屏不触发位移 |
| 筛选切换 | 卡片重挂载并走滚动揭示过渡（680ms），每项延迟 70ms | 新卡片进入视口后显现；数量通过 `aria-live` 播报 |
| 对话框 | opacity + scale(.965→1) + translateY(14→0)，240ms；关闭立即收起 | 原生 dialog；`::backdrop` 同步淡入；减少动态时无动画 |
| 主题切换 | 颜色过渡 220–300ms；图标旋转淡入约 360ms | 首帧前完成主题设置，避免大面积闪烁 |
| 按钮 Ripple | 半径 0→覆盖最大边，580ms，前景色 16% 渐隐 | 事件委托监听 pointerdown；键盘激活不产生 ripple |
| FAB 出现 | scale .85→1 + translateY 12→0 + fade，280ms | 滚动超过 520px 后显示 |
| Snackbar | translateY 16→0 + fade，约 260ms；3.4s 后自动收起 | 新消息重置计时器；可手动关闭 |

**统一曲线**：Emphasized `cubic-bezier(0.2, 0, 0, 1)`；Emphasized-out `cubic-bezier(0.05, 0.7, 0.1, 1)`；Standard `cubic-bezier(0.2, 0, 0, 1)`。  
**减少动态**：`@media (prefers-reduced-motion: reduce)` 下将所有动画/过渡时长降至 0.01ms，禁止无限动画、平滑滚动、自动跑马灯与视差；信息与功能完全不受影响。

---

## 7. 无障碍与包容性设计

- **语义结构**：`header` / `nav` / `main` / `section`（带 `aria-labelledby`）/ `footer`；唯一 H1，其后按层级使用 H2/H3；跳过导航链接为第一个可聚焦元素。
- **键盘操作**：全部链接、按钮、Chip、卡片、对话框可用 Tab/Shift+Tab、Enter/Space、ESC 完成；对话框使用原生 `<dialog>` 自动焦点约束，关闭后恢复焦点；筛选切换不改变焦点位置。
- **可读性**：正文实际字号不低于 14px，说明文字不用浅灰细字；颜色对比满足 WCAG 2.2 AA，关键文本 ≥ 7:1；不单靠颜色传达选中状态（加勾选图标、字重、`aria-pressed`）。
- **图片与装饰**：作品画面为装饰组成，外层链接提供完整的可访问名称；纯装饰 SVG/渐变设置 `aria-hidden="true"`；不使用自动播放音视频。
- **动态与动画**：遵循 `prefers-reduced-motion`；无闪烁内容；跑马灯在减少动态时静止；无自动轮播关键信息。
- **触控目标**：按钮与图标按钮至少 44×44px，品牌链接高度 44px；移动端底部导航每项最小 56px 高；筛选 Chip 高度 44px。
- **缩放与重排**：200% 文本缩放时内容不截断、不重叠；布局在 320px 宽度无横向滚动；字体使用相对单位与 `clamp()`。
- **语言与链接**：`html lang="zh-CN"`；英文装饰性标签可加 `lang="en"`；外部链接带 `rel="noopener noreferrer"` 并在新标签打开时提示；纯图标按钮必有 `aria-label`。
- **减少打扰**：主题切换、复制链接等反馈使用 `aria-live` 温和播报，不弹焦点抢占型提示。

---

## 8. 响应式规则

| 视口 | 导航 | 首屏 | 作品网格 | 关于与服务 | 流程 | 联系区 |
| --- | --- | --- | --- | --- | --- | --- |
| `≥ 1200px` | 顶栏完整导航 | 2 栏 6/6，标题最大 108px | 12 栏 `7/5`+`5/7` Bento | 左 5 / 右 7 栏，3 张能力卡 | 4 列横排 | 横向排版，大圆角 48px |
| `960–1199px` | 顶栏完整导航 | 2 栏，标题约 72–88px | 12 栏 Bento，间距 20px | 上下堆叠或左 5 / 右 7，能力卡 3 列 | 4 列，间距 16px | 横向排版 |
| `720–959px` | 顶栏简化 + 底部导航 | 2 栏或上下，标题约 64px | 2 列等宽 | 上下堆叠，能力卡 3 列或换行 | 2×2 网格 | 文字与按钮纵向 |
| `< 720px` | 顶栏仅 Logo+主题 + 底部导航 | 单列：文字→按钮→主视觉 | 单列 | 单列，能力卡纵向 | 单列纵向时间线 | 单列，圆角 32px |
| `< 360px` | 同上，进一步缩小内边距 | H1 约 46–52px，按钮全宽 | 单列 | 单列 | 单列 | 按钮全宽 |

其他响应式细节：

- 艺术画面中的绝对定位标签采用百分比定位，不依赖固定像素；小屏隐藏最次要的浮动小卡。
- 桌面导航在 `< 960px` 隐藏，底部 Navigation Bar 在 `≥ 960px` 隐藏；为页面内容预留底部安全间距（`padding-bottom: calc(84px + env(safe-area-inset-bottom))`）。
- 作品筛选 chips 在小屏允许横向滚动（隐藏滚动条但保留触控滚动），避免换行挤压。
- 对话框在 `< 720px` 时改为底部升起的全宽面板式（保留圆角与 8px 外边距），内容可滚动，关闭按钮始终可达。
- 打印样式：隐藏导航、FAB、底部导航与装饰光球，展开全部内容，使用黑白高对比。

---

## 9. 内容模型与可维护性

所有可编辑的业务内容集中存放在 `src/data/content.ts`，视图组件只消费类型化的数据。

### 9.1 内容对象

```ts
type Project = {
  id: string;                 // URL hash 与筛选键，如 "luma"
  title: string;              // 中文名
  subtitle: string;           // 英文名 / 定位
  category: '产品设计' | '品牌体验' | '创意开发';
  categoryKey: 'product' | 'brand' | 'creative';
  year: string;
  concept: true;              // 当前均为概念项目，详情统一展示
  tagline: string;            // 一句话价值主张
  summary: string;            // 卡片摘要
  art: 'luma' | 'morrow' | 'serein' | 'atlas';
  palette: { bg: string; ink: string; accent: string; soft: string };
  roles: string[];
  deliverables: string[];
  tools: string[];
  challenge: string;
  approach: string;
  outcome: string;            // 设计目标 / 预期影响，不冒充真实业绩
  highlight: string[];        // 对话框要点列表
};
```

其余数据：`profile`（name、handle、role、tagline、intro、about[]、toolkit[]、github、email?、availability）、`capabilities[]`、`process[]`、`filters[]`。所有数据仅用于静态渲染，无接口请求。

### 9.2 内容真实性约定

- 四个案例均为**概念项目**，在卡片与详情中均可见「概念项目」标签；描述使用设计目标与预期价值，不写具体商业成果或客户名称。
- 不展示虚构的头像照片、客户 Logo、推荐语、奖项或统计数字。
- 若以后添加真实项目：将 `concept` 改为 `false` 并补充客户授权、真实结果与可验证链接；同时更新本设计文稿。

### 9.3 替换真实资料的步骤

1. 编辑 `src/data/content.ts` 中的 `profile`（姓名、身份、简介、GitHub、可选邮箱）。
2. 替换 `projects` 数组里的示例项目；删除不再使用的条目并更新筛选计数（计数自动计算）。
3. 若需要新封面样式，在 `src/components/ProjectArt.tsx` 中新增对应 `art` 分支与调色板。
4. 将 `docs/DESIGN.md` 中「示例内容」说明同步更新。
5. 运行 `pnpm build` 与 `pnpm preview`，确认构建通过、文案无溢出。

---

## 10. 技术方案

### 10.1 技术选型

| 层 | 选择 | 理由 |
| --- | --- | --- |
| 构建 | Vite 7 | 快速、零配置、产物纯静态，适配 GitHub Pages |
| 视图 | React 19 + TypeScript 5.9 | 组件化、类型安全、易于维护内容数据与交互状态；构建时 `renderToString` 预渲染 |
| 样式 | 原生 CSS + CSS Custom Properties | 精确实现 M3 token 系统；无运行时样式库体积；完整控制动效与响应式 |
| 图标 | lucide-react | 树摇友好的线性图标；品牌星芒/光球为自绘 SVG |
| 字体 | Noto SC 按需子集 + Fontsource `Roboto Flex` | 构建时打包，不依赖第三方 CDN；中文字体由完整字体按站点字形精简 |
| 测试 | Vitest + Testing Library + jsdom；Playwright Core + axe-core | 结构、筛选、弹窗、主题与复制反馈的组件测试；生产构建的无头浏览器交互、响应式与 WCAG A/AA 扫描 |
| 部署 | GitHub Actions → GitHub Pages | 官方 pages 工作流；每次推送 `main` 自动构建发布 |

不引入 UI 组件库（如 MUI）：Material 3 Expressive 的定制视觉需要直接控制 DOM、token 与动效，避免组件库默认体积和风格覆盖成本。Material 3 的落地体现在 token 化颜色/字阶/形状、组件规格、状态层、层级与无障碍，而非某个特定包的名称。

### 10.2 目录结构（已实现）

```text
aureliongleam.github.io/
├─ .github/workflows/deploy.yml    # GitHub Pages 自动部署
├─ docs/
│  ├─ DESIGN.md                     # 本设计文稿
│  └─ screenshots/                  # README 使用的最终预览图
├─ public/
│  ├─ favicon.svg / icon-*.png / apple-touch-icon.png
│  ├─ fonts/                        # Noto Sans/Serif SC WOFF2 子集 + OFL 许可
│  ├─ og-cover.png                  # 1200×630 社交分享封面
│  ├─ manifest.webmanifest
│  ├─ robots.txt / sitemap.xml
│  └─ .nojekyll
├─ scripts/
│  ├─ prerender.mjs                 # 将 SSR HTML 注入 dist/index.html
│  ├─ verify.mjs                    # Playwright + axe 生产验收
│  ├─ generate_icons.py             # Pillow 生成 PNG 图标
│  └─ subset_fonts.py               # 按站点字形生成 Noto SC WOFF2 子集
├─ src/
│  ├─ components/                   # Header、Hero、Work、ProjectArt、ProjectDialog、About、Process、Contact、Footer、BottomNav、Snackbar、BackToTop
│  ├─ data/                         # content.ts、navigation.ts
│  ├─ hooks/                        # useTheme、useActiveSection、useReveal、useRipple
│  ├─ styles/                       # fonts.css、tokens.css、base.css、layout.css、art.css、motion.css
│  ├─ test/setup.ts
│  ├─ App.tsx / App.test.tsx
│  ├─ main.tsx / entry-server.tsx
│  └─ vite-env.d.ts
├─ index.html
├─ package.json / pnpm-lock.yaml / pnpm-workspace.yaml
├─ tsconfig.json / vite.config.ts / vitest.config.ts
└─ README.md
```

### 10.3 关键实现要点

- **主题防闪烁**：`index.html` 内联一段最小脚本，在首帧前根据 `localStorage` / `matchMedia` 设置 `data-theme`；React 初始化时读取同一来源。
- **CSS 分层**：`tokens.css`（设计变量）→ `base.css`（reset、通用 Material 组件）→ `layout.css`（页头、首屏、各区块、对话框、响应式）→ `art.css`（四幅作品画面，`container-type: inline-size` + `cqw` 等比缩放）→ `motion.css`（关键帧、揭示过渡、减少动态）。所有选择器使用语义化类名。
- **构建与预渲染**：客户端与 SSR 分别由 Vite 构建；`scripts/prerender.mjs` 调用 `entry-server.tsx` 的 `renderToString(<App />)`，把 HTML 注入 `dist/index.html` 的 `#root`，客户端由 `hydrateRoot` 接管。
- **主题**：`data-theme="light|dark"` 挂在 `<html>`；`theme-color` meta 根据主题更新为页面对应表面色。
- **Ripple**：`useRipple` 用 pointerdown 事件委托匹配 `.ripple-host`，动态插入 `.ripple-ink` 并定位，620ms 后清理；键盘激活不产生，减少动态模式下不注册监听。
- **滚动观察**：导航高亮使用 `scroll` + `requestAnimationFrame` 节流，按视口 38% 阅读线取最近越过的区块（页底高亮「联系」）；滚动揭示使用 `IntersectionObserver` + `MutationObserver`，覆盖筛选后新挂载的卡片；均在卸载时清理。
- **URL hash 与弹窗**：点击卡片 `history.pushState(null, '', '#work-luma')` 并打开 dialog；`popstate`/`hashchange` 同步 dialog 状态；下一项/上一项使用 `replaceState`；关闭时清理项目 hash，保留浏览器返回行为；卡片本身带 `id="work-…"`，无 JS 时链接仍能定位到卡片。
- **性能**：除字体外无大图；无第三方运行时请求；实测 JS 主包 gzip 约 90KB、CSS gzip 约 18KB（不含字体文件）；两个 Noto SC 子集合计约 529KB，Roboto Flex 仅加载拉丁子集约 35KB；`font-display: swap`；动画以 transform、opacity 与 CSS 自定义属性为主，`will-change` 仅限会动的装饰层。
- **安全与隐私**：纯静态、无 Cookie、无分析脚本、无外部请求（链接除外）；表单不收集数据。
- **浏览器支持**：最近两个版本的 Chrome、Edge、Firefox、Safari（现代常青浏览器）；样式使用了 `color-mix()`、容器查询单位 `cqw` 等现代 CSS，面向 2024 年之后的浏览器，不承诺旧版兼容；语义化 HTML 与预渲染内容可被更旧浏览器的基本阅读模式解析。

### 10.4 GitHub Pages 部署流程

1. 仓库 `AurelionGleam/aureliongleam.github.io` 的默认分支为 `main`。
2. 添加 `.github/workflows/deploy.yml`：
   - 触发：`push` 到 `main` + `workflow_dispatch`；
   - 权限：`contents: read`、`pages: write`、`id-token: write`；
   - 并发组 `pages`，不取消进行中的发布；
   - 步骤：checkout → 设置 pnpm 11.28.5 → 设置 Node 24（启用 pnpm 缓存）→ `pnpm install --frozen-lockfile` → `pnpm build` → `actions/configure-pages@v5`（`enablement: true`）→ `actions/upload-pages-artifact@v3`（目录 `dist`）→ `actions/deploy-pages@v4`。
3. 工作流已设置 `enablement: true` 尝试自动启用 Pages；若仓库或组织策略不允许，需在 GitHub 仓库 `Settings → Pages → Build and deployment` 手动将 Source 设为 **GitHub Actions**。
4. 首次推送后，Actions 完成即发布到 `https://aureliongleam.github.io/`。
5. 若使用自定义域名：在 `public/CNAME` 写入域名，配置 DNS A/AAAA 或 CNAME，并在 Pages 设置中启用 HTTPS。本次不预设自定义域名。
6. 本地验证：`pnpm install` → `pnpm dev`（开发）→ `pnpm build` → `pnpm preview`（检查构建产物）。Vite `base` 保持 `'/'`，适配用户站点根路径。
7. 若无法启用 Pages Actions（例如组织策略限制），可改为发布 `dist` 到 `gh-pages` 分支并使用 `actions/deploy-pages` 的 branch 模式；当前采用推荐的官方 Actions 模式。

### 10.5 部署前置条件

- 本机或自动化环境需能使用 Git 与 GitHub 凭据向仓库推送；若尚未登录，需先完成 GitHub 登录/授权。
- 仓库需有至少一次包含全部代码的提交并推送到 `main`。
- GitHub 账户需有权限在仓库设置中启用 Pages；若 Actions 工作流使用 Pages 官方 action，仓库设置需选择 GitHub Actions 作为 Source。
- **部署结果（2026-12-26）**：仓库已启用 GitHub Pages（`build_type: workflow`、强制 HTTPS）；提交 `361ebdd` 推送到 `main` 后，Actions run `51941027019` 的 Build 与 Deploy 全部成功，站点已在 **https://aureliongleam.github.io/** 上线。上线后用无头 Edge 复查：HTTP 200、H1 与四个作品卡、字体、明暗主题、Luma 案例对话框均正常，控制台无错误。

---

## 11. 验收清单

> 验证日期：2026-12-26。自动化覆盖详见 `README.md` 第 8 节与 `verification/report.json`。

### 视觉与内容

- [x] 首屏具有明确的品牌记忆点：暖调编辑式标题 + Gleam 光球主视觉 + 星芒 Logo。
- [x] 四个概念项目均展示各自画面、标签、摘要与完整案例对话框，且标注「概念项目」。
- [x] 筛选「全部 / 产品设计 / 品牌体验 / 创意开发」能正确改变可见卡片与数量播报。
- [x] 明暗两套主题均可读；设计 token 与文字对比度经 axe 检查，无 WCAG A/AA 违规。
- [x] 所有导航锚点落点准确，不被固定顶栏/底部导航遮挡。

### 功能与交互

- [x] 桌面与移动导航均可切换区块高亮；移动端底部导航指示器正确。
- [x] 主题切换可持久化；首次访问跟随系统；刷新不闪烁。
- [x] 作品详情可通过点击、键盘打开；ESC/遮罩/按钮关闭；焦点恢复；上一项/下一项可用。
- [x] 复制链接显示 Snackbar；复制失败时有失败提示与可读路径（直接复制地址栏）。
- [x] FAB 仅在滚动后显示，点击平滑回到顶部。
- [x] 刷新或带 `#work-…` 直达时可打开对应案例。
- [x] 禁用 JavaScript 后所有核心区块内容仍可阅读（构建时已预渲染）。

### 响应式与质量

- [x] 320 / 375 / 768 / 1024 / 1440px 宽度下无横向滚动、无文字截断。
- [x] 键盘 Tab 顺序合理，焦点可见；跳过导航链接工作正常。
- [x] `prefers-reduced-motion: reduce` 下无限动画停止，滚动即时，弹窗开合不依赖长动画。
- [x] 控制台无错误；`pnpm build` 成功；`pnpm preview` 可访问。
- [x] axe-core WCAG 2.0 / 2.1 / 2.2 A + AA 检查：桌面、案例对话框、移动端均为 0 项违规。
- [x] GitHub Actions 构建与 GitHub Pages 部署成功，真实域名 `https://aureliongleam.github.io/` 上线验收通过。
- [ ] Lighthouse 量化分数达到第 1.4 节目标（当前环境未安装 Lighthouse，部署后复测）。
- [x] `docs/DESIGN.md`、`README.md` 与实际实现保持一致。

**自动化证据**：`pnpm test` 7 / 7 通过；`pnpm verify` 40 / 40 通过；`pnpm typecheck` 通过；无运行时控制台 / 页面 / 请求错误；Actions run `51941027019` 成功，线上站点 HTTP 200 且交互复查通过。

---

## 12. 已知边界与后续迭代

**本期范围（v1.0）**

- 单页作品集 + 案例模态框 + 明暗主题 + 响应式 + GitHub Pages 自动部署。
- 四个原创概念项目，文案与画面均为演示内容。
- 联系入口为 GitHub；邮件入口预留配置，不展示未确认的邮箱。

**暂不包含**

- CMS / 后台管理、评论、访问统计、多语言切换、独立博客、表单收集。
- 真实客户案例与个人照片（缺少经确认的素材，不用占位图库或虚构内容代替）。
- 3D WebGL 光球（CSS/SVG 已足够且性能更稳；如未来加入须提供降级与显式加载策略）。

**后续可迭代**

1. 用真实姓名、简介、项目与工作邮箱替换示例数据，项目 `concept` 相应调整。
2. 从筛选进入独立项目详情页，增加可分享的案例长文与过程图。
3. 增加中英双语切换（基于 `profile` 与 `projects` 的本地化字段）。
4. 接入轻量、隐私友好的统计以验证第 1.4 节指标。
5. 根据真实资料重新生成 OG 分享图，并按需配置自定义域名。

---

*文稿结束。实现代码及验证结果见 README.md 与仓库提交记录。*
