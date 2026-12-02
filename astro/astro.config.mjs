import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import styleGuide from "./style-guide/register.js";

import icon from "astro-icon";
import mdx from "@astrojs/mdx";
import netlify from '@astrojs/netlify';
import robotsTxt from "astro-robots-txt";
import sitemap from "@astrojs/sitemap";

const botsToDisallow = [
  "anthropic-ai",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "ClaudeBot",
  "Claude-Web",
  "cohere-ai",
  "Diffbot",
  "FacebookBot",
  "Google-Extended",
  "GPTBot",
  "Meta-ExternalAgent",
  "omgili",
  "Timpibot",
];

export default defineConfig({
  site: "https://accessiblecommunity.org",
  adapter: netlify(),

  server: {
    host: true,
  },

  compressHTML: true,
  redirects: {
    "/daf/overview/": "/daf/",
    // Move old services URLs to new ones.
    "/services/escape-room": "/escape-room/",
    "/services/evaluations": "/evaluations/",
    "/services/globa11y/": "/globa11y/",
    "/services/mutua11y/": "/mutua11y/",
    "/services/tip-of-the-week": "/tips/",
    // Redirect to Github projects
    "/fixable": "https://accessiblecommunity.github.io/fixable/",
    "/useable": "https://accessiblecommunity.github.io/useable/",
  },

  vite: {
    ssr: {
      noExternal: ["bootstrap"],
    },
  },

  markdown: {
    processor: unified(),
  },
  integrations: [
    mdx({ processor: unified(), }),
    styleGuide(),
    icon({
      include: {
        // Bootstrap Icons
        bi: [
          // Navigation
          'arrow-down-square', 'arrow-up-right-square', 'list', 'printer-fill',
          // Contact Info
          'envelope-at-fill', 'telephone-fill', 'geo-alt-fill',
          // Social Media
          'facebook', 'instagram', 'linkedin', 'rss-fill', 'tiktok', 'globe', 'mastodon', 'twitter',
          // Descriptive
          'bag-fill', 'file-earmark-text-fill', 'gift-fill', 'palette-fill', 'pencil-fill', 'people-fill', 'person-fill', 'puzzle-fill', 'stopwatch-fill', 'tools', 'universal-access-circle',
        ],
        // CoreUI Brands
        cib: [
          // Social Media
          'facebook', 'instagram', 'linkedin', 'mastodon', 'twitter',
          // Streaming
          'apple-podcasts', 'spotify', 'youtube',
          // Payment
          "cc-paypal", "cc-stripe", "paypal", "stripe",
        ],
        'simple-icons': [
          // Streaming
          'podcastindex'
        ],
      }
    }),
    sitemap({
      filter: (page) => {
        return !page.endsWith('/commitment-form/') && !page.endsWith('fixable/') && !page.endsWith('tips/archive/');
      },
    }),
    robotsTxt({
      sitemap: true,
      policy: [
        ...botsToDisallow.map((userAgent) => ({
          userAgent,
          disallow: ['/'],
        })),
        {
          userAgent: '*',
          disallow: ['/fixable/', '/tips/archive/'],
        },
        {
          userAgent: '*',
          allow: ['/'],
        },
      ]
    })
  ],
});
