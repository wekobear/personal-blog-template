---
title: "Your first post: starting from this template"
description: "Set your name and portrait, publish a post, and add a translation when you are ready."
published: "2026-10-05"
kicker: "START"
coverTitle: "Start writing from this template"
tone: "ink"
readTime: "2 min read"
isNew: false
access: "free"
tags:
  - "Getting started"
---

## Add your name

Edit your site name, email, and GitHub profile in `content/profile.json`. A blank author field uses the site name for bylines. To use a single portrait, replace `assets/avatar.jpg` with a square photo and set `animatedAvatar` to `false`. Edit the home page copy and your background in `lib/site-config.ts`.

## Write a post

Copy the sample to `content/blog/my-first-post.md`. Keep the frontmatter between the two lines marked `---`. Change `title`, `description`, and `published`, and set `access` to `free`. Start the body with a level-two heading.

Add a translation in `content/en/blog/my-first-post.md`. If no translation exists, both languages display the original.

## Preview before publishing

Run `npm run release:check`, then `npm start`. Open the article, try a link in the table of contents, and search for its title with ⌘ K or Ctrl K. New articles appear in the archive, RSS feed, and sitemap.

## Find your opening line

Start with one detail from today. What was the last error message before you solved a problem? A moment like that can be easier to write about than a perfect headline.
