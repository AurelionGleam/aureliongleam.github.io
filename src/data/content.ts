export type CategoryKey = 'product' | 'brand' | 'creative';
export type FilterKey = 'all' | CategoryKey;
export type ArtKey = 'luma' | 'morrow' | 'serein' | 'atlas';
export type ToneKey = 'primary' | 'secondary' | 'tertiary';
export type CapabilityIconKey = 'compass' | 'palette' | 'code';
export type ProcessIconKey = 'listen' | 'define' | 'shape' | 'deliver';

export interface Profile {
  name: string;
  shortName: string;
  handle: string;
  role: string;
  roleEn: string;
  tagline: string;
  availability: string;
  intro: string;
  heroTitle: {
    lead: string;
    prefix: string;
    highlight: string;
    suffix: string;
  };
  about: string[];
  toolkit: string[];
  facts: string[];
  github: string;
  /** 填入真实邮箱后，联系区会自动显示邮件入口；留空则不渲染。 */
  email: string;
  replyNote: string;
}

export interface Project {
  id: string;
  title: string;
  cn: string;
  subtitle: string;
  category: string;
  categoryKey: CategoryKey;
  year: string;
  concept: boolean;
  tagline: string;
  summary: string;
  art: ArtKey;
  accent: string;
  roles: string[];
  deliverables: string[];
  tools: string[];
  challenge: string;
  approach: string;
  outcome: string;
  highlights: string[];
}

export interface Capability {
  icon: CapabilityIconKey;
  tone: ToneKey;
  title: string;
  en: string;
  description: string;
  points: string[];
}

export interface ProcessStep {
  icon: ProcessIconKey;
  title: string;
  en: string;
  description: string;
}

export const profile: Profile = {
  name: 'Aurelion Gleam',
  shortName: 'Aurelion',
  handle: '@AurelionGleam',
  role: '产品设计师 · 创意开发者',
  roleEn: 'Product Designer & Creative Developer',
  tagline: 'Ideas, made luminous.',
  availability: '可接受新项目 · 2026',
  intro:
    '我是 Aurelion，一名游走于设计与代码之间的产品设计师与创意开发者。我把模糊的灵感，打磨成清晰、好用、让人记住的数字体验。',
  heroTitle: {
    lead: '让好想法，',
    prefix: '真正',
    highlight: '发光',
    suffix: '。',
  },
  about: [
    '我在设计与代码的交界处工作，把模糊的问题变成清晰、好用、有记忆点的数字体验。对我来说，好的设计不止于「看起来不错」，而是让每一个选择都有理由。',
    '我喜欢从品牌、产品与前端的连续性去思考：视觉不是最后贴上去的一层皮肤，代码也不是交付的终点。两者共同决定了一个产品最终被感知的方式。',
    '最近，我把好奇心放在 AI 产品的可解释与信任感、慢节奏的健康产品，以及带有温度的品牌系统上。',
  ],
  toolkit: ['Figma', 'React', 'TypeScript', 'CSS', 'Vite', 'Storybook'],
  facts: ['从问题到体验的清晰思考', '从设计到代码的完整落地', '从一个想法到一束光'],
  github: 'https://github.com/AurelionGleam',
  email: '',
  replyNote: '看到消息后会尽快回复',
};

export const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'product', label: '产品设计' },
  { key: 'brand', label: '品牌体验' },
  { key: 'creative', label: '创意开发' },
];

