---
title: "精读笔记：什么时候该用 Agent，什么时候一个脚本就够"
description: "厘清工作流与自治 Agent 的边界：先让固定步骤跑通，再逐步放开自主权，并像设计用户界面一样设计模型的工具接口。"
published: "2026-12-08"
subtab: "agent"
subtabLabel: "Agent 与工程"
kicker: "AGENT · CURATED"
coverTitle: "Agent 与脚本之间的分界线"
tone: "mint"
readTime: "6 分钟"
isNew: true
access: "free"
sourceUrl: "https://www.anthropic.com/engineering/building-effective-agents"
sourceName: "Anthropic Engineering"
whyRead: "把“何时用确定性流程、何时才需要自主 Agent”讲得极其克制，能帮大多数人避开过度设计：先组合简单模式，再考虑自治循环。"
forWho: "正想把 AI 接进自己工作流的开发者，以及为团队设计自动化方案的人。"
tags:
  - "Agent 与工程"
---

## 先让固定流程跑通

多数真实任务并不需要 Agent 自主规划：把步骤写死成提示词链、路由和并行聚合，就能达到很高的稳定性。自主循环只留给步骤数不可预测的开放式任务。

## 工具接口是给模型用的用户界面

参数命名清晰、错误信息有指导性、返回结果精简——给模型写工具，和给用户写界面遵循同样的原则。接口质量往往比反复调教提示词更能决定成败。

## 用法建议

读完后最有价值的动作是盘点自己的流程：哪些环节其实固定到可以用脚本，哪些环节才值得引入模型判断。这篇文章的收藏笔记结构也适合记录这类取舍。
