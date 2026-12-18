'use client';

import Image from 'next/image';
import { useSyncExternalStore } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import s from '@/components/site.module.css';

const emptySubscribe = () => () => {};

export default function LanguageModal() {
  const { language, setLanguage, isLanguageModalOpen, setIsLanguageModalOpen } = useLanguage();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isMounted || !isLanguageModalOpen) return null;

  return (
    <div className={s.modalWrap}>
      <button
        type="button"
        className={s.modalScrim}
        aria-label="Close"
        onClick={() => setIsLanguageModalOpen(false)}
      />

      <div className={s.modal} role="dialog" aria-modal="true" aria-labelledby="language-title">
        <Image src="/images/logo-icon.png" alt="Dual Axis" width={64} height={64} className={s.modalLogo} />
        <h2 id="language-title" className={s.modalTitle}>
          Choose your language
        </h2>
        <p className={s.modalSub}>आपली पसंतीची भाषा निवडा</p>

        <div className={s.langOptions}>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={s.langOption}
            aria-pressed={language === 'en'}
          >
            <span className={s.langOptionName}>English</span>
            <span className={s.langOptionDesc}>Calm, thoughtful design</span>
          </button>
          <button
            type="button"
            onClick={() => setLanguage('mr')}
            className={s.langOption}
            aria-pressed={language === 'mr'}
          >
            <span className={s.langOptionName}>मराठी</span>
            <span className={s.langOptionDesc}>मनाला भावणाऱ्या वेबसाइट्स</span>
          </button>
        </div>

        <div className={s.modalFootRow}>
          <p className={s.modalFoot}>You can switch anytime from the top bar.</p>
          <button type="button" onClick={() => setLanguage(language)} className={`${s.btn} ${s.btnPrimary}`}>
            Done / पूर्ण
          </button>
        </div>
      </div>
    </div>
  );
}
