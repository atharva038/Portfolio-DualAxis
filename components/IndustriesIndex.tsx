'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Backdrop from '@/components/Backdrop';
import IndustryIcon from '@/components/IndustryIcon';
import { INDUSTRIES, INDUSTRY_UI } from '@/lib/industries';
import s from '@/components/site.module.css';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

export default function IndustriesIndex() {
  const { language } = useLanguage();

  return (
    <>
      <Header />
      <main>
        <section className={s.hero} aria-labelledby="industries-title">
          <div className={s.heroGlow} aria-hidden="true" />
          <Backdrop place="hero-right" />
          <div className={s.container}>
            <nav aria-label="Breadcrumb" className={`${s.crumbs} ${s.arrive}`}>
              <Link href="/">{language === 'mr' ? 'मुख्यपृष्ठ' : 'Home'}</Link>
              <ChevronRight aria-hidden="true" />
              <span>{INDUSTRY_UI.navLabel[language]}</span>
            </nav>
            <h1 id="industries-title" className={`${s.heroTitle} ${s.industryTitle} ${s.arrive}`} style={order(1)}>
              {INDUSTRY_UI.indexTitle[language]}
            </h1>
            <p className={`${s.heroLede} ${s.arrive}`} style={order(2)}>
              {INDUSTRY_UI.indexLede[language]}
            </p>
          </div>
        </section>

        <section className={`${s.section} ${s.sectionAlt}`} aria-label={INDUSTRY_UI.allIndustries[language]}>
          <div className={s.container}>
            <ul className={s.industryGrid}>
              {INDUSTRIES.map((industry, index) => (
                <li key={industry.slug} className={s.reveal} style={order(index % 3)}>
                  <Link href={`/industries/${industry.slug}`} className={s.industryCard}>
                    <IndustryIcon icon={industry.icon} className={s.industryIcon} />
                    <span className={s.industryName}>{industry.name[language]}</span>
                    <span className={s.industryBlurb}>{industry.blurb[language]}</span>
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
