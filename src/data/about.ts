import { z } from 'astro/zod';
import { Month } from '../lib/dates';

/** Skills, education, certifications and practice profiles for the About section. */

const Skills = z.array(z.object({ group: z.string().min(1), items: z.array(z.string().min(1)).min(1) }));

const Education = z.array(
  z.object({
    degree: z.string().min(1),
    field: z.string().min(1),
    school: z.string().min(1),
    /** Shown as written, e.g. "2020 to 2024" or "Present". */
    when: z.string().min(1),
  }),
);

const Certifications = z.array(
  z.object({
    name: z.string().min(1),
    date: Month,
    /** Verification link, when there is one. */
    url: z.url().optional(),
  }),
);

/** One plain sentence each, with a link. The numbers are as of `asOf`. */
const Practice = z.object({
  asOf: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  entries: z.array(z.object({ site: z.string(), url: z.url(), sentence: z.string().min(1) })),
});

export const skills = Skills.parse([
  {
    group: 'Machine learning and AI',
    items: [
      'Large language models',
      'Computer vision',
      'Federated learning',
      'Federated unlearning',
      'PyTorch',
      'TensorFlow',
    ],
  },
  {
    group: 'Security and networks',
    items: ['Post-quantum cryptography', 'Scyther', 'Open5GS', 'Wireshark'],
  },
  { group: 'Data', items: ['Python', 'R', 'MySQL', 'Pandas', 'Microsoft Excel', 'Power BI'] },
  { group: 'Cloud and tools', items: ['AWS EC2', 'Oracle Database ML', 'RStudio', 'Linux'] },
]);

export const education = Education.parse([
  { degree: 'M.Tech (Research)', field: 'Post-quantum cryptography', school: 'IIT Mandi', when: 'Present' },
  {
    degree: 'B.Tech',
    field: 'Computer science and engineering (AI)',
    school: 'Dr. A.P.J. Abdul Kalam Technical University',
    when: '2020 to 2024',
  },
]);

export const certifications = Certifications.parse([
  { name: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional', date: '2025-07' },
  { name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', date: '2025-06' },
  { name: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate', date: '2025-06' },
]);

export const practice = Practice.parse({
  asOf: '2026-12-24',
  entries: [
    {
      site: 'Kaggle',
      url: 'https://www.kaggle.com/abhinavdogra002',
      sentence:
        'On Kaggle I am a Notebooks Expert with 6 bronze medals and 13 public notebooks, and placed 566th of 4,082 in Predicting Road Accident Risk and 961st of 4,142 in Predict Customer Churn.',
    },
    {
      site: 'LeetCode',
      url: 'https://leetcode.com/u/Dogra_Abhinav/',
      sentence:
        'On LeetCode I have solved 651 problems (421 easy, 203 medium, 27 hard), mostly in Python with 60 in MySQL, and earned the 100 Days Badge in 2023.',
    },
  ],
});