export const projects: Project[] = [
  {
    id: 'luma',
    title: 'Luma',
    cn: '流光',
    subtitle: 'AI 灵感工作台',
    category: '产品设计',
    categoryKey: 'product',
    year: '2026',
    concept: true,
    tagline: '把散落的灵感，收束成清晰的一束光。',
    summary:
      '为创意工作者设计的 AI 灵感工作台：以对话收集碎片，用视觉画布重组思路，让「灵感」真正变成下一步行动。',
    art: 'luma',
    accent: '#F6B74B',
    roles: ['产品策略', '交互设计', '视觉系统', '前端原型'],
    deliverables: ['用户旅程地图', '信息架构', '高保真界面', '可点击原型'],
    tools: ['Figma', 'React', 'TypeScript', 'Motion'],
    challenge:
      '创意工作者的想法散落在聊天、备忘录与截图里，AI 工具又常常给出大量难以筛选的结果。如何让 AI 成为整理思路的伙伴，而不是新的信息噪音？',
    approach:
      '以「捕获 → 连接 → 成稿」三段式流程重构工作台；用一束流动的金色光代表灵感聚合，让 AI 建议以可追溯的卡片出现，用户始终拥有选择与撤回权。',
    outcome:
      '设计目标：让初次使用者在 3 分钟内完成从片段到提纲的整理，并清楚看见每条 AI 建议的来源与依据。',
    highlights: [
      '以渐进披露控制 AI 的主动性，避免过度打扰',
      '用可追溯的引用与「为什么推荐」建立信任',
      '工作台画布支持键盘操作与减少动态模式',
    ],
  },
  {
    id: 'morrow',
    title: 'Morrow',
    cn: '向晨',
    subtitle: '慢节奏习惯 App',
    category: '产品设计',
    categoryKey: 'product',
    year: '2025',
    concept: true,
    tagline: '不催促的自律工具，让改变像日出一样自然。',
    summary:
      '一款反焦虑的习惯养成 App。用柔和的晨光、可调整的目标与「足够好」的完成标准，帮助人们把注意力放回每天一点点真实的进步。',
    art: 'morrow',
    accent: '#75B79B',
    roles: ['用户研究', '产品定义', '移动端 UI', '动效原型'],
    deliverables: ['访谈洞察', '核心流程原型', '设计系统', '动效规范'],
    tools: ['Figma', 'Protopie', 'After Effects'],
    challenge:
      '多数习惯产品用连续打卡和排行榜制造紧迫感，一旦中断便容易让人彻底放弃。如何保留承诺感，同时降低失败带来的羞耻与压力？',
    approach:
      '提出「弹性连续」机制：允许每周两次暂停而不中断记录；以一周为单位的日出进度环取代红色断签警告；目标可随状态调低，强调完成而非完美。',
    outcome:
      '设计目标：让用户更愿意在中断后回来，并把习惯记录视作自我观察，而不是一场必须获胜的考试。',
    highlights: [
      '「弹性连续」允许暂停，不制造断签焦虑',
      '一周视图的日出环，弱化单日数字的压迫感',
      '关键操作单手可达，流程与动效遵循无障碍规范',
    ],
  },
  {
    id: 'serein',
    title: 'Serein',
    cn: '晚晴',
    subtitle: '新式茶饮品牌体验',
    category: '品牌体验',
    categoryKey: 'brand',
    year: '2025',
    concept: true,
    tagline: '用一口茶的时间，把黄昏还给自己。',
    summary:
      '为概念茶饮品牌「晚晴」打造从命名、包装到线上体验的完整品牌系统：把东方茶事里的从容，转译为当代生活里一段属于自己的黄昏。',
    art: 'serein',
    accent: '#C85A7E',
    roles: ['品牌策略', '命名与文案', '视觉识别', '包装与网页'],
    deliverables: ['品牌定位', '视觉识别系统', '包装设计', '品牌官网'],
    tools: ['Figma', 'Illustrator', 'After Effects'],
    challenge:
      '新茶饮品牌高度同质化，常见的是高饱和配色与密集联名。如何在保持东方气质的同时，不落入陈旧符号，并让品牌在货架与手机屏上都一眼可辨？',
    approach:
      '以「日落前的片刻」为品牌核心，从宋画的留白与暮色渐变中提取奶油白、莓果红与暖棕；用一杯茶汤的圆形切面作为识别符号，搭配克制的衬线字标与短句文案。',
    outcome:
      '设计目标：建立一套可跨包装、门店与数字触点延展的品牌工具，让消费者在 3 秒内把「晚晴」与放松、体面的独处时光联系起来。',
    highlights: [
      '命名、语气与视觉围绕「黄昏的松弛感」统一展开',
      '以圆形茶汤切面构建可延展的超级符号',
      '包装与官网共享色彩、版式与动效节奏',
    ],
  },
  {
    id: 'atlas',
    title: 'Atlas',
    cn: '星图',
    subtitle: '多产品线设计系统',
    category: '创意开发',
    categoryKey: 'creative',
    year: '2024',
    concept: true,
    tagline: '让 120+ 个组件像星座一样，各司其职又彼此相连。',
    summary:
      '为多产品线团队构建设计系统「星图」：以 token 为底座，统一颜色、字阶、间距与组件 API，让设计与代码共享同一套语言和文档。',
    art: 'atlas',
    accent: '#7A8BEB',
    roles: ['设计系统架构', 'Token 策略', '组件开发', '文档与治理'],
    deliverables: ['Design Tokens', '120+ 组件', '文档站', '贡献指南'],
    tools: ['Figma', 'React', 'TypeScript', 'Storybook'],
    challenge:
      '多条产品线各自维护界面，按钮颜色、表单反馈与间距规则逐渐分叉，设计与开发对同一组件的理解也不一致。如何建立既统一又允许演进的系统？',
    approach:
      '从 Material 3 的语义角色获得启发，将颜色与间距抽象为 token；以 headless 逻辑 + 可主题化样式组织组件；每个组件配有使用边界、可访问性说明与变更记录，让系统可治理、可贡献。',
    outcome:
      '设计目标：沉淀 120+ 个可复用组件与一套覆盖设计、开发、文档的协作流程，把新页面的搭建从重复决策变为组合与创新。',
    highlights: [
      'Design Tokens 贯通设计工具与前端代码',
      '每个组件附带行为规范、可访问性说明与反例',
      '轻量 RFC 机制，让系统随产品一起进化',
    ],
  },
];

