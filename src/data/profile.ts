import { z } from 'astro/zod';

/** Who the site is about, and how to reach him. Checked at build time. */
const Link = z.object({ label: z.string().min(1), url: z.url() });

const Profile = z.object({
  name: z.string().min(1),
  /** The statement under the name in the introduction. */
  statement: z.string().min(1),
  /** The grey line under the statement. */
  standfirst: z.string().min(1),
  email: z.email(),
  /** Current job title, for structured data. */
  jobTitle: z.string().min(1),
  /** Used for search results and link previews. Keep under 160 characters. */
  description: z.string().max(160),
  about: z.string().min(1),
  /** Profile links, in the order they appear. */
  links: z.array(Link).min(1),
});

export type Profile = z.infer<typeof Profile>;

export const profile: Profile = Profile.parse({
  name: 'Abhinav Dogra',
  statement:
    'I work in AI: large language models for post-quantum cryptography security, federated learning and federated unlearning.',
  standfirst: 'Project Associate-I on a MeitY cybersecurity project. M.Tech (Research) student, IIT\u00a0Mandi.',
  email: 'abhinav.dogra001@gmail.com',
  jobTitle: 'Project Associate-I',
  description:
    'Abhinav Dogra works in AI: LLMs for post-quantum cryptography security, federated learning and unlearning. M.Tech (Research) student, IIT Mandi.',
  about:
    'I work on AI, large language models and data science. I co-founded a marketing technology company, led its data and IT team, and have built local LLM tools for data analysis and speech sentiment. I now work as a Project Associate-I on a MeitY-funded cybersecurity project, and I am an M.Tech (Research) student in post-quantum cryptography at IIT Mandi. My recent projects are on machine unlearning and quantum-inspired language models.',
  links: [
    { label: 'GitHub', url: 'https://github.com/Anshuldogra001' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/abhinav-dogra0/' },
    { label: 'Kaggle', url: 'https://www.kaggle.com/abhinavdogra002' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/Dogra_Abhinav/' },
  ],
});
