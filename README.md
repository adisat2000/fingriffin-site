# fingriffin-site

Practical lessons on investing, entrepreneurship, and financial decision-making.

## Structure

- `hilarious-horizon/` — The Astro 6 website.
- `content/articles/` — Published Markdown essays (automatically rendered on the site and in `/rss.xml`).
- `content/guides/` — Knowledge-base guides, shown under `/guides/`.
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

Run `npm test` after changing any calculator maths.

## Turning On Revenue and Email

Everything is off until you fill it in, and the disclosure and privacy pages update themselves.

| What | Where |
| --- | --- |
| Contact email, newsletter form, AdSense IDs | `hilarious-horizon/src/config/site.ts` |
| Affiliate links | `hilarious-horizon/src/data/partners.ts` |

Paste an affiliate link once and every mention of that company uses it, with a "Paid link" label.
AdSense also needs a consent message for visitors from Europe and the UK. Set it up in AdSense under
Privacy & messaging.

## Publishing a Guide

Guides are neutral reference pieces. Essays are personal. Add `content/guides/<slug>.md`:

```yaml
---
title: "Your guide title"
description: "One or two sentences, also used by search engines."
topic: insurance # insurance | borrowing | saving | business
checked: 2026-12-29 # the day you last checked the facts, shown to readers
calculator: term-cover # optional, an id from src/data/calculators.ts
partners: [policybazaar] # optional, ids from src/data/partners.ts
sources: # optional
  - label: "IRDAI: health insurance"
    url: https://irdai.gov.in/health-dept
---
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
