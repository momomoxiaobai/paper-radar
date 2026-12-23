import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  // Articles are kept at the collection root. The template's nested example and
  // release-note directories remain available as references, but are never
  // published as part of Paper Radar.
  loader: glob({ pattern: "[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      category: z.enum([
        "pretrain-eval",
        "posttrain-eval",
        "rl",
        "agent",
        "llm",
        "infra",
        "harness",
        "skill",
        "classic-algorithms",
        "foundation-models",
        "ml-classics",
        "training-methods",
        "bigtech-llm-news",
      ]),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
      paper: z
        .object({
          title: z.string(),
          venue: z.string().optional(),
          paperUrl: z.url(),
          pdfUrl: z.url(),
          codeUrl: z.url().optional(),
          datasetUrl: z.url().optional(),
          score: z.number().min(0).max(100).optional(),
          scoreNote: z.string().optional(),
        })
        .optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const LEARN_PATH = "src/content/learn";

const learn = defineCollection({
  loader: glob({ pattern: "[^_]*.{md,mdx}", base: `./${LEARN_PATH}` }),
  schema: z.object({
    lessonNumber: z.number().int().min(0),
    stage: z.string(),
    stageLabel: z.string(),
    title: z.string(),
    description: z.string(),
    pubDatetime: z.date(),
    modDatetime: z.date().optional().nullable(),
    readingTime: z.string().optional(),
    prerequisites: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    draft: z.boolean().optional(),
  }),
});

export const collections = { posts, pages, learn };
