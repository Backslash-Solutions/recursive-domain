/*
  Ruled slabs.

  Every line is a straight ruling of a hyperbolic paraboloid. Each surface is
  swept by a segment that starts on one directrix, passes the shared point P,
  and runs out along a second directrix turned about the surface's own axis.
  Near surfaces hide far ones, and each line swells and thins with the gap to
  its neighbours, as an engraved line does. Nothing here is random.
*/
export type Vec = [number, number, number];

export interface SlabSpec {
  kind: 'slabs';
  form: { count: number; angle: number; spread: number; reach: number; depth: number; tilt: number; width: number; turn: number; turnStep: number; gather: number; throw: number };
  view: { x: number; y: number; yaw: number; pitch: number; scale: number; distance: number };
  ink: { min: number; max: number; k: number; edge: number };
  lines: (css: number) => number;
  /** Keep every surface whole and draw a square boundary around it, this far in from the edge. */
  frame?: number;
}

const PAPER = '#F5F3EC', INK = '#0B0B0B', DEG = Math.PI / 180;

function rotate(v: Vec, axis: Vec, t: number): Vec {
  const l = Math.hypot(...axis), [x, y, z] = [axis[0] / l, axis[1] / l, axis[2] / l];
  const c = Math.cos(t), s = Math.sin(t), d = (v[0] * x + v[1] * y + v[2] * z) * (1 - c);
  return [
    v[0] * c + (y * v[2] - z * v[1]) * s + x * d,
    v[1] * c + (z * v[0] - x * v[2]) * s + y * d,
    v[2] * c + (x * v[1] - y * v[0]) * s + z * d,
  ];
}

interface Sheet { A: Vec[]; B: Vec[]; M: Vec[] }

function sheets(f: SlabSpec['form'], n: number): Sheet[] {
  return Array.from({ length: f.count }, (_, i) => {
    const s = (i / (f.count - 1)) * 2 - 1, a = (f.angle + s * f.spread) * DEG;
    const dir: Vec = [-Math.cos(a) * f.reach, -Math.sin(a) * f.reach, f.depth * s];
    const tilt = f.tilt + 0.1 * s;
    const w: Vec = [-Math.sin(a) * tilt, Math.cos(a) * tilt, f.width];
    const w2 = rotate(w, dir, (f.turn + f.turnStep * s) * DEG);
    const out: Sheet = { A: [], B: [], M: [] };
    for (let j = 0; j <= n; j++) {
      const t = Math.pow(j / n, 1 + f.gather) * 2 - 1; // rulings gather toward one edge and shade it
      const p = dir.map((d, k) => d + w[k] * t) as Vec;
      const q = dir.map((d, k) => (-d + w2[k] * t) * f.throw) as Vec;
      const e = q.map((v, k) => v - p[k]) as Vec;
      const m = -(p[0] * e[0] + p[1] * e[1] + p[2] * e[2]) / (e[0] ** 2 + e[1] ** 2 + e[2] ** 2);
      out.A.push(p); out.B.push(q); out.M.push(p.map((v, k) => v + e[k] * m) as Vec);
    }
    return out;
  });
}

