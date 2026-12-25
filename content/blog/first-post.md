---
title: "第一篇文章：从这份模板开始写"
description: "换上自己的头像和署名，发表第一篇文章。这里也介绍如何添加英文版，以及如何在发布前检查文章。"
published: "2026-10-05"
kicker: "START"
coverTitle: "从这份模板开始写"
tone: "ink"
readTime: "2 分钟"
isNew: false
access: "free"
tags:
  - "上手指南"
---

## 换上你的名字

打开 `content/profile.json`，修改站名、邮箱和 GitHub 主页地址。作者名留空时，文章会用站名署名。如果准备好了一张方形照片，把它保存为 `assets/avatar.jpg`，再把 `animatedAvatar` 改成 `false`。首页文案和个人经历在 `lib/site-config.ts` 里。

## 写一篇新文章

复制这篇文章到 `content/blog/my-first-post.md`，保留开头两行 `---` 之间的字段。改好 `title`、`description` 和 `published`，将 `access` 设为 `free`。删掉示例正文，从一个二级标题开始写。

英文版放在 `content/en/blog/my-first-post.md`。暂时没有译文也可以发布，切换语言时会保留原文。

## 发布前试读

运行 `npm run release:check` 和 `npm start`。在浏览器打开新文章，试试目录里的链接，再用 ⌘ K 或 Ctrl K 搜索文章标题。新文章会进入文章列表、订阅源和站点地图。

## 第一句怎么写

试着记下今天遇到的一件小事。比如修好一个问题之前，最后一个错误提示是什么？从那个具体的瞬间写起，往往比先起一个好标题容易。
