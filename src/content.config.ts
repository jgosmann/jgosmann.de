import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  about: defineCollection({
    loader: glob({ base: "./src/content/about", pattern: "**/*.{md,mdx}" }),
    schema: ({ image }) =>
      z.object({
        background: z.optional(image()),
        backgroundClass: z.optional(z.string()),
        leadTitle: z.string(),
        title: z.string(),
      }),
  }),
  projects: defineCollection({
    loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
    schema: ({ image }) =>
      z.object({
        background: z.optional(image()),
        backgroundWidth: z.optional(z.number()),
        title: z.string(),
        github: z.optional(z.string()),
        extLinks: z.optional(
          z.array(
            z.object({
              title: z.optional(z.string()),
              url: z.string(),
            }),
          ),
        ),
      }),
  }),
  publications: defineCollection({
    loader: glob({
      base: "./src/content/publications",
      pattern: "**/*.{md,mdx}",
    }),
    schema: z.object({
      authors: z.array(z.string()),
      date: z.date(),
      journal: z.string(),
      pdfurl: z.optional(z.string()),
      exturl: z.optional(z.string()),
      title: z.string(),
    }),
  }),
};