export const capabilities: Capability[] = [
  {
    icon: 'compass',
    tone: 'primary',
    title: '产品设计',
    en: 'Product design',
    description: '把「要做什么」想清楚，再把每一步做得自然、有据可循。',
    points: ['用户研究', '信息架构', '交互原型', '可用性验证'],
  },
  {
    icon: 'palette',
    tone: 'secondary',
    title: '品牌体验',
    en: 'Brand experience',
    description: '从一句主张到一整套视觉语言，让品牌在每一次出现时都被记住。',
    points: ['品牌策略', '视觉识别', '版式系统', '动态图形'],
  },
  {
    icon: 'code',
    tone: 'tertiary',
    title: '创意开发',
    en: 'Creative development',
    description: '把设计稿变成会呼吸的界面，对细节、性能与可访问性负责到底。',
    points: ['响应式前端', '设计系统', '微动效', '可访问性'],
  },
];

export const processSteps: ProcessStep[] = [
  {
    icon: 'listen',
    title: '倾听',
    en: 'Listen',
    description: '理解业务目标、用户与约束条件，先一起找到真正值得被解决的问题。',
  },
  {
    icon: 'define',
    title: '定义',
    en: 'Define',
    description: '梳理信息架构与关键路径，对齐项目范围、优先级和可验证的成功标准。',
  },
  {
    icon: 'shape',
    title: '塑造',
    en: 'Shape',
    description: '从草图、原型到高保真视觉与交互细节，快速验证，持续打磨每一处体验。',
  },
  {
    icon: 'deliver',
    title: '交付',
    en: 'Deliver',
    description: '输出可落地的组件、规范与前端实现，跟进上线，并在真实反馈中持续迭代。',
  },
];

export const marqueeSkills = [
  '品牌叙事',
  '产品策略',
  '体验设计',
  '界面设计',
  '原型动效',
  '设计系统',
  '创意开发',
  '前端实现',
];

export const sectionIds = ['home', 'work', 'about', 'process', 'contact'] as const;
export type SectionId = (typeof sectionIds)[number];
