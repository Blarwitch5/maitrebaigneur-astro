import { defineCollection, z } from "astro:content";
import { glob } from 'astro/loaders';


const poolsCollection = defineCollection({

  loader: glob({ pattern: "**/*.md", base: "./src/content/bassins" }),

  schema: ({image}) => z.object({
    metaTitle: z.string(),
    metaDesc: z.string(),
    title: z.string(),
    pool: z.object({
      name: z.string(),
      location: z.string(),
      /** Titre de la page, écrit pour se lire en phrase. À défaut : « Nos cours à » + location. */
      heading: z.string().optional(),
      desc: z.string(),
      facts: z
        .array(z.object({ label: z.string(), value: z.string() }))
        .optional(),
      nearby: z
        .array(z.object({ town: z.string(), distance: z.string() }))
        .optional(),
      image: z.object({
        path: image(),
        alt: z.string(),
      }),
      address: z.string(),
      link: z.object({
        url: z.string(),
        text: z.string(),
      }),
      gallery: z
        .array(
          z.object({
            path: image(),
            alt: z.string(),
          })
        )
        .default([]),
    }),
  }),
});

export const collections = {
  bassins: poolsCollection,
};
