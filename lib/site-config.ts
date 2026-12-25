import profile from "../content/profile.json";

// Start with content/profile.json for identity, then edit the bilingual copy below.
const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com");
if (!["https:", "http:"].includes(site.protocol) || site.username || site.password ||
    site.search || site.hash || site.pathname !== "/") {
  throw new Error("NEXT_PUBLIC_SITE_URL must be a public HTTP(S) origin");
}

export type ContentLocale = "zh" | "en";

export interface Localized<T = string> {
  zh: T;
  en: T;
}

/** Pick the value matching the active locale. */
export function pick<T>(locale: ContentLocale, pair: Localized<T>): T {
  return locale === "en" ? pair.en : pair.zh;
}

/* ------------------------------------------------------------
   1. Identity from content/profile.json
   ------------------------------------------------------------ */

export const SITE_CONFIG = {
  name: profile.name,
  author: profile.author.trim() || profile.name,
  domain: site.host,
  url: site.origin,
  email: profile.email,
  github: profile.github,
  animatedAvatar: profile.animatedAvatar,
  enablePro: process.env.NEXT_PUBLIC_ENABLE_PRO === "true",
} as const;

/** Convenience export; empty when GitHub links should be hidden. */
export const GITHUB_URL: string = SITE_CONFIG.github;

/* ------------------------------------------------------------
   2. Site copy & metadata (per locale)
   ------------------------------------------------------------ */

export const SITE_COPY: Record<ContentLocale, {
  tagline: string;
  description: string;
  metaTitle: string;
}> = {
  zh: {
    tagline: `我是 ${SITE_CONFIG.author}，在这里记录设计、代码与日常的思考。`,
    description:
      "这里收录我的文章、作品和阅读笔记，记录一个想法如何从草稿变成可以使用的小工具。",
    metaTitle: `${SITE_CONFIG.name} · 个人博客与作品集`,
  },
  en: {
    tagline: `I’m ${SITE_CONFIG.author}. I write about design, code, and everyday observations.`,
    description:
      "Writing, projects, and reading notes about turning ideas into small, useful tools.",
    metaTitle: `${SITE_CONFIG.name} · A personal blog & portfolio`,
  },
};

/* ------------------------------------------------------------
   3. Page metadata (static SEO copy; zh is the server default)
   ------------------------------------------------------------ */

export const PAGE_META: Record<"blog" | "curated" | "projects" | "models" | "about", {
  title: Localized;
  description: Localized;
}> = {
  blog: {
    title: { zh: "文章", en: "Writing" },
    description: {
      zh: "原创文章与写作实践：从这份模板开始，记录你的观察、方法与小工具。",
      en: "Original articles and writing practice: start from this template and record your own observations, methods, and small tools.",
    },
  },
  curated: {
    title: { zh: "收藏", en: "Bookmarks" },
    description: {
      zh: "值得反复回看的外部长文收藏：每篇附原文链接，以及为什么值得读、适合谁。",
      en: "External reads worth revisiting: each entry links to the source plus why it matters and who it helps.",
    },
  },
  projects: {
    title: { zh: "作品", en: "Work" },
    description: {
      zh: "设计案例、独立产品与交互实验的示例索引：解决什么、做了什么、去哪体验。",
      en: "Sample index of design cases, indie products, and experiments: the problem, what was built, and where to try it.",
    },
  },
  models: {
    title: { zh: "模型推荐", en: "Model guide" },
    description: {
      zh: "按使用场景整理的 AI 模型选择笔记：记录真实任务里的体感差异。",
      en: "Field notes on choosing AI models by scenario, based on how they feel on real tasks.",
    },
  },
  about: {
    title: { zh: `关于 ${SITE_CONFIG.author}`, en: `About ${SITE_CONFIG.author}` },
    description: { zh: SITE_COPY.zh.description, en: SITE_COPY.en.description },
  },
};

/* ------------------------------------------------------------
   4. Curated reading topics (subtabs)
   ------------------------------------------------------------ */

