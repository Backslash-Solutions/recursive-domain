'use client';

import { useEffect, useRef } from 'react';
import { drawBand } from '@/figures/band';
import { slabSteps } from '@/figures/slabs';
import { specs, type FigureName } from '@/figures/specs';

/**
 * A mathematical figure drawn on canvas. It is worked larger than the screen
 * and then reduced, so fine lines stay fine. With `drift`, the viewpoint moves
 * about one degree over eighty seconds; it rests offscreen and under reduced motion.
 */
export function Plate({ name, label, drift = false, paused = false }: { name: FigureName; label: string; drift?: boolean; paused?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), hold = useRef(paused), resync = useRef(() => {});

  useEffect(() => {
    const canvas = ref.current!, view = canvas.getContext('2d', { alpha: false })!;
    const proof = document.createElement('canvas'), g = proof.getContext('2d', { alpha: false })!;
    const spec = specs[name], still = matchMedia('(prefers-reduced-motion: reduce)');
    let size = 0, css = 0, steps: ReturnType<typeof slabSteps> | null = null;
    let queue: (() => void)[] = [], elapsed = 0, last = 0, raf = 0, visible = false, wait: ReturnType<typeof setTimeout>;

    const fit = () => {
      css = canvas.clientWidth;
      const dpr = Math.min(3, devicePixelRatio || 1), px = Math.round(css * dpr);
      if (!css || px === size) return false;
      size = canvas.width = canvas.height = px;
      proof.width = proof.height = px * (px <= 800 ? 4 : 2);
      g.setTransform(proof.width / css, 0, 0, proof.width / css, 0, 0);
      steps = spec.kind === 'slabs' ? slabSteps(spec, css) : null;
      return true;
    };
    // Reduced by exact halves: browsers differ on larger steps, and some leave ripples in fine lines.
    const half = document.createElement('canvas'), h = half.getContext('2d', { alpha: false })!;
    const show = () => {
      let from = proof;
      if (proof.width === size * 4) {
        if (half.width !== size * 2) half.width = half.height = size * 2;
        h.drawImage(proof, 0, 0, size * 2, size * 2);
        from = half;
      }
      view.drawImage(from, 0, 0, size, size);
    };
    const draw = () => {
      if (steps) steps(g, 0).forEach((s) => s()); else if (spec.kind === 'band') drawBand(g, css, spec);
      show(); queue = [];
    };
    // Each new view is drawn a few milliseconds per frame and shown when whole.
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (last) elapsed += Math.min(64, now - last);
      last = now;
      if (!queue.length) queue = steps!(g, (elapsed / 80000) * Math.PI * 2);
      const t = performance.now();
      while (queue.length && performance.now() - t < 4) queue.shift()!();
      if (!queue.length) show();
    };
    const sync = () => {
      const run = drift && !hold.current && !!steps && visible && !still.matches && !document.hidden;
      if (run && !raf) { last = 0; raf = requestAnimationFrame(tick); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
      if (still.matches && elapsed) { elapsed = 0; draw(); }
    };

    resync.current = sync;
    if (fit()) draw();
    const seen = new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; sync(); });
    const sized = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { if (fit()) draw(); }, 80); });
    seen.observe(canvas); sized.observe(canvas);
    document.addEventListener('visibilitychange', sync); still.addEventListener('change', sync);
    return () => {
      seen.disconnect(); sized.disconnect(); clearTimeout(wait); cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', sync); still.removeEventListener('change', sync);
    };
  }, [name, drift]);

  useEffect(() => { hold.current = paused; resync.current(); }, [paused]);

  return <canvas ref={ref} role="img" aria-label={label} className="plate-canvas" />;
}
