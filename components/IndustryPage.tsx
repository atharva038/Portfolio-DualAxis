'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { ArrowRight, Check, ChevronRight, MousePointer2, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Backdrop from '@/components/Backdrop';
import WorkRow from '@/components/WorkRow';
import IndustryIcon from '@/components/IndustryIcon';
import { INDUSTRIES, INDUSTRY_UI, getIndustry } from '@/lib/industries';
import { PROJECTS } from '@/lib/work';
import s from '@/components/site.module.css';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

export default function IndustryPage({ slug }: { slug: string }) {
  const { language, t } = useLanguage();
  const industry = getIndustry(slug);
  if (!industry) return null;

  const findProjects = (ids: string[]) =>
    ids.map((id) => PROJECTS.find((p) => p.id === id)).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));
  const projects = findProjects(industry.projects);
  /* With no client work of its own, the page shows related systems, labelled as built for other industries. */
  const proven = projects.length > 0;
  const shown = proven ? projects : findProjects(industry.related ?? []);
  const lead = projects[0];
  const at = INDUSTRIES.findIndex((i) => i.slug === industry.slug);
  const others = [1, 2, 3].map((step) => INDUSTRIES[(at + step) % INDUSTRIES.length]);

  const whatsappMessage =
    language === 'mr'
      ? `नमस्कार! मी Dual Axis वेबसाइटवर ${industry.name.mr} हे पान पाहिले आणि मला प्रकल्पाबद्दल बोलायचे आहे.`
      : `Hi! I saw the ${industry.name.en} page on the Dual Axis website and I'd like to discuss a project.`;
  const whatsappLink = `https://wa.me/919156906881?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      <Header />
      <main>
        <section className={s.hero} aria-labelledby="industry-title">
          <div className={s.heroGlow} aria-hidden="true" />
          <Backdrop place="hero-left" shape="scatter" />
          <Backdrop place="hero-right" />
          <div className={`${s.container} ${s.heroGrid}`}>
            <div>
              <nav aria-label="Breadcrumb" className={`${s.crumbs} ${s.arrive}`}>
                <Link href="/">{language === 'mr' ? 'मुख्यपृष्ठ' : 'Home'}</Link>
                <ChevronRight aria-hidden="true" />
                <span>{INDUSTRY_UI.navLabel[language]}</span>
              </nav>
              <h1 id="industry-title" className={`${s.heroTitle} ${s.industryTitle} ${s.arrive}`} style={order(1)}>
                {industry.headline[language]}
              </h1>
              <p className={`${s.heroLede} ${s.arrive}`} style={order(2)}>
                {industry.lede[language]}
              </p>
              <div className={`${s.heroActions} ${s.arrive}`} style={order(3)}>
                <Link href="/#contact" className={`${s.btn} ${s.btnPrimary}`}>
                  {t.hero.primaryCta}
                  <ArrowRight className={s.btnIcon} aria-hidden="true" />
                </Link>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${s.btn} ${s.btnSecondary}`}
                >
                  {t.hero.whatsappCta}
                </a>
              </div>
            </div>

            {lead ? (
              <a
                href={lead.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${s.workShot} ${s.arrive}`}
                style={order(2)}
                aria-label={`${lead.fullName[language]}, ${lead.domain}`}
              >
                <Image
                  src={lead.shot.src}
                  alt=""
                  width={lead.shot.width}
                  height={lead.shot.height}
                  sizes="(max-width: 960px) 92vw, 34rem"
                  priority
                />
                {lead.shot.height > lead.shot.width && (
                  <span className={s.workShotHint} aria-hidden="true">
                    <MousePointer2 />
                    {t.projects.scrollHint}
                  </span>
                )}
              </a>
            ) : (
              <div className={`${s.scopeCard} ${s.arrive}`} style={order(2)}>
                <span className={s.scopeIcon}>
                  <IndustryIcon icon={industry.icon} />
                </span>
                <p className={s.scopeTitle}>{INDUSTRY_UI.scopeTitle[language]}</p>
                <ul className={s.scopeList}>
                  {industry.builds.map((item) => (
                    <li key={item.title.en}>
                      <Check aria-hidden="true" />
                      {item.title[language]}
                    </li>
                  ))}
                  <li>
                    <Sparkles aria-hidden="true" />
                    {INDUSTRY_UI.aiTitle[language]}
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="builds-title">
          <Backdrop place="right" />
          <div className={s.container}>
            <div className={`${s.head} ${s.reveal}`}>
              <h2 id="builds-title" className={s.h2}>
                {INDUSTRY_UI.buildsTitle[language]}
              </h2>
              <p className={s.lede}>{INDUSTRY_UI.buildsLede[language]}</p>
            </div>
            <ol className={s.serviceList}>
              {industry.builds.map((item, index) => (
                <li key={item.title.en} className={`${s.serviceItem} ${s.reveal}`} style={order(index % 3)}>
                  <span className={s.serviceNum}>{String(index + 1).padStart(2, '0')}</span>
                  <h3 className={s.serviceTitle}>{item.title[language]}</h3>
                  <p className={s.serviceText}>{item.text[language]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.section} aria-labelledby="ai-title">
          <div className={s.container}>
            <div className={`${s.head} ${s.reveal}`}>
              <h2 id="ai-title" className={s.h2}>
                {INDUSTRY_UI.aiTitle[language]}
              </h2>
              <p className={s.lede}>{INDUSTRY_UI.aiLede[language]}</p>
            </div>
            <ul className={s.aiGrid}>
              {industry.ai.map((item, index) => (
                <li key={item.title.en} className={`${s.aiItem} ${s.reveal}`} style={order(index)}>
                  <Sparkles className={s.aiIcon} aria-hidden="true" />
                  <h3 className={s.serviceTitle}>{item.title[language]}</h3>
                  <p className={s.serviceText}>{item.text[language]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {shown.length > 0 && (
          <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="industry-work-title">
            <div className={s.container}>
              <div className={`${s.head} ${s.reveal}`}>
                <h2 id="industry-work-title" className={s.h2}>
                  {(proven ? INDUSTRY_UI.workTitle : INDUSTRY_UI.relatedTitle)[language]}
                </h2>
                <p className={s.lede}>{(proven ? INDUSTRY_UI.workLede : INDUSTRY_UI.relatedLede)[language]}</p>
              </div>
              <ul className={s.workList}>
                {shown.map((project) => (
                  <WorkRow key={project.id} project={project} />
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className={s.section} aria-labelledby="process-title">
          <div className={s.container}>
            <div className={`${s.head} ${s.reveal}`}>
              <h2 id="process-title" className={s.h2}>
                {INDUSTRY_UI.processTitle[language]}
              </h2>
            </div>
            <ol className={s.steps}>
              {INDUSTRY_UI.process.map((step, index) => (
                <li key={step.title.en} className={`${s.step} ${s.reveal}`} style={order(index)}>
                  <span className={s.stepNum}>{index + 1}</span>
                  <h3 className={s.serviceTitle}>{step.title[language]}</h3>
                  <p className={s.serviceText}>{step.text[language]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${s.section} ${s.sectionAlt}`} aria-labelledby="faq-title">
          <Backdrop place="left" shape="scatter" />
          <div className={s.container}>
            <div className={s.faqGrid}>
              <h2 id="faq-title" className={`${s.h2} ${s.reveal}`}>
                {INDUSTRY_UI.faqTitle[language]}
              </h2>
              <div className={s.faqList}>
                {industry.faqs.map((faq) => (
                  <details key={faq.q.en} className={`${s.faqItem} ${s.reveal}`}>
                    <summary>{faq.q[language]}</summary>
                    <p>{faq.a[language]}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className={`${s.ctaBand} ${s.reveal}`}>
              <div>
                <h2 className={s.ctaTitle}>{industry.ctaTitle[language]}</h2>
                <p className={s.ctaLede}>{INDUSTRY_UI.ctaLede[language]}</p>
              </div>
              <div className={s.heroActions}>
                <Link href="/#contact" className={`${s.btn} ${s.btnOnInk}`}>
                  {t.hero.primaryCta}
                  <ArrowRight className={s.btnIcon} aria-hidden="true" />
                </Link>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${s.btn} ${s.btnWhatsapp}`}
                >
                  {t.hero.whatsappCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="other-title">
          <div className={s.container}>
            <div className={`${s.head} ${s.headRow} ${s.reveal}`}>
              <h2 id="other-title" className={s.h2}>
                {INDUSTRY_UI.otherTitle[language]}
              </h2>
              <Link href="/industries" className={`${s.btn} ${s.btnSecondary}`}>
                {INDUSTRY_UI.viewAll[language]}
                <ArrowRight className={s.btnIcon} aria-hidden="true" />
              </Link>
            </div>
            <ul className={s.industryGrid}>
              {others.map((other, index) => (
                <li key={other.slug} className={s.reveal} style={order(index)}>
                  <Link href={`/industries/${other.slug}`} className={s.industryCard}>
                    <IndustryIcon icon={other.icon} className={s.industryIcon} />
                    <span className={s.industryName}>{other.name[language]}</span>
                    <span className={s.industryBlurb}>{other.blurb[language]}</span>
                    <ArrowRight className={s.industryArrow} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