export const CURATED_SUBTABS = [
  {
    id: "all",
    label: "全部精选",
    desc: "按时间聚合全部值得反复回看的文章与精读笔记。",
    labelEn: "All",
    descEn: "Everything worth revisiting, newest first.",
  },
  {
    id: "web-basics",
    label: "Web 基础",
    desc: "把平台能力与文档读扎实：语义、可访问性与现代浏览器行为。",
    labelEn: "Web fundamentals",
    descEn: "Platform knowledge that pays off everywhere: semantics, accessibility, and browser behavior.",
  },
  {
    id: "ai-basics",
    label: "AI 基础与原理",
    desc: "建立准确的大模型心智模型：预训练、分词、后训练与推理范式。",
    labelEn: "AI fundamentals",
    descEn: "An accurate mental model of language models, from pretraining to inference.",
  },
  {
    id: "agent",
    label: "Agent 与工程",
    desc: "Agent 协作、上下文工程、工具接口设计与长周期项目实践。",
    labelEn: "Agents & engineering",
    descEn: "Agent workflows, context engineering, tool interfaces, and long-running projects.",
  },
  {
    id: "product-growth",
    label: "产品与增长",
    desc: "清晰的叙事结构、内容节奏与产品表达，让好东西被看见。",
    labelEn: "Product & growth",
    descEn: "Clear narrative structure and product storytelling that help good work get seen.",
  },
] as const;

/* ------------------------------------------------------------
   5. Home page content
   ------------------------------------------------------------ */

/** Rotating keyword inside the hero headline. `material` picks the CSS finish. */
export const HOME_HERO_WORDS: Array<{ zh: string; en: string; material: string }> = [
  { zh: "好奇心", en: "curiosity", material: "glass" },
  { zh: "写作", en: "writing", material: "chrome" },
  { zh: "代码", en: "code", material: "matrix" },
  { zh: "设计", en: "design", material: "gold" },
  { zh: "分享", en: "sharing", material: "prism" },
];

/** Prefer these posts on the home and blog pages. Deleted posts are skipped.
 * Set to [] to always show the newest articles first. */
export const FEATURED_SLUGS: string[] = ["first-post", "writing-rhythm", "small-tools"];

/** Compact product grid (#products). `id` selects the icon in V2HomeView. */
export const HOME_PRODUCT_CARDS: Array<{
  id: string;
  name: Localized;
  desc: Localized;
  href: string;
  accent: string;
}> = [
  {
    id: "blog",
    name: { zh: "博客与知识库", en: "Blog & knowledge base" },
    desc: {
      zh: "本地 Markdown 服务端直出，自动同步 Sitemap、RSS 与 llms.txt，专注把文章写好",
      en: "Local Markdown rendered on the server, with sitemap, RSS, and llms.txt kept in sync—so you can focus on writing",
    },
    href: "/blog",
    accent: "#2338c9",
  },
  {
    id: "projects",
    name: { zh: "作品与项目", en: "Projects & work" },
    desc: {
      zh: "按设计案例、独立产品与交互实验分组，每张卡片只回答三件事：问题、做法与入口",
      en: "Grouped into cases, products, and experiments. Each card answers the problem, the approach, and where to try it",
    },
    href: "/projects",
    accent: "#0f766e",
  },
  {
    id: "curated",
    name: { zh: "收藏与精读", en: "Reading list" },
    desc: {
      zh: "按主题收藏值得反复回看的外部长文，附原文链接与一句为什么值得读",
      en: "Topic-sorted external reads worth revisiting, each with the source link and a one-line reason to read it",
    },
    href: "/curated",
    accent: "#5b4fe9",
  },
  {
    id: "models",
    name: { zh: "模型使用笔记", en: "AI model notes" },
    desc: {
      zh: "按日常写作、编码与批处理场景分层记录不同模型的真实体感差异",
      en: "How different models feel on everyday writing, coding, and batch tasks, organized by scenario",
    },
    href: "/models",
    accent: "#0369a1",
  },
  {
    id: "about",
    name: { zh: "关于作者", en: "About the author" },
    desc: {
      zh: "一封写给访客的短信，附上我的工作经历和联系方式",
      en: "A short note to visitors, my background and ways to get in touch",
    },
    href: "/about",
    accent: "#b45309",
  },
  {
    id: "rss",
    name: { zh: "订阅与索引", en: "Feeds & indexes" },
    desc: {
      zh: "rss.xml、sitemap.xml、llms.txt 与 robots.txt 随内容自动更新，搜索引擎与 AI 收录零维护",
      en: "rss.xml, sitemap.xml, llms.txt, and robots.txt update with your content—zero maintenance for search and AI indexing",
    },
    href: "/rss.xml",
    accent: "#be123c",
  },
];

