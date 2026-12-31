import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    slugKey: z.string(),
    locale: z.enum(['en', 'zh']),
    order: z.number(),
    title: z.string(),
    tagline: z.string(),
    category: z.string(),
    year: z.string(),
    status: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    domainPreview: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    slugKey: z.string(),
    locale: z.enum(['en', 'zh']),
    title: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    tags: z.array(z.string()),
    readingMinutes: z.number(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
