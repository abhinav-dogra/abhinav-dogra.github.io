import { z } from 'astro/zod';

/** The contact section. `image` is a file name in src/assets/work/, shown only when the file exists. */
const Contact = z.object({
  heading: z.string().min(1),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
});

export const contact = Contact.parse({
  heading: 'Let’s work together.',
  image: 'contact',
  imageAlt: '',
});
