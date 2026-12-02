/**
 * Case studies: src/content/work/<slug>.md (slug matches src/data/projects.ts).
 * Structure: problem → approach → result, my part vs team, challenges, what I'd do differently.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    period: z.string().optional(),
    stack: z.array(z.string()),
    problem: z.string(),
    approach: z.array(z.string()),
    results: z.array(z.object({ value: z.string(), label: z.string() })),
    mine: z.array(z.string()),
    team: z.array(z.string()),
    challenges: z.array(z.object({ title: z.string(), text: z.string() })),
    differently: z.string(),
    github: z.string().url().optional(),
  }),
});

export const collections = { work };
