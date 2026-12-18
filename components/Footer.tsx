'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { INDUSTRIES, INDUSTRY_UI } from '@/lib/industries';
import { buildMailtoCompose, openEmailCompose } from '@/lib/email-compose';
import { COMPANY } from '@/lib/company';
import s from '@/components/site.module.css';

const emails = [
  { address: 'atharvasjoshi2005@gmail.com', name: 'Atharva' },
  { address: 'rameshwarsarkale21@gmail.com', name: 'Rameshwar' },
];

const phones = [
  { number: '9156906881', tel: '+919156906881' },
  { number: '8080652957', tel: '+918080652957' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, language } = useLanguage();

  const quickLinks = [
    { href: '/#services', label: t.nav.services },
    { href: '/#work', label: t.nav.work },
    { href: '/#about', label: t.nav.about },
    { href: '/#contact', label: t.nav.contact },
    { href: '/terms', label: t.footer.termsLink },
    { href: '/privacy', label: t.footer.privacyLink },
  ];

  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <div className={s.footerTop}>
          <div>
            <Link href="/" className={s.footerBrand}>
              <Image src="/images/logo-icon-dark.png" alt="" width={44} height={44} className={s.brandMark} />
              <span>Dual Axis</span>
            </Link>
            <p className={s.footerTagline}>{t.footer.tagline}</p>
            <p className={s.footerTagline}>{t.footer.location}</p>
          </div>

          <div>
            <h2 className={s.footerHeading}>{t.footer.quickLinksTitle}</h2>
            <ul className={s.footerLinks}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={s.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={s.footerHeading}>{INDUSTRY_UI.navLabel[language]}</h2>
            <ul className={s.footerLinks}>
              {INDUSTRIES.slice(0, 6).map((industry) => (
                <li key={industry.slug}>
                  <Link href={`/industries/${industry.slug}`} className={s.footerLink}>
                    {industry.name[language]}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className={s.footerLink}>
                  {INDUSTRY_UI.viewAll[language]}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={s.footerHeading}>{t.footer.contactTitle}</h2>
            <ul className={s.footerLinks}>
              {emails.map((email) => (
                <li key={email.address} className={s.footerContact}>
                  <a
                    href={buildMailtoCompose(email.address)}
                    onClick={(event) => {
                      event.preventDefault();
                      openEmailCompose(email.address);
                    }}
                    className={s.footerLink}
                  >
                    {email.address}
                  </a>
                  <span className={s.footerContactName}>{email.name}</span>
                </li>
              ))}
              {phones.map((phone) => (
                <li key={phone.number}>
                  <a href={`tel:${phone.tel}`} className={s.footerLink}>
                    +91 {phone.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={s.footerLegal}>
          <p>
            {t.footer.brandOf} <strong>{COMPANY.legalName}</strong>, CIN {COMPANY.cin}
          </p>
          <p>
            {t.footer.registeredOfficeLabel}: {COMPANY.registeredOffice}
          </p>
        </div>

        <div className={s.footerBottom}>
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <p>{t.footer.allRightsReserved}</p>
        </div>
      </div>
      <p className={`${s.container} ${s.wordmark}`} aria-hidden="true">
        Dual Axis
      </p>
    </footer>
  );
}
