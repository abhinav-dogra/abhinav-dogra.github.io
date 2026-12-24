import { z } from 'astro/zod';
import { parse } from 'yaml';
import raw from './publications.yaml?raw';

/** Reads publications.yaml and checks every entry. An empty file gives an empty list. */
const Publication = z.object({
  title: z.string().min(1),
  authors: z.array(z.string().min(1)).min(1),
  venue: z.string().min(1),
  year: z.number().int().min(1990).max(2100),
  status: z.enum(['published', 'accepted', 'preprint']),
  doi: z.string().optional(),
  pdf: z.url().optional(),
  code: z.url().optional(),
});

export type Publication = z.infer<typeof Publication>;

export const publications: Publication[] = z.array(Publication).parse(parse(raw) ?? []);
