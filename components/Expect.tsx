'use client';

import type { CSSProperties } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import s from '@/components/site.module.css';

export default function Expect() {
  const { t } = useLanguage();

  return (
    <section className={s.section} aria-labelledby="expect-title">
      <div className={s.container}>
        <div className={`${s.head} ${s.reveal}`}>
          <h2 id="expect-title" className={s.h2}>
            {t.expect.heading}
          </h2>
        </div>
        <ul className={s.expectList}>
          {t.expect.items.map((item, index) => (
            <li key={item} className={`${s.expectItem} ${s.reveal}`} style={{ '--i': index % 2 } as CSSProperties}>
              <CheckCircle2 aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
