import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string().max(50),
    summary: z.string().max(180),
    client: z.string(),
    year: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    /** A square mark in public/logos: the project's own, or the client's. */
    logo: z.string().startsWith("/logos/").optional(),
    /** The one number or phrase worth remembering. */
    figure: z.object({ value: z.string().max(12), label: z.string().max(60) }),
    /** What goes in, what happens, what comes out. */
    flow: z.array(z.string().max(40)).min(2).max(4).optional(),
    tags: z.array(z.string()).max(6),
    link: z.object({ label: z.string(), href: z.url() }).optional(),
    /** Screenshots of the real app, shown under the write-up. */
    shots: z.array(z.object({ src: image(), alt: z.string().max(200), caption: z.string().max(100) })).default([]),
    /** Set when the project has its own hand-built page. */
    page: z.string().startsWith("/").optional(),
  }),
});

/** Real "Mon YYYY" dates, because jobs are sorted by them. */
const month = z.string().regex(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}$/);

const experience = defineCollection({
  loader: file("src/data/experience.yaml"),
  schema: z.object({
    company: z.string(),
    location: z.string(),
    roles: z
      .array(
        z.object({
          title: z.string(),
          kind: z.enum(["Contract", "Part-time", "Internship"]).optional(),
          start: month,
          end: month.or(z.literal("Present")),
          points: z.array(z.string().max(180)).min(1),
        }),
      )
      .min(1),
    tags: z.array(z.string()),
    projects: z.array(reference("projects")).default([]),
  }),
});

const earlier = defineCollection({
  loader: file("src/data/earlier.yaml"),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    company: z.string(),
    dates: z.string(),
    note: z.string(),
  }),
});

const community = defineCollection({
  loader: file("src/data/community.yaml"),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    org: z.string(),
    year: z.string(),
    figure: z.string(),
    unit: z.string(),
    text: z.string(),
  }),
});

export const collections = { projects, experience, earlier, community };
