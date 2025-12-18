import { defineContentConfig, defineCollection, z } from "@nuxt/content";

const baseSchema = {
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    date: z.string(), // ISO date
    author: z.string(),
    tags: z.array(z.string()).default([]),
    status: z.enum(["draft", "published", "archived"]),
    cover: z.string(),
    lang: z.enum(["es", "en", "que"]),
};

export default defineContentConfig({
    collections: {
        blog: defineCollection({
            type: "page",
            source: "blog/**",
            schema: z.object({
                ...baseSchema,
                rawbody: z.string(),
            }),
        }),
        news: defineCollection({
            type: "page",
            source: "news/**",
            schema: z.object({
                ...baseSchema,
                rawbody: z.string(),
            }),
        }),
    },
});
