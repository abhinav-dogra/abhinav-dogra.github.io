import { z } from 'astro/zod';
import { Period } from '../lib/dates';

/*
 * The shape of a project with its own page at /work/<slug>/. Used by the main projects
 * (projects.ts) and the smaller ones (more.ts).
 */

const Url = z.url();

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  /** Shorter title for tight places, such as the next-project link. */
  shortTitle: z.string().optional(),
  summary: z.string().min(1),
  /** Optional for smaller projects with no known date. */
  period: Period.optional(),
  image: z.string().regex(/^[a-z0-9-]+$/),
  /**
   * Where the main subject sits in the image, as a CSS object-position such as '50% 40%'.
   * Used when the frame crops the picture (16:9 or 4:3), so the subject is never cut out.
   */
  focus: z.string().default('50% 50%'),
  /** Alt text for a cover illustration, if one is added. */
  coverAlt: z.string().optional(),
  /** Alt text for a real screenshot or figure. Write it when the file is added. */
  realAlt: z.string().optional(),
  /** Colours for the drawn cover used when there is no image file. */
  cover: z.object({ background: z.string(), text: z.string() }),
  problem: z.string().optional(),
  whatIDid: z.string().min(1),
  result: z.string().optional(),
  tools: z.array(z.string()).default([]),
  links: z
    .object({
      code: Url.optional(),
      /** A Kaggle notebook. */
      notebook: Url.optional(),
      demo: Url.optional(),
      report: Url.optional(),
    })
    .default({}),
  /** More images for the project page, from src/assets/work/. */
  gallery: z.array(z.object({ image: z.string(), alt: z.string().min(1), caption: z.string().optional() })).default([]),
  /** A video: a file in public/ or a URL, with a title for screen readers. */
  video: z.object({ src: z.string(), title: z.string().min(1), poster: z.string().optional() }).optional(),
});

export type Project = z.infer<typeof ProjectSchema>;

