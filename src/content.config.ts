import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Projects shown on the front page. Each project is a Markdown file in
 * `src/content/projects/`: frontmatter holds the metadata, the body is the
 * description (including any code example).
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** e.g. "GitHub Action" */
    kind: z.string(),
    /** Lower comes first. */
    order: z.number(),
    /** Featured projects get their full description; the rest are listed by summary. */
    featured: z.boolean().default(false),
    /** One-liner, used in the "More on GitHub" list. */
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), href: z.url() })).min(1),
  }),
});

export const collections = { projects };
