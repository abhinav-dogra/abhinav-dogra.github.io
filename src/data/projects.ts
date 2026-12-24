import { z } from 'astro/zod';

/*
 * The main projects. Order here is the order on the page:
 * 1st full width, 2nd and 3rd side by side, 4th full width, and any more
 * continue the same pattern. Each one gets its own page at /work/<slug>/.
 *
 * Images: put files in src/assets/work/ named after `image`.
 *   <image>-real.png|jpg|webp   a real screenshot or figure (preferred, shown in a frame)
 *   <image>.png|jpg|webp        a cover illustration (fills the frame)
 * With no file, a flat cover with the title is drawn instead. Adding a file needs no code change.
 */

import { ProjectSchema, type Project } from './project-schema';

export type { Project };

export const projects: Project[] = z.array(ProjectSchema).parse([
  {
    slug: 'muksb',
    title: 'MUKSB: game-theoretic machine unlearning',
    shortTitle: 'MUKSB',
    summary: 'A way to make a model forget chosen concepts while keeping everything else.',
    period: { start: '2026-02', end: '2026-04' },
    image: 'muksb',
    coverAlt:
      'Woven silk on claret: a network of nodes with small picture tiles around it. The bird tile is being unthreaded and pulled away while the others stay in place.',
    cover: { background: '#5a2229', text: '#f8eff0' },
    problem: 'Forgetting and keeping pull the model’s training in opposite directions.',
    whatIDid:
      'I treated the two goals as a bargaining problem, and used Kalai-Smorodinsky bargaining to settle the conflict between their gradients.',
    result:
      'MUKSB reached 100% unlearning accuracy on the text-to-image concepts tested, and zero nudity detections on Stable Diffusion, outperforming the baseline models.',
  },
  {
    slug: 'slang-detection',
    title: 'Quantum-inspired attention for slang detection',
    shortTitle: 'Slang detection',
    summary: 'Spotting slang whose meaning shifts with context.',
    period: { start: '2025-08', end: '2026-01' },
    image: 'slang-detection',
    coverAlt:
      'Woven silk on slate blue: two speech bubbles joined by six gold circuit lines. The star in the left bubble is blue, the same star in the right one is orange.',
    cover: { background: '#3d434d', text: '#f2f4f7' },
    problem: 'The meaning of slang shifts with context, which makes it hard to spot.',
    whatIDid: 'I built a hybrid of BERT/RoBERTa and a 6-qubit variational circuit, and processed 18.7k samples.',
    result:
      'The model reached 87.8% accuracy and 97% precision, ahead of classical baselines. I deployed it as a Streamlit app.',
    tools: ['BERT', 'RoBERTa', 'Variational quantum circuit', 'Streamlit'],
  },
  {
    slug: 'llamalens',
    title: 'LlamaLens',
    summary: 'A local LLM that analyses your data.',
    period: { start: '2024-04', end: '2024-10' },
    image: 'llamalens',
    coverAlt:
      'Woven silk on deep green: a table of coloured cells flows into a laptop and comes out as charts, with a llama beside it, all inside one gold outline.',
    cover: { background: '#252e27', text: '#f2f5f1' },
    whatIDid:
      'I built a local LLM that works on uploaded datasets. It runs analysis and machine learning, draws charts, and lets people download the plots and results.',
  },
  {
    slug: 'sentimentiq',
    title: 'SentimentIQ',
    summary: 'Real-time sentiment analysis for customer calls.',
    period: { start: '2024-04', end: '2024-10' },
    image: 'sentimentiq',
    coverAlt:
      'Woven silk on plum: a headset sends out a sound wave that shifts from blue to coral, under three round faces going from calm to upset.',
    cover: { background: '#4a1d2a', text: '#f7eef1' },
    whatIDid:
      'I built a tool that takes live speech, MP3 files or text, detects customer emotion, and pulls out key nouns and industry terms. It is designed for BPO teams.',
  },
]);

import { more } from './more';

/** Every project that has its own page: the main ones, then the smaller ones on show. */
export const allProjects: Project[] = [...projects, ...more.filter((m) => m.show)];

const slugs = new Set<string>();
for (const p of [...projects, ...more]) {
  if (slugs.has(p.slug)) throw new Error(`Duplicate project slug: ${p.slug}`);
  slugs.add(p.slug);
}
