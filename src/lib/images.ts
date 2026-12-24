import type { ImageMetadata } from 'astro';
import { projects } from '../data/projects';
import { more } from '../data/more';
import { experience } from '../data/experience';
import { contact } from '../data/contact';

/*
 * Finds images at build time, so adding a file needs no code change.
 * In src/assets/work/, a file named <name>-real.* (a real screenshot or figure)
 * wins over <name>.* (an illustration).
 */

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/work/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
});

const byBase = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const base = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  byBase.set(base, mod.default);
}

export interface FoundImage {
  src: ImageMetadata;
  /** True for a real screenshot or figure, false for an illustration. */
  real: boolean;
}

export function findImage(name: string | undefined): FoundImage | null {
  if (!name) return null;
  const real = byBase.get(`${name}-real`);
  if (real) return { src: real, real: true };
  const illustration = byBase.get(name);
  if (illustration) return { src: illustration, real: false };
  return null;
}

/** Responsive widths up to the file's own width. */
export function widthsFor(src: ImageMetadata, wanted = [320, 480, 720, 960, 1280, 1600, 2000, 2560]): number[] {
  const w = wanted.filter((x) => x <= src.width);
  return w.length ? w : [src.width];
}

/** True when any image shown on the site is an illustration, so the footer can say so. */
export function usesIllustrations(): boolean {
  const names = [
    ...projects.flatMap((p) => [p.image, ...p.gallery.map((g) => g.image)]),
    ...more.filter((m) => m.show).map((m) => m.image),
    ...experience.map((j) => j.image),
    contact.image,
  ];
  return names.some((n) => findImage(n)?.real === false);
}

const portraits = import.meta.glob<{ default: ImageMetadata }>('/src/assets/portrait.{jpg,jpeg,png,webp}', {
  eager: true,
});
export const portrait: ImageMetadata | null = Object.values(portraits)[0]?.default ?? null;
/** The portrait's path from the project root, for reading its pixels at build time. */
export const portraitPath: string | null = Object.keys(portraits)[0] ?? null;
