---
title: "Reading notes: when you need an agent, and when a script is enough"
description: "A guide to deciding when a workflow needs an agent, how to begin with a script and how to design useful tools."
published: "2026-12-08"
subtab: "agent"
subtabLabel: "Agents & engineering"
kicker: "AGENT · CURATED"
coverTitle: "The line between agents and scripts"
tone: "mint"
readTime: "6 min read"
isNew: true
access: "free"
sourceUrl: "https://www.anthropic.com/engineering/building-effective-agents"
sourceName: "Anthropic Engineering"
whyRead: "Remarkably restrained about when deterministic pipelines beat autonomous agents; it steers most people away from over-engineering by composing simple patterns first."
forWho: "Developers wiring AI into their own workflows, and anyone designing automation for a team."
tags:
  - "Agents & engineering"
---

## Make the fixed pipeline work first

Most real tasks don’t need an agent planning its own steps: prompt chains, routing, and parallel aggregation reach high reliability when the steps are known. Autonomous loops belong to open-ended tasks whose step count is unpredictable.

## Tool interfaces are the model’s user interface

Clear parameter names, helpful error messages, concise returns—writing tools for a model follows the same rules as writing interfaces for people. Interface quality often decides outcomes more than prompt tweaking does.

## How to use it

The most valuable follow-up is auditing your own workflow: which steps are fixed enough for a script, and which genuinely need model judgment. This note’s structured fields suit recording such trade-offs too.
