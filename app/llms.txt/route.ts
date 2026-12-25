import { listArticles, getProjects } from "@/lib/content";
import { SITE_CONFIG, SITE_COPY } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  const base = SITE_CONFIG.url;
  const blogs = listArticles("blog");
  const curated = listArticles("curated");
  const projects = getProjects();

  const lines = [
    `# ${SITE_CONFIG.name} (${SITE_CONFIG.domain})`,
    "",
    `> ${SITE_COPY.zh.tagline} ${SITE_COPY.zh.description}`,
    "",
    "## 核心栏目",
    "",
    `- [首页](${base}/): ${SITE_CONFIG.author} 的个人博客与作品入口。`,
    `- [关于](${base}/about): ${SITE_CONFIG.author} 的自我介绍、经历与联系方式。`,
    `- [博客](${base}/blog): 原创文章与写作实践，按时间与专题整理。`,
    `- [精选收录](${base}/curated): 按主题分类的外部长文收藏与精读笔记。`,
    `- [模型推荐](${base}/models): 按使用场景整理的 AI 模型选择笔记。`,
    `- [我的项目](${base}/projects): 设计案例、独立产品与交互实验的示例索引。`,
    "",
    "## 原创博客",
    "",
    ...blogs.map((a) => `- [${a.title}](${base}${a.href}): ${a.description}`),
    "",
    "## 精选收录",
    "",
    ...curated.map((a) => `- [${a.title}](${base}${a.href}): ${a.description}`),
    "",
    "## 代表项目",
    "",
    ...projects.map((p) => `- **${p.name}**: ${p.tagline} — ${p.desc}`),
    "",
    "## 订阅与索引",
    "",
    `- RSS: ${base}/rss.xml`,
    `- Sitemap: ${base}/sitemap.xml`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
