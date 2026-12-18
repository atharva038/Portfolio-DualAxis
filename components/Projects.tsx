'use client';

import Image from 'next/image';
import { ArrowUpRight, MousePointer2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PROJECTS } from '@/lib/work';
import s from '@/components/site.module.css';

export default function Projects() {
  const { language, t } = useLanguage();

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
            <li key={project.id} className={`${s.workRow} ${s.reveal}`}>
              <div>
                <p className={s.workTag}>{project.tag[language]}</p>
                <h3 className={s.workTitle}>{project.fullName[language]}</h3>
                <p className={s.workText}>{project.summary[language]}</p>
                <div className={s.workMeta}>
                  {project.stat && <span className={s.workStat}>{project.stat[language]}</span>}
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className={s.textLink}>
                    {t.projects.liveProject}
                    <ArrowUpRight className={s.btnIcon} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={s.workShot}
                aria-label={`${project.fullName[language]}, ${project.domain}`}
                tabIndex={-1}
              >
                <Image
                  src={project.shot.src}
                  alt=""
                  width={project.shot.width}
                  height={project.shot.height}
                  sizes="(max-width: 860px) 92vw, 44rem"
                />
                {project.shot.height > project.shot.width && (
                  <span className={s.workShotHint} aria-hidden="true">
                    <MousePointer2 />
                    {t.projects.scrollHint}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
