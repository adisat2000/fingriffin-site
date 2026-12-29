import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { calculators } from './data/calculators';
import { partnerIds } from './data/partners';
import { topicIds } from './data/topics';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: '../content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum([
      'Investing',
      'Entrepreneurship',
      'Decision-Making',
      'Business Finance',
      'Lessons',
    ]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    readTime: z.string().optional(),
    /** Shown at the top of the essay. Needs public/images/<name>.jpg and <name>-share.jpg (1200x630). */
    image: z.object({ name: z.string(), alt: z.string() }).optional(),
    series: z.string().optional(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: '../content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.enum(topicIds),
    /** The day you last checked the facts. Shown to readers. */
    checked: z.coerce.date(),
    calculator: z.enum(calculators.map((c) => c.id) as [string, ...string[]]).optional(),
    partners: z.array(z.enum(partnerIds)).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, guides };
