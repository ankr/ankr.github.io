import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const link = z.object({
  label: z.string(),
  href: z.url(),
});

/**
 * Projects shown on the front page. Each project is a Markdown file in
 * `src/content/projects/`: frontmatter holds the metadata, the body is the
 * description.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** Short label above the title, e.g. "GitHub Action". */
    kind: z.string(),
    /** Lower comes first. */
    order: z.number(),
    /** Featured projects get a full card; the rest go in the compact list. */
    featured: z.boolean().default(false),
    /** One-liner, used in the compact list. */
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    links: z.array(link).min(1),
    snippet: z
      .object({
        lang: z.string(),
        /** Shown in the code window title bar. */
        file: z.string().optional(),
        code: z.string(),
      })
      .optional(),
  }),
});

export const collections = { projects };
