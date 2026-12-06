// The weekly posts: one Markdown file each in src/content/posts/. The file name is the URL: posts/<file>/.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    /** A draft shows in `npm run dev` and is never built in production. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
