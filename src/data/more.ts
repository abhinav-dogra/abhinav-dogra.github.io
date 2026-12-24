import { z } from 'astro/zod';
import { ProjectSchema } from './project-schema';

/*
 * Smaller projects, shown as cards under "More projects", newest first.
 * Each gets its own page at /work/<slug>/, the same as a main project, with a link
 * to where the work lives (`links.notebook` for Kaggle, `links.code` for GitHub).
 * `show: false` keeps an entry in the file but off the site.
 *
 * The pages say only what is known for sure. Add `problem`, `result` and `tools`
 * as you write them up; each section appears by itself once it has text.
 */
const MoreSchema = ProjectSchema.extend({ show: z.boolean().default(true) });
export type MoreProject = z.infer<typeof MoreSchema>;

export const more: MoreProject[] = z.array(MoreSchema).parse([
  {
    slug: 'qsecai-website',
    title: 'QSecAI Lab website',
    summary: 'The website for the lab, built with Astro.',
    period: { start: '2026-12' },
    image: 'qsecai-website',
    coverAlt: 'A woven laptop showing a page of colour blocks, with signal arcs passing through a lattice to a mobile tower.',
    cover: { background: '#23253a', text: '#f1f1f7' },
    whatIDid: 'I built the website for the QSecAI Lab with Astro.',
    tools: ['Astro'],
    links: { code: 'https://github.com/Anshuldogra001/qsecailab' },
    // Waiting for the lab head's permission. See CONTENT-TODO.md.
    show: false,
  },
  {
    slug: 'medvision-ai',
    title: 'MedVision AI',
    summary: 'A medical imaging assistant prototype, for Google’s Gemma 3n Impact Challenge.',
    period: { start: '2025-07' },
    image: 'medvision-ai',
    coverAlt: 'A woven chest X-ray on a lightbox, with one area framed in gold and shown larger beside it.',
    cover: { background: '#34414a', text: '#f1f5f8' },
    whatIDid:
      'I built a prototype assistant for medical imaging analysis, and entered it in Google’s Gemma 3n Impact Challenge on Kaggle. The notebook with the full code is on Kaggle.',
    links: { notebook: 'https://www.kaggle.com/code/abhinavdogra002/ai-medvision-advanced-medical-imaging-analysis' },
  },
  {
    slug: 'ecovision-ai',
    title: 'EcoVision AI',
    summary: 'Offline plant identification and disease detection, built on Gemma 3n.',
    period: { start: '2025-06' },
    image: 'ecovision-ai',
    coverAlt: 'A woven phone held over a plant, its screen showing a leaf with one diseased spot circled in gold.',
    cover: { background: '#3a3f22', text: '#f4f5ec' },
    whatIDid:
      'I built a tool on Gemma 3n that identifies plants and detects plant disease, and works without an internet connection. It was entered in Google’s Gemma 3n Impact Challenge on Kaggle, where the notebook is published.',
    tools: ['Gemma 3n'],
    links: { notebook: 'https://www.kaggle.com/code/abhinavdogra002/ecovision-ai-democratizing-environmental' },
  },
  {
    slug: 'pothole-detection',
    title: 'Pothole detection',
    summary: 'A YOLOv8 model that finds potholes in road video.',
    period: { start: '2024-03' },
    image: 'pothole-detection',
    coverAlt: 'A woven road seen through a car windscreen, with three potholes each marked by a gold rectangle.',
    cover: { background: '#2e2c2b', text: '#f5f3f1' },
    whatIDid:
      'I used YOLOv8 to find potholes in road video. The repository holds the notebook, the model weights, and a script that runs detection on a test video and writes out the marked-up result.',
    tools: ['YOLOv8', 'Python', 'Jupyter'],
    links: { code: 'https://github.com/Anshuldogra001/yolo_v8_pothole_detection' },
  },
  {
    slug: 'fertinet-x2',
    title: 'FertiNet-X2',
    summary: 'A dual neural network architecture, built as a Kaggle notebook.',
    image: 'fertinet-x2',
    coverAlt: 'Woven rows of crops over layered soil, with two node networks rising from the soil to one healthy plant.',
    cover: { background: '#4e3417', text: '#f8f2ea' },
    whatIDid: 'I designed FertiNet-X2, a model that combines two neural networks, and published it as a notebook on Kaggle.',
    links: { notebook: 'https://www.kaggle.com/code/abhinavdogra002/fertinet-x2-dual-neural-architecture' },
  },
]);
