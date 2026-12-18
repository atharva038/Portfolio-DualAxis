import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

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
  icon: ReactNode;
  intro: ReactNode;
  sections: LegalSection[];
  ctaTitle: string;
}

export default function LegalDocument({
  title,
  lastUpdated,
  icon,
  intro,
  sections,
  ctaTitle,
}: LegalDocumentProps) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#FAF7F2] transition-colors duration-300 dark:bg-[#0E0E10]">
        {/* Hero */}
        <div className="border-b border-[#E6DED3] bg-[#F5EFE6] pt-28 dark:border-[#2A2A2E] dark:bg-[#18181B] md:pt-32">
          <div className="container max-w-5xl pb-10 md:pb-14">
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#C07A3D] transition-colors hover:text-[#A86930] dark:text-[#C6A75E] dark:hover:text-[#D4B86A]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            <div className="flex items-start gap-4">
              <div className="hidden rounded-xl border border-[#C07A3D]/20 bg-[#C07A3D]/10 p-3 dark:border-[#C6A75E]/20 dark:bg-[#C6A75E]/10 sm:block">
                {icon}
              </div>
              <div>
                <h1 className="mb-2 text-3xl font-medium tracking-tight text-[#3F3A34] dark:text-white md:text-4xl lg:text-5xl">
                  {title}
                </h1>
                <p className="text-sm text-[#9A948C] dark:text-[#6B6B6B]">Last updated: {lastUpdated}</p>
              </div>
            </div>

            <div className="mt-6 max-w-2xl text-base leading-relaxed text-[#6B645C] dark:text-[#B3B3B3] md:text-lg">
              {intro}
            </div>
          </div>
        </div>

        <div className="container max-w-5xl py-10 md:py-14">
          <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
            {/* Table of contents — desktop */}
            <aside className="hidden lg:block">
              <nav className="sticky top-28 rounded-2xl border border-[#E6DED3] bg-white/60 p-5 dark:border-[#2A2A2E] dark:bg-[#18181B]/60">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#9A948C] dark:text-[#6B6B6B]">
                  Contents
                </p>
                <ol className="space-y-1.5 text-sm">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block rounded-md px-2 py-1 text-[#6B645C] transition-colors hover:bg-[#C07A3D]/8 hover:text-[#C07A3D] dark:text-[#B3B3B3] dark:hover:bg-[#C6A75E]/10 dark:hover:text-[#C6A75E]"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            {/* Sections */}
            <div className="space-y-6">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 rounded-2xl border border-[#E6DED3] bg-white/70 p-6 shadow-sm dark:border-[#2A2A2E] dark:bg-[#18181B]/70 md:p-8"
                >
                  <h2 className="mb-4 text-lg font-medium text-[#3F3A34] dark:text-white md:text-xl">
                    {section.title}
                  </h2>

                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mb-3 text-[15px] leading-relaxed text-[#6B645C] dark:text-[#B3B3B3]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.highlight && (
                    <div className="my-4 rounded-xl border border-[#C07A3D]/25 bg-gradient-to-r from-[#C07A3D]/10 to-transparent px-5 py-4 dark:border-[#C6A75E]/25 dark:from-[#C6A75E]/10">
                      <p className="text-base font-semibold text-[#3F3A34] dark:text-white">{section.highlight}</p>
                    </div>
                  )}

                  {section.list && (
                    <ul className="mt-3 space-y-2 border-l-2 border-[#C07A3D]/30 pl-4 dark:border-[#C6A75E]/30">
                      {section.list.map((item) => (
                        <li key={item} className="text-[15px] leading-relaxed text-[#6B645C] dark:text-[#B3B3B3]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Contact CTA */}
              <div className="rounded-2xl border border-[#C07A3D]/20 bg-gradient-to-br from-[#C07A3D]/10 via-transparent to-[#C6A75E]/5 p-6 dark:border-[#C6A75E]/20 md:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="mb-1 text-lg font-medium text-[#3F3A34] dark:text-white">{ctaTitle}</h3>
                    <p className="text-sm text-[#6B645C] dark:text-[#B3B3B3]">
                      Reach out anytime — we&apos;re happy to clarify.
                    </p>
                  </div>
                  <Link
                    href="/#contact"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C07A3D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A86930] dark:bg-[#C6A75E] dark:hover:bg-[#D4B86A]"
                  >
                    <Mail className="h-4 w-4" />
                    Contact us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