/* ------------------------------------------------------------
   6. Header "Work" mega-menu columns
   ------------------------------------------------------------ */

export const WORK_CATEGORIES = [
  { id: "case", zh: "设计案例", en: "Design cases" },
  { id: "product", zh: "独立产品", en: "Indie products" },
  { id: "experiment", zh: "交互实验", en: "Experiments" },
] as const;

/* ------------------------------------------------------------
   7. Footer link groups
   ------------------------------------------------------------ */

export const FOOTER_GROUPS: Array<{
  title: Localized;
  links: Array<{ label: Localized; href: string; external?: boolean }>;
}> = [
  {
    title: { zh: "作品", en: "Work" },
    links: [
      { label: { zh: "设计案例", en: "Design cases" }, href: "/projects?tab=case" },
      { label: { zh: "独立产品", en: "Indie products" }, href: "/projects?tab=product" },
      { label: { zh: "交互实验", en: "Experiments" }, href: "/projects?tab=experiment" },
      { label: { zh: "全部作品", en: "All work" }, href: "/projects" },
    ],
  },
  {
    title: { zh: "阅读与关于", en: "Reading & about" },
    links: [
      { label: { zh: "文章", en: "Writing" }, href: "/blog" },
      { label: { zh: "收藏", en: "Bookmarks" }, href: "/curated" },
      { label: { zh: "模型推荐（收藏延伸）", en: "Model guide" }, href: "/models" },
      { label: { zh: "关于", en: "About" }, href: "/about" },
    ],
  },
  {
    title: { zh: "订阅与索引", en: "Feeds & indexes" },
    links: [
      { label: { zh: "RSS 订阅源", en: "RSS feed" }, href: "/rss.xml", external: true },
      { label: { zh: "llms.txt（AI 索引）", en: "llms.txt" }, href: "/llms.txt", external: true },
      { label: { zh: "Sitemap 站点地图", en: "Sitemap" }, href: "/sitemap.xml", external: true },
      { label: { zh: "robots.txt", en: "robots.txt" }, href: "/robots.txt", external: true },
    ],
  },
];

/* ------------------------------------------------------------
   8. About page content
   ------------------------------------------------------------ */

