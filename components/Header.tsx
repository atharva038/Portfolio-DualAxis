'use client';

import Image from 'next/image';
import { useState, useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X, Sun, Moon } from 'lucide-react';
import s from '@/components/site.module.css';

const emptySubscribe = () => () => {};

export default function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const homePrefix = pathname === '/' ? '' : '/';

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const navLinks = [
    { href: '#services', id: 'services', label: t.nav.services },
    { href: '#work', id: 'work', label: t.nav.work },
    { href: '#about', id: 'about', label: t.nav.about },
    { href: '#contact', id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);

      // Section spy to highlight the active nav link
      const sections = ['contact', 'about', 'work', 'services'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollPos) {
          setActiveSection(sectionId);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    /* Sections load in after the first paint, so check again whenever the page changes height. */
    const ro = new ResizeObserver(handleScroll);
    ro.observe(document.body);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      ro.disconnect();
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const ctaLabel = language === 'mr' ? 'संवाद साधा' : "Let's talk";

  return (
    <header className={s.nav} data-scrolled={isScrolled}>
      <div className={`${s.container} ${s.navInner}`}>
        <a href={pathname === '/' ? '#' : '/'} className={s.brand}>
          <Image src="/images/logo-icon.png" alt="" width={44} height={44} className={s.brandMark} priority />
          <span>Dual Axis</span>
        </a>

        <nav className={s.navLinks} aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`${homePrefix}${link.href}`}
              className={s.navLink}
              aria-current={activeSection === link.id ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={s.navTools}>
          <div className={s.langSwitch} role="group" aria-label="Language">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={s.langBtn}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('mr')}
              className={s.langBtn}
              aria-pressed={language === 'mr'}
            >
              मराठी
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className={s.iconBtn}
            aria-label={isMounted ? `Switch to ${theme === 'light' ? 'dark' : 'light'} theme` : 'Toggle theme'}
          >
            {isMounted ? theme === 'light' ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" /> : null}
          </button>

          <a href={`${homePrefix}#contact`} className={`${s.btn} ${s.btnPrimary} ${s.navCta}`}>
            {ctaLabel}
          </a>

          <button
            type="button"
            className={`${s.iconBtn} ${s.menuBtn}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className={s.drawer}>
          <nav className={s.container} aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.id} href={`${homePrefix}${link.href}`} className={s.drawerLink} onClick={closeMobileMenu}>
                {link.label}
              </a>
            ))}
            <a
              href={`${homePrefix}#contact`}
              onClick={closeMobileMenu}
              className={`${s.btn} ${s.btnPrimary} ${s.drawerCta}`}
            >
              {language === 'mr' ? 'संवाद सुरू करा' : 'Start a conversation'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
