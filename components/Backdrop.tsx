'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import s from '@/components/site.module.css';

/*
 * Paper cubes piled at the page edge, as on the Codity preview. Each pile is
 * drawn from its own seed, fades towards the content, a few
 * cubes light up now and then, and cubes near the pointer catch the copper
 * accent (a lit copy masked to a circle around it). Decorative only.
 */

export type BackdropPlace = 'hero-left' | 'hero-right' | 'left' | 'right';

const COS = 0.866;
const SIN = 0.5;
const S = 22;

type V3 = readonly [number, number, number];
type Box = { x: number; y: number; z: number };

function xy([x, y, z]: V3): [number, number] {
  return [(x - y) * COS, (x + y) * SIN - z];
}

function poly(points: readonly V3[]): string {
  return points
    .map((v) => {
      const [a, b] = xy(v);
      return `${a.toFixed(1)},${b.toFixed(1)}`;
    })
    .join(' ');
}

/* Stable pseudo-random 0..99, so one seed always draws the same pile. */
function rnd(seed: number, a: number, b: number): number {
  let h = (a * 374761393 + b * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) % 100;
}

function hashText(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (Math.imul(h, 31) + text.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function pile(seed: number, dense: boolean): { boxes: Box[]; viewBox: string } {
  const cells: [number, number, number][] = [[0, 0, 0]];
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      if (i + j === 0) continue;
      const near = i + j;
      if (rnd(seed, i, j) >= (dense ? 95 - near * 13 : 72 - near * 10)) continue;
      cells.push([i, j, 0]);
      if (near <= 2 && rnd(seed, i + 20, j) < (dense ? 65 : 35)) {
        cells.push([i, j, 1]);
        if (near <= 1 && rnd(seed, i + 40, j) < 45) cells.push([i, j, 2]);
      }
    }
  }
  if (rnd(seed, 60, 0) < 60) cells.push([0, 0, 1]);

  const boxes = cells
    .sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[2] - b[2])
    .map(([i, j, k]) => ({ x: i * S, y: j * S, z: k * S }));

  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const b of boxes) {
    for (const p of [
      [b.x, b.y, b.z + S],
      [b.x + S, b.y, b.z],
      [b.x, b.y + S, b.z],
      [b.x + S, b.y + S, b.z],
    ] as const) {
      const [px, py] = xy(p);
      x0 = Math.min(x0, px);
      y0 = Math.min(y0, py);
      x1 = Math.max(x1, px);
      y1 = Math.max(y1, py);
    }
  }
  return { boxes, viewBox: `${x0 - 2} ${y0 - 2} ${x1 - x0 + 4} ${y1 - y0 + 4}` };
}

function Cube({ b }: { b: Box }) {
  const { x, y, z } = b;
  return (
    <>
      <polygon
        className={s.isoLeft}
        points={poly([
          [x, y + S, z],
          [x + S, y + S, z],
          [x + S, y + S, z + S],
          [x, y + S, z + S],
        ])}
      />
      <polygon
        className={s.isoRight}
        points={poly([
          [x + S, y, z],
          [x + S, y + S, z],
          [x + S, y + S, z + S],
          [x + S, y, z + S],
        ])}
      />
      <polygon
        className={s.isoTop}
        points={poly([
          [x, y, z + S],
          [x + S, y, z + S],
          [x + S, y + S, z + S],
          [x, y + S, z + S],
        ])}
      />
    </>
  );
}

export default function Backdrop({ place, shape = 'pile' }: { place: BackdropPlace; shape?: 'pile' | 'scatter' }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  /* Twinkle and pointer light run only while the pile is on screen. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { rootMargin: '80px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !live) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }, [live]);

  /* Each pile has its own seed, the same on server and client, so piles differ from one another. */
  const seed = hashText(id + place) % 1_000_003;
  const { boxes, viewBox } = pile(seed, shape === 'pile');

  return (
    <div ref={ref} className={s.backdrop} data-place={place} data-live={live} aria-hidden="true">
      <svg viewBox={viewBox} focusable="false">
        {boxes.map((b, n) =>
          rnd(seed, n, 77) < 20 ? (
            <g key={n} className={s.bdTwinkle} style={{ '--t': `${(n * 1.3) % 9}s` } as CSSProperties}>
              <Cube b={b} />
            </g>
          ) : (
            <g key={n}>
              <Cube b={b} />
            </g>
          ),
        )}
      </svg>
      <svg viewBox={viewBox} focusable="false" className={s.bdLit}>
        {boxes.map((b, n) => (
          <g key={n}>
            <Cube b={b} />
          </g>
        ))}
      </svg>
    </div>
  );
}
