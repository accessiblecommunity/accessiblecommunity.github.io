import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from 'astro/zod';


// const escapeRoomKits = defineCollection({
//   loader: glob({
//     pattern: "**/[^_]*.{md,mdx}",
//     base: "./src/content/escape-room/kits",
//   }),
//   schema: ({ image }) =>
//     z.object({
//       title: z.string(),
//       image: image(),
//       order: z.number().default(99999),
//     }),
// });

const themes = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/escape-room/themes",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      image: image(),
      alt: z.string().optional(),
      buttonText: z.string().optional().default("Learn more"),
      page: z.object({
        image: image(),
        theme: z.string().default("dark"),
      }),
      about: z
        .object({
          players: z.string().optional(),
          length: z.string().optional(),
          estimatedMaterialCost: z.number().optional(),
        })
        .default({}),
    }),
});

const faqs = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/escape-room/faq",
  }),
  schema: z.object({
    question: z.string(),
    order: z.int(),
  }),
});

export const collections = {
  escapeRoomFAQs: faqs,
  escapeRoomThemes: themes,
}