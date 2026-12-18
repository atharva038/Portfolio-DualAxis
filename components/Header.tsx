'use client';

import Image from 'next/image';
import { Fragment, useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X, Sun, Moon, ChevronDown, ArrowRight } from 'lucide-react';
import IndustryIcon from '@/components/IndustryIcon';
import { INDUSTRIES, INDUSTRY_UI } from '@/lib/industries';
import s from '@/components/site.module.css';

const emptySubscribe = () => () => {};

export default function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const industriesRef = useRef<HTMLDivElement>(null);
  const industriesTriggerRef = useRef<HTMLButtonElement>(null);
  const lastPointer = useRef('');
  const onIndustryPage = pathname?.startsWith('/industries') ?? false;
  const homePrefix = pathname === '/' ? '' : '/';

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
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

  /* The Industries menu closes on a click outside it or on Escape. */
  useEffect(() => {
    if (!industriesOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!industriesRef.current?.contains(e.target as Node)) setIndustriesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIndustriesOpen(false);
        industriesTriggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [industriesOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const ctaLabel = language === 'mr' ? 'संवाद साधा' : "Let's talk";

  const industriesMenu = (
    <div
      ref={industriesRef}
      className={s.navItem}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setIndustriesOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setIndustriesOpen(false)}
    >
      <button
        ref={industriesTriggerRef}
        type="button"
        className={`${s.navLink} ${s.navTrigger}`}
        aria-expanded={industriesOpen}
        aria-controls="industries-menu"
        aria-current={onIndustryPage ? 'true' : undefined}
        onPointerDown={(e) => {
          lastPointer.current = e.pointerType;
        }}
        onClick={() => {
          /* A mouse already opened the menu on hover, so its click keeps it open; touch and keyboard toggle it. */
          const viaMouse = lastPointer.current === 'mouse';
          lastPointer.current = '';
          setIndustriesOpen((open) => (viaMouse ? true : !open));
        }}
      >
        {INDUSTRY_UI.navLabel[language]}
        <ChevronDown aria-hidden="true" />
      </button>
      {industriesOpen && (
        <div id="industries-menu" className={s.menu}>
          <ul className={s.menuList}>
            {INDUSTRIES.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className={s.menuLink}
                  aria-current={pathname === `/industries/${industry.slug}` ? 'page' : undefined}
                  onClick={() => setIndustriesOpen(false)}
                >
                  <span className={s.menuIcon}>
                    <IndustryIcon icon={industry.icon} />
                  </span>
                  <span className={s.menuName}>{industry.name[language]}</span>
                  <span className={s.menuBlurb}>{industry.blurb[language]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/industries" className={s.menuFoot} onClick={() => setIndustriesOpen(false)}>
            {INDUSTRY_UI.viewAll[language]}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <header className={s.nav} data-scrolled={isScrolled}>
      <div className={`${s.container} ${s.navInner}`}>
        <a href={pathname === '/' ? '#' : '/'} className={s.brand}>
          <Image src="/images/logo-icon.png" alt="" width={44} height={44} className={s.brandMark} priority />
          <span>Dual Axis</span>
        </a>

        <nav className={s.navLinks} aria-label="Main">
          {navLinks.map((link, index) => (
            <Fragment key={link.id}>
              <div className={s.navItem}>
                <a
                  href={`${homePrefix}${link.href}`}
                  className={s.navLink}
                  aria-current={!onIndustryPage && activeSection === link.id ? 'true' : undefined}
                >
                  {link.label}
                </a>
              </div>
              {index === 0 && industriesMenu}
            </Fragment>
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
            {navLinks.map((link, index) => (
              <div key={link.id}>
                <a href={`${homePrefix}${link.href}`} className={s.drawerLink} onClick={closeMobileMenu}>
                  {link.label}
                </a>
                {index === 0 && (
                  <div className={s.drawerGroup}>
                    <p className={s.drawerGroupLabel}>{INDUSTRY_UI.navLabel[language]}</p>
                    {INDUSTRIES.map((industry) => (
                      <Link
                        key={industry.slug}
                        href={`/industries/${industry.slug}`}
                        className={s.drawerSub}
                        onClick={closeMobileMenu}
                      >
                        <IndustryIcon icon={industry.icon} />
                        {industry.name[language]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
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
