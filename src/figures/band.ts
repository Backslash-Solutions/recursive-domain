/*
  A one-sided surface with a half twist.

  Take a closed curve E(t) and join every point to the point half way round,
  E(t + pi). The joining lines sweep out a Möbius band whose only edge is E.
  Here every line also passes through one point, so the band gathers there,
  folds through itself and opens again on the other side.
*/
type Pt = [number, number];

export interface BandSpec {
  kind: 'band';
  form: { fold: number; phase: number; lobe: number; base: number; axis: number; skew: number };
  x: number; y: number; scale: number;
  ink: number; edge: number;
  /** closest spacing allowed near the centre, and how far out a line may stop */
  room: number; cap: number;
  solid: boolean; point: number;
  /** extra points between rulings, to keep the edge smooth when lines are few */
  rim: number;
  lines: (css: number) => number;
}

const PAPER = '#F5F3EC', INK = '#0B0B0B', RED = '#963E2F', PI = Math.PI;

function ruling(f: BandSpec['form'], t: number) {
  const a = t + f.fold * Math.sin(2 * t + f.phase); // a(t + pi) = a(t) + pi: the half twist
  const r = (s: number) => { const c = Math.cos(s - f.axis); return f.base + Math.pow(Math.abs(c), f.lobe) * (1 + f.skew * c); };
  const ux = Math.cos(a), uy = Math.sin(a), r1 = r(t), r2 = r(t + PI);
  return { a, p: [ux * r1, uy * r1] as Pt, q: [-ux * r2, -uy * r2] as Pt };
}

// How many times line j survives when every second one is dropped.
function rank(j: number) { let r = 0; while (r < 6 && !(j & 1)) { j >>= 1; r++; } return r; }

export function drawBand(g: CanvasRenderingContext2D, css: number, spec: BandSpec) {
  const { form, ink } = spec, n = spec.lines(css), k = spec.scale * css, ox = spec.x * css, oy = spec.y * css;
  const at = (v: Pt): Pt => [ox + v[0] * k, oy - v[1] * k];
  const L = Array.from({ length: n + 1 }, (_, j) => {
    const t = (PI * j) / n, o = ruling(form, t);
    return { t, a: o.a, p: at(o.p), q: at(o.q), stop: 0 };
  });
  g.fillStyle = PAPER; g.fillRect(0, 0, css, css);

  type E = 'p' | 'q';
  const line = (e: E, o: (typeof L)[number], stop: number) => {
    const dx = ox - o[e][0], dy = oy - o[e][1], l = Math.hypot(dx, dy), m = Math.max(0, l - stop);
    if (m < 1) return;
    const x = o[e][0] + (dx / l) * m, y = o[e][1] + (dy / l) * m, w = ink / 2, v = stop > 0 ? w * 0.35 : w * 0.8, nx = -dy / l, ny = dx / l;
    g.fillStyle = INK; g.beginPath();
    g.moveTo(o[e][0] + nx * w, o[e][1] + ny * w); g.lineTo(x + nx * v, y + ny * v);
    g.lineTo(x - nx * v, y - ny * v); g.lineTo(o[e][0] - nx * w, o[e][1] - ny * w);
    g.fill();
  };
  g.lineCap = 'round';
  for (let j = 0; j < n; j++) {
    const a = L[j], b = L[j + 1], turn = Math.max(1e-4, Math.abs(b.a - a.a)), rk = rank(j + 1);
    if (rk < 5 && spec.room) b.stop = (Math.min(spec.room / turn, spec.cap * css) / 2 ** rk) * (1 + 0.35 * ((j * 0.618034) % 1));
    for (const e of ['p', 'q'] as E[]) {
      if (spec.solid) {
        g.fillStyle = PAPER; g.beginPath(); g.moveTo(...a[e]); g.lineTo(...b[e]); g.lineTo(ox, oy); g.fill();
      }
      g.strokeStyle = INK; g.lineWidth = spec.edge; g.beginPath(); g.moveTo(...a[e]);
      for (let i = 1; i < spec.rim; i++) g.lineTo(...at(ruling(form, a.t + ((b.t - a.t) * i) / spec.rim)[e]));
      g.lineTo(...b[e]); g.stroke();
      line(e, a, a.stop);
    }
  }
  line('p', L[n], 0); line('q', L[n], 0);
  if (spec.point) {
    for (const [r, c] of [[spec.point * 1.7, PAPER], [spec.point, RED]] as [number, string][]) { g.fillStyle = c; g.beginPath(); g.arc(ox, oy, r, 0, 7); g.fill(); }
  }
}