/** Returns one drawing step per surface, so the work can be spread over several frames. */
export function slabSteps(spec: SlabSpec, css: number) {
  const all = sheets(spec.form, spec.lines(css)), last = all.length - 1, { view, ink } = spec;

  const camera = (dy: number, dp: number) => {
    const cy = Math.cos(view.yaw + dy), sy = Math.sin(view.yaw + dy), cp = Math.cos(view.pitch + dp), sp = Math.sin(view.pitch + dp);
    return (p: Vec): Vec => {
      const x = p[0] * cy + p[2] * sy, z0 = -p[0] * sy + p[2] * cy;
      const y = p[1] * cp - z0 * sp, z = p[1] * sp + z0 * cp, k = (view.distance / (view.distance + z) * view.scale * css) / 2;
      return [view.x * css + x * k, view.y * css - y * k, z];
    };
  };

  // Settled once, at rest, so nothing pops as the view drifts. Past P the
  // surfaces lie one on the next; the outer two are drawn in one piece.
  const rest = camera(0, 0);
  const depth = (s: Sheet) => s.A.reduce((z, p, j) => z + rest(p)[2] + rest(s.M[j])[2], 0);
  const order = all.map((s, i) => ({ i, side: 'A', z: depth(s) })).filter((o) => o.i > 0 && o.i < last).sort((a, b) => b.z - a.z)
    .concat(all.map((_, i) => ({ i, side: i === 0 || i === last ? 'AB' : 'B', z: 0 })));

  const weight = (s: number) => Math.max(ink.min, Math.min(ink.max, ink.k * Math.pow(s, 0.62))) / 2;
  const gap = (P: Vec[], Q: Vec[], j: number) => {
    const a = Math.max(0, j - 1), b = Math.min(P.length - 1, j + 1);
    const dx = Q[j][0] - P[j][0], dy = Q[j][1] - P[j][1], l = Math.hypot(dx, dy) || 1;
    return Math.abs((P[b][0] - P[a][0]) * dy - (P[b][1] - P[a][1]) * dx) / l / (b - a);
  };

  return (g: CanvasRenderingContext2D, drift: number) => {
    const cam = camera(0.022 * Math.sin(drift), 0.012 * Math.sin(drift * 2));
    const rule = (p: Vec, q: Vec, wp: number, wq: number) => {
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
      g.beginPath();
      g.moveTo(p[0] + nx * wp, p[1] + ny * wp); g.lineTo(q[0] + nx * wq, q[1] + ny * wq);
      g.lineTo(q[0] - nx * wq, q[1] - ny * wq); g.lineTo(p[0] - nx * wp, p[1] - ny * wp);
      g.fill();
    };
    return [
      () => {
        g.fillStyle = PAPER; g.fillRect(0, 0, css, css);
        if (spec.frame) { const m = spec.frame * css; g.strokeStyle = INK; g.lineWidth = 1.2; g.strokeRect(m, m, css - 2 * m, css - 2 * m); }
      },
      ...order.map((o) => () => {
        const s = all[o.i], C = s.M.map(cam), P = o.side === 'B' ? C : s.A.map(cam);
        // rulings run on past the far directrix until they have left the frame
        const far = s.B.map(cam);
        const Q = o.side === 'A' ? C : spec.frame ? far : far.map((q, j): Vec => [C[j][0] + (q[0] - C[j][0]) * 2.4, C[j][1] + (q[1] - C[j][1]) * 2.4, 0]);
        const n = P.length - 1;
        const line = (j: number) => {
          g.fillStyle = INK;
          if (o.side === 'AB') {
            const c = weight(gap(C, Q, j));
            rule(P[j], C[j], weight(gap(P, Q, j)), c); rule(C[j], Q[j], c, weight(gap(Q, P, j)));
          } else rule(P[j], Q[j], weight(gap(P, Q, j)), weight(gap(Q, P, j)));
        };
        for (let j = 1; j <= n; j++) {
          g.fillStyle = PAPER; g.beginPath();
          g.moveTo(P[j - 1][0], P[j - 1][1]); g.lineTo(P[j][0], P[j][1]); g.lineTo(Q[j][0], Q[j][1]); g.lineTo(Q[j - 1][0], Q[j - 1][1]);
          g.fill();
          line(j - 1);
        }
        line(n);
        // the straight edges the rulings start from and end on
        g.strokeStyle = INK; g.lineWidth = ink.edge; g.beginPath();
        if (o.side !== 'B') { g.moveTo(P[0][0], P[0][1]); g.lineTo(P[n][0], P[n][1]); }
        if (o.side !== 'A' && spec.frame) { g.moveTo(Q[0][0], Q[0][1]); g.lineTo(Q[n][0], Q[n][1]); }
        g.stroke();
      }),
    ];
  };
}
