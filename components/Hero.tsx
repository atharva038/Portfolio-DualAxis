'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, CheckCircle2, Radio, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import Backdrop from '@/components/Backdrop';
import { PROJECTS } from '@/lib/work';
import s from '@/components/site.module.css';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

const FEATURED = PROJECTS.filter((p) => p.featured);

export default function Hero() {
  const { t, language } = useLanguage();
  const [selectedWorkId, setSelectedWorkId] = useState<string>(FEATURED[0].id);
  /* The tabs advance on their own until the visitor picks one. */
  const [autoplay, setAutoplay] = useState(true);
  const activeWork = FEATURED.find((w) => w.id === selectedWorkId) ?? FEATURED[0];

  const advance = () => {
    const at = FEATURED.findIndex((w) => w.id === activeWork.id);
    setSelectedWorkId(FEATURED[(at + 1) % FEATURED.length].id);
  };

  const whatsappMessage =
    language === 'mr'
      ? 'नमस्कार! मी Dual Axis वेबसाइट पाहिली आणि मला नवीन प्रकल्पाबद्दल बोलायचे आहे.'
      : "Hi! I came across Dual Axis and I'd like to discuss a project.";
  const whatsappLink = `https://wa.me/919156906881?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.heroGlow} aria-hidden="true" />
      <Backdrop place="hero-left" shape="scatter" />
      <Backdrop place="hero-right" />
      <div className={`${s.container} ${s.heroGrid}`}>
        <div>
          <h1 id="hero-title" className={`${s.heroTitle} ${s.arrive}`} style={order(0)}>
            {t.hero.headline}
          </h1>
          <p className={`${s.heroLede} ${s.arrive}`} style={order(1)}>
            {t.hero.lede}
          </p>

          <div className={`${s.heroActions} ${s.arrive}`} style={order(2)}>
            <a href="#contact" className={`${s.btn} ${s.btnPrimary}`}>
              {t.hero.primaryCta}
              <ArrowRight className={s.btnIcon} aria-hidden="true" />
            </a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.btnSecondary}`}>
              {t.hero.whatsappCta}
            </a>
          </div>

          <p className={`${s.heroCompany} ${s.arrive}`} style={order(3)}>
            <ShieldCheck aria-hidden="true" />
            <span>{t.hero.registered}</span>
          </p>
        </div>

        <div className={`${s.deploy} ${s.arrive}`} style={order(2)}>
          <div className={s.deployHead}>
            <span>{t.hero.deployLabel}</span>
            <span className={s.deployLive}>
              <Radio aria-hidden="true" />
              {t.hero.liveProduction}
            </span>
          </div>

          <div className={s.deployTabs} role="tablist" aria-label={t.hero.deployLabel}>
            {FEATURED.map((work) => (
              <button
                key={work.id}
                type="button"
                role="tab"
                id={`deploy-tab-${work.id}`}
                aria-selected={work.id === activeWork.id}
                aria-controls="deploy-panel"
                className={s.deployTab}
                onClick={() => {
                  setAutoplay(false);
                  setSelectedWorkId(work.id);
                }}
              >
                {work.name[language]}
                {autoplay && work.id === activeWork.id && (
                  <span key={work.id} className={s.tabProgress} onAnimationEnd={advance} aria-hidden="true" />
                )}
              </button>
            ))}
          </div>

          <div id="deploy-panel" role="tabpanel" aria-labelledby={`deploy-tab-${activeWork.id}`}>
            <a
              href={activeWork.url}
              target="_blank"
              rel="noopener noreferrer"
              className={s.deployShot}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                key={activeWork.id}
                className={s.shotIn}
                src={activeWork.shot.src}
                alt=""
                fill
                sizes="(max-width: 960px) 92vw, 34rem"
                priority={activeWork.id === FEATURED[0].id}
              />
            </a>

            <div className={s.deployBody}>
              <p className={s.deployDomain}>{activeWork.domain}</p>
              <h2 className={s.deployName}>{activeWork.fullName[language]}</h2>
              <ul className={s.checkList}>
                {activeWork.highlights[language].map((item) => (
                  <li key={item}>
                    <CheckCircle2 aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className={s.deployFoot}>
                <span className={s.deployStat}>{activeWork.stat?.[language] ?? activeWork.tag[language]}</span>
                <a href={activeWork.url} target="_blank" rel="noopener noreferrer" className={s.textLink}>
                  {t.hero.visitLiveSite}
                  <ArrowUpRight className={s.btnIcon} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
