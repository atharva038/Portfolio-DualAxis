'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import s from '@/components/site.module.css';

const DEVANAGARI = '०१२३४५६७८९';

/* Counts a figure such as "3,500+" or "३,५००+" up from zero once it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const devanagari = /[०-९]/.test(value);
    const digits = value.replace(/[०-९]/g, (d) => String(DEVANAGARI.indexOf(d))).replace(/\D/g, '');
    const target = Number(digits);
    const suffix = value.replace(/[\d०-९,]/g, '');
    if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const format = (n: number) => {
      const text = n.toLocaleString('en-IN') + suffix;
      return devanagari ? text.replace(/\d/g, (d) => DEVANAGARI[Number(d)]) : text;
    };

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setShown(format(Math.round(target * eased)));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <p ref={ref} className={s.proofValue} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </p>
  );
}

/** The two figures the site already carried, each tied to the client it came from. */
export default function Proof() {
  const { t } = useLanguage();

  const figures = [
    { value: t.hero.metrics.students, label: t.proof.studentsContext },
    { value: t.hero.metrics.devotees, label: t.proof.devoteesContext },
  ];

  return (
    <section className={`${s.section} ${s.sectionPlain}`} aria-label="Proof">
      <div className={s.container}>
        <div className={s.proof}>
          {figures.map((figure) => (
            <div key={figure.label} className={`${s.proofItem} ${s.reveal}`}>
              <CountUp key={figure.value} value={figure.value} />
              <p className={s.proofLabel}>{figure.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
