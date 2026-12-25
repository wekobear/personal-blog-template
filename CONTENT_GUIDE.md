# 写下第一篇文章

在 `content/blog/` 新建 `my-first-note.md`，复制下面的示例。文件名会成为链接的一部分，建议用小写英文字母、数字和短横线。发布后改文件名会改变文章地址。

```markdown
---
title: 我把通勤路上的声音记了下来
description: 同一段路走了三年，我第一次留意到桥洞里的回声。这里是我这周的三条观察。
published: "2026-01-18"
access: free
tags: [观察, 随笔]
tone: ink
readTime: 2 分钟
---

## 从桥洞开始

每次有自行车穿过，铃声都会多响半拍。

## 下周想试的事

早出门一小时，在桥边录一分钟声音。
```

运行 `npm run dev`，打开 [这篇随笔](http://localhost:3000/blog/my-first-note)。线上站点在重新构建后收录新文章。

## 字段怎么用

- 必填字段是 `title`、`description`、`published` 和 `access`。日期按 `YYYY-MM-DD` 写，使用引号。列表按日期倒序排列，未来日期不会自动隐藏文章。
- 页面会生成一级标题。正文从 `##` 开始，二级和三级标题会进入目录。标题中含有冒号和空格时，请用引号包住完整字段值。
- `tone` 控制默认封面的配色，可选 `ink`、`sage`、`mint`、`slate`、`sand`。还可填写 `coverTitle`、`kicker`、`readTime` 和 `tags`。
- 正文图片放在 `public/images/`，用 `![桥下的自行车道](/images/bridge.webp)` 引用。渲染器只保留以 `/images/` 开头的正文图片地址。
- 英文版放在 `content/en/blog/`，文件名相同。没有译文时显示中文原文。两种语言的 `access` 必须一致，发布日期以中文文件为准。

## 自定义封面

新文章默认使用几何图案。需要自定义封面时，把两张约 2:1 的 WebP 放进 `public/ink/`。例如上面的文章用 `my-first-note.webp` 和 `my-first-note-sm.webp`。再把 `my-first-note` 加进 `lib/site-config.ts` 的 `ILLUSTRATED_SLUGS`。删除示例配图时也删除对应的配置项。

## 收藏、作品与清单

在 `content/curated/` 复制一篇示例，换掉标题、摘要和正文，填入分类 `subtab`、原文链接 `sourceUrl` 和来源名称 `sourceName`。可用 `whyRead` 和 `forWho` 说明推荐理由。译文放在 `content/en/curated/`。

作品和清单分别在 `content/projects.json` 与 `content/models.json`。作品的 `category` 可选 `case`、`product` 或 `experiment`。没有内容时填写 `[]`。英文文件在 `content/en/`。作品网址 `url` 可以指向以 `/` 开头的站内路径或完整的 HTTPS 地址，`repoUrl` 使用 HTTPS 地址。删除示例文章时，检查是否还有作品链接指向旧地址。

## 公开内容与试读

普通文章使用 `access: free`。要演示试读，在文章头部写 `access: pro`，在公开段落下方单独放一行 `<!-- pro-only -->`。这个标记必须恰好出现一次。网页只渲染分隔线上方的正文。环境变量 `NEXT_PUBLIC_ENABLE_PRO` 只控制提示，模板没有支付或登录解锁流程。

**公开仓库里的 Markdown 原文人人可见。** 请把草稿和付费正文放在私有存储中。公开示例只用可以公开的文字。

## 发布前

运行 `npm run release:check`。用页面上的中英文切换检查标题和内容，再用 ⌘ K 或 Ctrl K 搜索文章标题。搜索索引包含标题、摘要、标签等公开信息，不包含完整正文。
