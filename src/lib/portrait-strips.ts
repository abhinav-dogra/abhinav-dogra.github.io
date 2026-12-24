import sharp from 'sharp';
import { join } from 'node:path';

/*
 * The portrait breaks into horizontal strips at its edges, so it melts into the page.
 * At build time this reads the photo's own colours along each side (wall cream at the top,
 * T-shirt teal lower down) and lays out strips in those colours. Nothing runs in the browser.
 *
 * All sizes are percentages of the portrait frame, so the effect scales with it.
 */

export interface Strip {
  /** 'left' and 'right' run sideways out of the photo; 'top' and 'bottom' sit above and below it. */
  side: 'left' | 'right' | 'top' | 'bottom';
  /** Position across the frame: top edge for side strips, left edge for top/bottom strips (%). */
  at: number;
  /** Where the strip starts, measured from the photo's edge outward (%). Side strips start at the ragged edge. */
  from: number;
  /** Length outward (%) for side strips, or width (%) for top/bottom strips. */
  length: number;
  /** Thickness (% of frame height). */
  thickness: number;
  color: string;
}

export interface PortraitStrips {
  strips: Strip[];
  /** clip-path for the photo: its sides step in and out with the strips. */
  clip: string;
  /** The two colours of the photo, for a soft glow behind it. */
  wall: string;
  shirt: string;
}

const BANDS = 18;

/** A fixed sequence of "random" numbers, so every build draws the same strips. */
function seq(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const hex = (r: number, g: number, b: number) =>
  '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

export async function portraitStrips(
  path: string,
  /** The frame's width / height (4:5 on the site). */
  frameRatio = 4 / 5,
  /** Horizontal object-position of the photo, 0 to 1. */
  focusX = 0.5,
): Promise<PortraitStrips> {
  const { data, info } = await sharp(join(process.cwd(), path)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;

  // The part of the photo the frame shows (object-fit: cover).
  const photoRatio = w / h;
  let x0 = 0;
  let x1 = w;
  if (photoRatio > frameRatio) {
    const visible = h * frameRatio;
    x0 = (w - visible) * focusX;
    x1 = x0 + visible;
  }

  // Average colour of a block of the photo.
  const avg = (ax: number, ay: number, bx: number, by: number) => {
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = Math.floor(ay); y < Math.ceil(by); y++)
      for (let x = Math.floor(ax); x < Math.ceil(bx); x++) {
        const i = (y * w + x) * 3;
        r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
      }
    return [r / n, g / n, b / n] as const;
  };

  const edge = (x1 - x0) * 0.05;
  const band = h / BANDS;
  const rnd = seq(7);
  const strips: Strip[] = [];
  const leftInset: number[] = [];
  const rightInset: number[] = [];

  for (let i = 0; i < BANDS; i++) {
    const top = i * band;
    const bot = top + band;
    for (const side of ['left', 'right'] as const) {
      // Most bands step in a little; some stay flush. Long strips are rarer than short ones.
      const inset = rnd() < 0.35 ? 0 : 1 + rnd() * 6;
      (side === 'left' ? leftInset : rightInset).push(inset);
      if (rnd() < 0.3) continue; // leave gaps, so it reads as strips rather than a block
      const c = side === 'left' ? avg(x0, top, x0 + edge, bot) : avg(x1 - edge, top, x1, bot);
      strips.push({
        side,
        at: (i * 100) / BANDS + (100 / BANDS) * 0.18,
        from: inset,
        length: 6 + rnd() ** 1.6 * 38,
        thickness: (100 / BANDS) * (0.42 + rnd() * 0.4),
        color: hex(...c),
      });
    }
  }

  // A few strips above and below the photo, in the colour of its top and bottom rows.
  for (let k = 0; k < 3; k++) {
    const startX = 4 + rnd() * 46;
    const width = 18 + rnd() * 42;
    const ax = x0 + ((x1 - x0) * startX) / 100;
    const bx = Math.min(x1 - 1, x0 + ((x1 - x0) * (startX + width)) / 100);
    if (k < 2) {
      strips.push({ side: 'top', at: startX, from: 1.4 + k * 2.6, length: width, thickness: 1.1, color: hex(...avg(ax, 0, bx, band)) });
    } else {
      strips.push({ side: 'bottom', at: startX, from: 1.6, length: width + 20, thickness: 1.3, color: hex(...avg(ax, h - band, bx, h)) });
    }
  }

  // The photo's outline: down the left side, then up the right, stepping with each band.
  const pts: string[] = [];
  for (let i = 0; i < BANDS; i++) {
    const a = ((i * 100) / BANDS).toFixed(2);
    const b = (((i + 1) * 100) / BANDS).toFixed(2);
    pts.push(`${leftInset[i].toFixed(2)}% ${a}%`, `${leftInset[i].toFixed(2)}% ${b}%`);
  }
  for (let i = BANDS - 1; i >= 0; i--) {
    const a = (((i + 1) * 100) / BANDS).toFixed(2);
    const b = ((i * 100) / BANDS).toFixed(2);
    pts.push(`${(100 - rightInset[i]).toFixed(2)}% ${a}%`, `${(100 - rightInset[i]).toFixed(2)}% ${b}%`);
  }

  return {
    strips,
    clip: `polygon(${pts.join(', ')})`,
    wall: hex(...avg(x0, 0, x1, h * 0.25)),
    shirt: hex(...avg(x0, h * 0.8, x1, h)),
  };
}
