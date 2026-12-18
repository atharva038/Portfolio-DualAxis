'use client';

import Image from 'next/image';
import { ArrowUpRight, MousePointer2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { Project } from '@/lib/work';
import s from '@/components/site.module.css';

/** One client project: the story on one side, its full-page screenshot on the other. */
export default function WorkRow({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const { language, t } = useLanguage();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <li className={`${s.workRow} ${s.reveal}`}>
      <div>
        <p className={s.workTag}>{project.tag[language]}</p>
        <Heading className={s.workTitle}>{project.fullName[language]}</Heading>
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
  );
}
