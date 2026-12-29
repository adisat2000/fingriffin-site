# fingriffin-site

Practical lessons on investing, entrepreneurship, and financial decision-making.

## Structure

- `hilarious-horizon/` — The Astro 6 website.
- `content/articles/` — Published Markdown essays (automatically rendered on the site and in `/rss.xml`).
- `drafts/` — Works in progress before publishing.
- `prompts/editorial-guidelines.md` — Audience, tone, and five-part essay structure.
- `published/` & `newsletter/` — Archive folders for your editorial workflow.

## Running Locally

```bash
cd hilarious-horizon
npm install
npm run dev
```

To build the production site:

```bash
cd hilarious-horizon
npm run build
```

## Publishing a New Essay

Move a finished draft into `content/articles/<slug>.md` with this frontmatter:

```yaml
---
title: "Your Essay Title"
description: "A concise one- or two-sentence summary."
date: 2026-06-20
category: "Investing" # Investing | Entrepreneurship | Decision-Making | Business Finance | Lessons
featured: false
draft: false
readTime: "6 min read"
series: "Optional series label"
---
```
