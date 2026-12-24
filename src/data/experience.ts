import { z } from 'astro/zod';
import { Period } from '../lib/dates';

/*
 * Jobs, newest first. Two or three short lines each.
 * `company` is optional, for roles where the host is not yet named.
 * `image` is a file name in src/assets/work/, shown beside the entry. Until the file exists, a flat box in
 * `cover` colours with the company name stands in, so every job has the same shape.
 */
const Job = z.object({
  role: z.string().min(1),
  company: z.string().optional(),
  /** A named project the role belongs to. */
  project: z.string().optional(),
  fundedBy: z.string().optional(),
  place: z.string().optional(),
  period: Period,
  lines: z.array(z.string().min(1)).min(1).max(3),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  /** Colours of the stand-in box, used while there is no image file. */
  cover: z.object({ background: z.string(), text: z.string() }).default({ background: '#2b3340', text: '#f2f4f7' }),
});

export type Job = z.infer<typeof Job>;

export const experience: Job[] = z.array(Job).parse([
  {
    role: 'Project Associate-I',
    project:
      'Automated System for Cybersecurity Policies, Assessments, Audits, Ranking and Incident Response (IR)',
    fundedBy: 'Ministry of Electronics and Information Technology (MeitY), Government of India',
    period: { start: '2026-02', end: 'present' },
    lines: [
      'Working on a MeitY-funded project to build an automated system for cybersecurity policies, assessments, audits, ranking and incident response.',
    ],
    image: 'current-cyber-audit',
    imageAlt:
      'A woven checklist board linked to four servers. One row has a warning sign, and a line from it leads to a server being repaired. Bars below rank them.',
  },
  {
    role: 'Co-founder',
    company: 'Reachify Innovations Pvt. Ltd.',
    place: 'Delhi',
    period: { start: '2023-12', end: '2025-07' },
    image: 'job-reachify',
    imageAlt: 'Illustration for marketing automation and audience analytics at Reachify.',
    cover: { background: '#2c2a4a', text: '#f2f1f8' },
    lines: [
      'Worked as data scientist and IT team lead on marketing automation and AI customer engagement tools.',
      'Led teams building data pipelines, performance analytics, and models for audience segmentation, campaign optimisation and churn prediction.',
      'Built prompt systems for AI-written marketing copy, set shared data and reporting standards, and mentored junior engineers.',
    ],
  },
  {
    role: 'AI/ML intern',
    company: 'Jindalx',
    place: 'Delhi',
    period: { start: '2024-04', end: '2024-10' },
    // LlamaLens and SentimentIQ were built in this role.
    image: 'llamalens',
    imageAlt: 'Woven silk on deep green: a table of coloured cells flows into a laptop and comes out as charts, with a llama beside it.',
    lines: [
      'Built custom local LLMs for data analysis and handled their research and development independently.',
      'Worked with other teams to turn business questions into machine learning and LLM solutions.',
    ],
  },
  {
    role: 'Software developer intern',
    company: 'GaoTek',
    place: 'Remote',
    period: { start: '2023-03', end: '2023-06' },
    image: 'job-gaotek',
    imageAlt: 'Illustration for software testing and optimisation at GaoTek.',
    cover: { background: '#24414a', text: '#eef5f6' },
    lines: ['Tested and optimised existing functions, wrote new ones, and documented the development process.'],
  },
  {
    role: 'Data analyst intern',
    company: 'Truely',
    place: 'Remote',
    period: { start: '2022-09', end: '2023-02' },
    image: 'job-truely',
    imageAlt: 'Illustration for dashboards and statistical analysis at Truely.',
    cover: { background: '#4b3a1f', text: '#f8f3ea' },
    lines: ['Built more than 30 dashboards, and carried out statistical analysis and reporting.'],
  },
]);
