import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import s from '@/components/site.module.css';

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  highlight?: string;
  list?: string[];
}

interface LegalDocumentProps {
  title: string;
  lastUpdated: string;
  icon?: ReactNode;
  intro: ReactNode;
  sections: LegalSection[];
  ctaTitle: string;
}

export default function LegalDocument({ title, lastUpdated, intro, sections, ctaTitle }: LegalDocumentProps) {
  return (
    <>
      <Header />
      <main>
        <div className={s.legalHero}>
          <div className={s.container}>
            <Link href="/" className={s.backLink}>
              <ArrowLeft aria-hidden="true" />
              Back to home
            </Link>
            <h1 className={s.legalTitle}>{title}</h1>
            <p className={s.legalUpdated}>Last updated: {lastUpdated}</p>
            <div className={s.legalIntro}>{intro}</div>
          </div>
        </div>

        <div className={`${s.container} ${s.legalBody}`}>
          <nav className={s.toc} aria-label="Contents">
            <p className={s.tocLabel}>Contents</p>
            <ol className={s.tocList}>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className={s.tocLink}>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={s.legalSections}>
            {sections.map((section) => (
              <section key={section.id} id={section.id} className={s.legalSection}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.highlight && <p className={s.legalHighlight}>{section.highlight}</p>}
                {section.list && (
                  <ul className={s.legalList}>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className={s.legalCta}>
              <div>
                <h3>{ctaTitle}</h3>
                <p>Reach out anytime, we are happy to clarify.</p>
              </div>
              <Link href="/#contact" className={`${s.btn} ${s.btnPrimary}`}>
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
