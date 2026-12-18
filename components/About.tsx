'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Backdrop from '@/components/Backdrop';
import s from '@/components/site.module.css';

export default function About() {
  const { t, language } = useLanguage();

  const team = [
    {
      src: '/images/atharva.png',
      name: language === 'mr' ? 'अथर्व सचिन जोशी' : 'Atharva Sachin Joshi',
      role: t.about.teamAtharvaRole,
      position: 'center 22%',
    },
    {
      src: '/images/Ram.jpeg',
      name: language === 'mr' ? 'रामेश्वर माधव सरकाळे' : 'Rameshwar Madhav Sarkale',
      role: t.about.teamRameshwarRole,
      position: 'center 8%',
    },
  ];

  return (
    <section id="about" className={`${s.section} ${s.sectionAlt}`} aria-labelledby="about-title">
      <Backdrop place="left" />
      <div className={s.container}>
        <div className={s.aboutGrid}>
          <div>
            <h2 id="about-title" className={s.h2}>
              {t.about.titlePart1} {t.about.titlePart2} {t.about.titlePart3}.
            </h2>
            <div className={`${s.aboutText} ${s.reveal}`}>
              <p>{t.about.desc1}</p>
              <p>
                {t.about.desc2Part1} {t.about.desc2Part2}
              </p>
            </div>
          </div>

          <ul className={s.team} aria-label={t.about.teamLabel}>
            {team.map((member, index) => (
              <li key={member.name} className={s.reveal} style={{ '--i': index + 1 } as CSSProperties}>
                <figure className={s.member}>
                  <div className={s.memberPhoto}>
                    <Image
                      src={member.src}
                      alt={member.name}
                      fill
                      quality={90}
                      sizes="(max-width: 900px) 45vw, 340px"
                      style={{ objectFit: 'cover', objectPosition: member.position }}
                    />
                  </div>
                  <figcaption>
                    <p className={s.memberName}>{member.name}</p>
                    <p className={s.memberRole}>{member.role}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
