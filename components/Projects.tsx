'use client';

import { useLanguage } from '@/context/LanguageContext';
import WorkRow from '@/components/WorkRow';
import { PROJECTS } from '@/lib/work';
import s from '@/components/site.module.css';

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="work" className={s.section} aria-labelledby="work-title">
      <div className={s.container}>
        <div className={`${s.head} ${s.reveal}`}>
          <h2 id="work-title" className={s.h2}>
            {t.projects.heading} {t.projects.headingAccent}
          </h2>
          <p className={s.lede}>{t.projects.subheading}</p>
        </div>

        <ul className={s.workList}>
          {PROJECTS.map((project) => (
            <WorkRow key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </section>
  );
}
