import type { BandSpec } from './band';
import type { SlabSpec } from './slabs';

const clamp = (lo: number, v: number, hi: number) => Math.max(lo, Math.min(hi, v));

const convergence: SlabSpec = {
  kind: 'slabs',
  form: { count: 11, angle: -19.3, spread: 51, reach: 1.05, depth: 0.637, tilt: 0.126, width: 0.591, turn: 180.5, turnStep: -46.6, gather: 0.62, throw: 1.3 },
  view: { x: 0.44, y: 0.56, yaw: 0.796, pitch: 0.456, scale: 1, distance: 4 },
  ink: { min: 0.2, max: 0.78, k: 0.36, edge: 0.45 },
  lines: (css) => Math.round(clamp(60, css * 0.135, 126)),
};

// The same slabs seen whole, inside a boundary nothing crosses: the figure for private ground.
const domain: SlabSpec = {
  ...convergence,
  frame: 0.06,
  form: { ...convergence.form, width: 0.5, turn: 200, turnStep: -80, throw: 1 },
  view: { ...convergence.view, x: 0.5, y: 0.495, scale: 0.58 },
  lines: (css) => Math.round(clamp(40, css * 0.1, 72)),
};

const form = { fold: 1.2, phase: -0.2, lobe: 0.9, base: 0.1, axis: 0.9, skew: 0.2 };
const band: BandSpec = { kind: 'band', form, x: 0.462, y: 0.57, scale: 0.395, ink: 0.66, edge: 0.95, room: 2.1, cap: 0.2, solid: true, point: 3.5, rim: 1, lines: (css) => Math.round(256 * clamp(0.6, css / 600, 1.2)) };

export const specs = {
  convergence,
  domain,
  // One band in three states: the frame, the first lines, the finished surface.
  first: { ...band, scale: 0.375, ink: 0.65, edge: 0.85, room: 0, cap: 0, solid: false, point: 0, rim: 24, lines: () => 14 } as BandSpec,
  second: { ...band, scale: 0.385, ink: 0.6, edge: 0.9, room: 1.8, cap: 0.14, point: 0, rim: 5, lines: () => 72 } as BandSpec,
  third: band,
};

export type FigureName = keyof typeof specs;
