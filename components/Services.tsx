'use client';

import { BarChart3, CreditCard, Handshake, Package, Store, Users } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Backdrop from '@/components/Backdrop';
import s from '@/components/site.module.css';

const advancedIcons = [Store, Package, Users, Handshake, BarChart3, CreditCard];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className={`${s.section} ${s.sectionAlt}`} aria-labelledby="services-title">
      <Backdrop place="right" />
      <div className={s.container}>
        <div className={`${s.head} ${s.reveal}`}>
          <h2 id="services-title" className={s.h2}>
            {t.services.heading} {t.services.headingAccent}
          </h2>
          <p className={s.lede}>{t.services.subheading}</p>
        </div>

        <ol className={s.serviceList}>
          {t.services.coreServices.map((service, index) => (
            <li
              key={service.title}
              className={`${s.serviceItem} ${s.reveal}`}
              style={{ '--i': index % 3 } as CSSProperties}
            >
              <span className={s.serviceNum}>{String(index + 1).padStart(2, '0')}</span>
              <h3 className={s.serviceTitle}>{service.title}</h3>
              <p className={s.serviceText}>{service.description}</p>
            </li>
          ))}
        </ol>

        <div className={`${s.erp} ${s.reveal}`}>
          <div>
            <h3 className={s.erpTitle}>{t.services.advancedTitle}</h3>
            <p className={s.erpText}>{t.services.advancedSubtitle}</p>
          </div>
          <ul className={s.erpGrid}>
            {t.services.advancedCapabilities.map((cap, i) => {
              const Icon = advancedIcons[i % advancedIcons.length];
              return (
                <li key={cap.title} className={s.erpItem}>
                  <Icon aria-hidden="true" />
                  <p className={s.erpItemTitle}>{cap.title}</p>
                  <p className={s.erpItemText}>{cap.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
