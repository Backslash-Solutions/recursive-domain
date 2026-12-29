'use client';

import { useEffect, useRef } from 'react';
import { drawBand } from '@/figures/band';
import { slabSteps } from '@/figures/slabs';
import { specs, type FigureName } from '@/figures/specs';

/** How far the viewpoint swings while the mouse is over the figure (radians), and how long one swing takes (ms). */
const SWING = 0.07, NOD = 0.03, PERIOD = 9000;

/**
 * A mathematical figure drawn on canvas. It is worked larger than the screen
 * and then reduced, so fine lines stay fine. With `lively`, it moves while a
 * mouse is over it and settles back to rest afterwards. Otherwise, on touch
 * screens and under reduced motion, it is simply a still picture.
 */
export function Plate({ name, label, lively = false }: { name: FigureName; label: string; lively?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, view = canvas.getContext('2d', { alpha: false })!;
    const proof = document.createElement('canvas'), g = proof.getContext('2d', { alpha: false })!;
    const half = document.createElement('canvas'), h = half.getContext('2d', { alpha: false })!;
    const spec = specs[name], still = matchMedia('(prefers-reduced-motion: reduce)');
    let size = 0, css = 0, steps: ReturnType<typeof slabSteps> | null = null;
    let over = false, amount = 0, phase = 0, last = 0, raf = 0, light = false, wait: ReturnType<typeof setTimeout>;

    // Reduced by exact halves: browsers differ on larger steps, and some leave ripples in fine lines.
    const draw = (scale: number, yaw = 0, pitch = 0) => {
      if (proof.width !== size * scale) proof.width = proof.height = size * scale;
      g.setTransform(proof.width / css, 0, 0, proof.width / css, 0, 0);
      if (steps) steps(g, yaw, pitch).forEach((s) => s()); else if (spec.kind === 'band') drawBand(g, css, spec);
      let from = proof;
      if (scale === 4) {
        if (half.width !== size * 2) half.width = half.height = size * 2;
        h.drawImage(proof, 0, 0, size * 2, size * 2);
        from = half;
      }
      view.drawImage(from, 0, 0, size, size);
    };
    const rest = () => draw(size <= 800 ? 4 : 2);
    const fit = () => {
      css = canvas.clientWidth;
      const px = Math.round(css * Math.min(3, devicePixelRatio || 1));
      if (!css || px === size) return;
      size = canvas.width = canvas.height = px;
      steps = spec.kind === 'slabs' ? slabSteps(spec, css) : null;
      rest();
    };

    // `amount` rises while the mouse is over the figure and falls when it leaves,
    // so movement starts gently and always ends on the resting view.
    const tick = (now: number) => {
      const dt = last ? Math.min(50, now - last) : 16;
      last = now;
      amount = Math.max(0, Math.min(1, amount + (over ? dt / 900 : -dt / 1100)));
      phase += (dt / PERIOD) * Math.PI * 2;
      if (!over && amount === 0) { raf = last = phase = 0; rest(); return; }
      const a = amount * amount * (3 - 2 * amount);
      const t = performance.now();
      draw(size <= 800 && !light ? 2 : 1, SWING * a * Math.sin(phase), NOD * a * Math.sin(phase * 2));
      if (performance.now() - t > 20) light = true; // a slower machine gets a lighter drawing while it moves
      raf = requestAnimationFrame(tick);
    };
    const enter = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || still.matches || !steps) return; over = true; if (!raf) raf = requestAnimationFrame(tick); };
    const leave = () => { over = false; };

    fit();
    const sized = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(fit, 80); });
    sized.observe(canvas);
    if (lively) { canvas.addEventListener('pointerenter', enter); canvas.addEventListener('pointerleave', leave); still.addEventListener('change', leave); }
    return () => {
      sized.disconnect(); clearTimeout(wait); cancelAnimationFrame(raf);
      canvas.removeEventListener('pointerenter', enter); canvas.removeEventListener('pointerleave', leave); still.removeEventListener('change', leave);
    };
  }, [name, lively]);

  return <canvas ref={ref} role="img" aria-label={label} className="plate-canvas" />;
}