export const ABOUT_CONTENT = {
  /** Role line under the greeting. */
  role: { zh: "设计与写作 · 小工具爱好者", en: "Design & writing · a fondness for small tools" } as Localized,
  /** Short paragraphs under the greeting. */
  intro: [
    {
      zh: `我是 ${SITE_CONFIG.author}，用这份模板搭建了自己的小站，在这里记录做过的东西与想明白的事。`,
      en: `I’m ${SITE_CONFIG.author}. This site, built from the same template you’re reading, collects things I’ve made and figured out.`,
    },
    {
      zh: "白天做设计，晚上写点代码；比起完整的作品集，这里更像是公开的草稿本——想到什么，就整理一篇放上来。",
      en: "I design by day and tinker with code by night. This place is more public notebook than portfolio: whatever I figure out, I write up and put here.",
    },
    {
      zh: "这个网站本身也是一份模板：换掉配置文件里的名字、链接与文章，它就能变成你的个人博客。",
      en: "This site is itself a template: swap the name, links, and articles in the config file, and it becomes your own personal blog.",
    },
  ] as Localized[],
  signoff: { zh: "很高兴在这里认识你", en: "Glad you’re here." } as Localized,
  strengths: [
    {
      title: { zh: "把模糊需求变成清晰方案", en: "Turning vague needs into clear plans" },
      desc: {
        zh: "从访谈和数据里找到真正的问题，先定义清楚再动手，而不是直接改界面。",
        en: "Find the real problem from interviews and data, define it clearly first, and only then start changing the interface.",
      },
    },
    {
      title: { zh: "用小工具解决重复问题", en: "Small tools for repeated problems" },
      desc: {
        zh: "遇到第三次重复的事情就写个脚本或页面解决，顺手把过程写成文章。",
        en: "The third time something repeats, it becomes a script or a small page—then an article about how it went.",
      },
    },
    {
      title: { zh: "公开写作与持续沉淀", en: "Writing in public" },
      desc: {
        zh: "把踩过的坑与验证过的结论写下来，让下一次遇到同类问题的人少走弯路。",
        en: "Writing down pitfalls and validated conclusions so the next person with the same problem takes fewer wrong turns.",
      },
    },
  ],
  /** Sample experience entries — replace with your own history. */
  timeline: [
    {
      org: { zh: "示例科技有限公司", en: "Sample Tech Co." },
      role: { zh: "产品设计师", en: "Product Designer" },
      details: {
        zh: "负责核心功能从调研到上线的体验设计，把用户反馈整理成可验证的方案并跟进落地。",
        en: "Owned experience design from research to launch for core features, turning feedback into testable plans.",
      },
    },
    {
      org: { zh: "某电商平台（示例）", en: "An e-commerce platform (sample)" },
      role: { zh: "交互设计师", en: "Interaction Designer" },
      details: {
        zh: "参与下单与客服流程的改版，用原型测试替代口头评审，上线后相关咨询量明显下降。",
        en: "Worked on checkout and support-flow redesigns, replacing verbal reviews with prototype tests; related inquiries dropped after launch.",
      },
    },
    {
      org: { zh: "独立项目与自由协作", en: "Independent projects & freelance work" },
      role: { zh: "独立开发者", en: "Indie developer" },
      details: {
        zh: "维护几个开源小工具和这个博客模板，偶尔接设计咨询，把日常观察写成文章。",
        en: "Maintaining a few open-source utilities and this blog template, with occasional design consulting on the side.",
      },
    },
  ],
  contactCopy: {
    zh: "无论是聊聊文章里的想法、反馈模板的问题，还是分享你用它的方式，都欢迎直接写邮件。",
    en: "Whether it’s a thought about an article, feedback on the template, or how you’re using it—feel free to write directly.",
  } as Localized,
};

/* ------------------------------------------------------------
   9. Floating contact panel copy
   ------------------------------------------------------------ */

export const CONTACT_PANEL = {
  note: {
    zh: "聊聊文章里的想法，或者你正在做的小项目。",
    en: "Talk about ideas from the articles, or the little project you’re building.",
  } as Localized,
};

// Add each post that has both public/ink/<slug>.webp and <slug>-sm.webp.
export const ILLUSTRATED_SLUGS = ["first-post", "writing-rhythm", "small-tools", "reading-notes"];

// Each entry pairs with an interactive figure, in order.
export const PROCESS_STEPS = [
  { title: ["收集线索", "Collect"], desc: ["把偶然听到的问题和读到的段落记在卡片上。", "Keep a card for each question or passage that catches your attention."] },
  { title: ["仔细观察", "Observe"], desc: ["找到一个值得追问的细节，带着它回到现场。", "Choose one detail worth a closer look and revisit it in context."] },
  { title: ["动手试试", "Experiment"], desc: ["做一个足够小的原型，看看它能否解决问题。", "Build a small prototype to see whether the idea works."] },
  { title: ["写下来", "Publish"], desc: ["把过程和结果写成文章，留给下一个好奇的人。", "Write up the process and the result for the next curious reader."] },
] as const;
