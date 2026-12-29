'use client';

import { useEffect } from 'react';

const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Fades each [data-page] block in as it arrives and out as it leaves, tied
 * directly to the scroll position. Scrolling itself is untouched, and without
 * JavaScript every block is simply visible. Nothing moves, so it also suits
 * visitors who ask for reduced motion.
 */
export function Fades() {
  useEffect(() => {
    const pages = [...document.querySelectorAll<HTMLElement>('[data-page]')];
    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = innerHeight, left = document.documentElement.scrollHeight - vh - scrollY;
      const boxes = pages.map((p) => p.getBoundingClientRect());
      pages.forEach((p, i) => {
        const { top, bottom, height } = boxes[i];
        // In: from the foot of the window to just past its middle. At the end of the page, whatever is showing is complete.
        const arrive = i === 0 ? 1 : Math.max(clamp((vh * 0.95 - top) / (vh * 0.4)), clamp(1 - left / (vh * 0.2)));
        // Out: a tall block goes as its end rises, a short one only once it nears the top.
        const from = Math.min(vh * 0.75, height + vh * 0.08);
        const leave = i === pages.length - 1 ? 1 : clamp((bottom - from * 0.3) / (from * 0.7));
        p.style.opacity = String(Math.round(arrive * leave * 1000) / 1000);
      });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    const sized = new ResizeObserver(ask); sized.observe(document.body);
    return () => {
      removeEventListener('scroll', ask); removeEventListener('resize', ask); sized.disconnect(); cancelAnimationFrame(raf);
      pages.forEach((p) => { p.style.opacity = ''; });
    };
  }, []);
  return null;
}
