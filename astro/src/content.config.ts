import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from 'astro/zod';

import { HeroTheme } from "@lib/hero-image";


const atotw = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/atotw" }),
  schema: z.object({
    title: z.string(),
    published: z.date(),
    summary: z.string(),
    who: z.string(),
    benefits: z.string(),
    tags: z.array(z.string()),
    theme: z.enum(HeroTheme).optional().default(HeroTheme.notes),
  }),
});

const blogs = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/blogs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    published: z.date(),
    image: z.string().optional(),
    author: reference("staff"),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/courses" }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    order: z.int().positive(),
    cost: z.int().nonnegative(),
  }),
});

const markdown = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/markdown" }),
});

const navigation = defineCollection({
  loader: glob({ pattern: "**/[^_]*.json", base: "./src/content/navigation" }),
  schema: z.object({
    "name": z.string(),
    "fullName": z.string().optional(),
    "groups": z.array(
      z.object({
        name: z.string(),
        branded: z.boolean().default(false),
        href: z.string(),
        external: z.boolean().default(false),
        icon: z.string().optional(),
        iconCls: z.string().optional(),
      }).array(),
    )
  }).transform((data) => ({
    ...data,
    fullName: data.fullName || data.name,
  })),
});

const policies = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/policies",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(["staff", "user"]),
    link: z.url().optional(),
    updated: z.date().optional(),
  }),
});

const collaborators = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.json",
    base: "./src/content/collaborators",
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      logo: image(),
      href: z.url(),
      tags: z.array(z.string()),
    }),
});

const daf = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/daf" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(99999),
  }),
});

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

const escapeRoomThemes = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/escape-room/themes",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      format: z.enum(["kit", "virtual"]).default("kit"),
      panelDetails: z.array(z.string()),
      availability: z.string(),
      link: z.string().url().optional(),
      image: image(),
      alt: z.string().optional(),
      buttonText: z.string(),
      buttonLabel: z.string(),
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

const podcastShows = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/podcasts/shows",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      host: reference("staff"),
      image: image(),
      links: z
        .object({
          applePodcasts: z.url(),
          podcastIndex: z.url(),
          spotify: z.url(),
          youtube: z.url(),
        })
        .partial()
        .optional(),
    }),
})

const nameSchema = z.object({
  first: z.string(),
  middle: z.string().optional(),
  last: z.string().optional(),
});

const staff = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/staff" }),
  schema: ({ image }) =>
    z.object({
      name: nameSchema,
      cited: nameSchema.optional(),
      photo: z
        .object({
          image: image(),
          alt: z.string().optional(),
        })
        .prefault({
          // @ts-ignore: Match string of default image
          image: "/src/images/staff/Ta11yCat.png",
          alt: "The Tally Cat has claimed this spot.",
        }),
      current: z.boolean().default(true),
      roles: z
        .object({
          default: z.string(),
          board: z.string(),
          communications: z.string(),
          content: z.string(),
          day_in_the_life: z.string(),
          development: z.string(),
          escape_room: z.string(),
          evaluations: z.string(),
          globa11y: z.string(),
          podcasts: z.string(),
          leadership: z.string(),
          loca11y: z.string(),
          support: z.string(),
          ux: z.string(),
        })
        .partial(),
      links: z
        .object({
          email: z.email(),
          facebook: z.url(),
          instagram: z.url(),
          linkedin: z.url(),
          mastodon: z.url(),
          threads: z.url(),
          twitter: z.url(),
          website: z.url(),
        })
        .partial()
        .optional(),
    }),
});

const recruiting = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/recruiting",
  }),
  schema: z.object({
    name: z.string(),
  }),
});

const teams = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/teams" }),
  schema: z.object({
    name: z.string(),
    branded: z.boolean().default(false),
    recruiting: reference("recruiting").optional(),
    order: z.number().default(99999),
    management: z.boolean().default(false),
  }),
});

const quotes = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/quotes" }),
  schema: z.object({
    quotee: z.string().optional(),
  }),
});

const testimonials = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/testimonials",
  }),
  schema: z.object({
    staff: reference("staff").optional(),
    person: z
      .object({
        name: z.string(),
        title: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = {
  atotw,
  blogs,
  collaborators,
  courses,
  daf,
  // escapeRoomKits,
  escapeRoomThemes,
  markdown,
  navigation,
  podcastShows,
  quotes,
  policies,
  recruiting,
  staff,
  teams,
  testimonials,
};
