// This file tells Astro what a "project" looks like.
// Every Markdown file in src/content/projects/ becomes one project card on the
// homepage AND its own page at /projects/<file-name>.
//
// You normally don't need to touch this file. If you add a new field to your
// project files and Astro complains, this is where you'd add it.

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // One or two sentences shown on the homepage card.
    summary: z.string(),
    // Path to an image inside the /public folder, e.g. "/images/projects/robottle.png"
    cover: z.string(),
    coverAlt: z.string().optional(),
    // Lower numbers are shown first on the homepage.
    order: z.number().default(100),
    // Shown as a "Featured" label on the card.
    featured: z.boolean().default(false),
    year: z.string().optional(),
    role: z.string().optional(),
    team: z.string().optional(),
    duration: z.string().optional(),
    tools: z.array(z.string()).default([]),
    // The ID at the end of a YouTube link (youtube.com/watch?v=THIS_PART)
    youtube: z.string().optional(),
    // Buttons shown on the card and the project page.
    links: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .default([]),
    // Pictures shown side by side in a "Gallery" section at the end of the project page.
    // Paths point inside the /public folder, e.g. "/images/projects/robottle-1.png"
    gallery: z
      .array(z.object({ src: z.string(), alt: z.string().optional() }))
      .default([]),
    // Set to true to hide a project without deleting it.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
