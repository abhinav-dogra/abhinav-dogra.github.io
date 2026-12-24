import { z } from 'astro/zod';

/** A month, written YYYY-MM, or the word "present". */
export const Month = z.union([z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM'), z.literal('present')]);
export const Period = z.object({ start: Month, end: Month.optional() });
export type Period = z.infer<typeof Period>;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parts = (m: string) => {
  const [y, mo] = m.split('-');
  return { year: y, month: MONTHS[Number(mo) - 1] };
};

/** "Feb to Apr 2026", "Aug 2025 to Jan 2026", "Jun 2025", "2024 to present". */
export function formatPeriod({ start, end }: Period): string {
  if (start === 'present') return 'Present';
  const a = parts(start);
  if (!end || end === start) return `${a.month} ${a.year}`;
  if (end === 'present') return `${a.month} ${a.year} to present`;
  const b = parts(end);
  if (a.year === b.year) return `${a.month} to ${b.month} ${a.year}`;
  return `${a.month} ${a.year} to ${b.month} ${b.year}`;
}

/** "2026", or "2025–2026" when a period spans two years. */
export function formatYears({ start, end }: Period): string {
  if (start === 'present') return '';
  const a = start.slice(0, 4);
  if (!end || end === 'present') return end === 'present' ? `${a}–present` : a;
  const b = end.slice(0, 4);
  return a === b ? a : `${a}–${b}`;
}

/** For machine-readable <time> elements. */
export function isoMonth(m: string): string | undefined {
  return m === 'present' ? undefined : m;
}
