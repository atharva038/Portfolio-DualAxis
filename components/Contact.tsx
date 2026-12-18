'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { CheckCircle2, Clock, Loader2, MessageCircle, XCircle, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import Backdrop from '@/components/Backdrop';
import s from '@/components/site.module.css';

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await emailjs.send(
        'service_im12pji',
        'template_llw2pyt',
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.message,
          to_name: 'Dual Axis',
        },
        'gCfpr50F88PRPOQbK',
      );

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage =
    language === 'mr'
      ? 'नमस्कार! मी Dual Axis वेबसाइट पाहिली आणि मला नवीन वेबसाइट प्रकल्पाबद्दल बोलायचे आहे.'
      : "Hi! I came across Dual Axis and I'm interested in discussing a website project. Can we chat?";

  const whatsappLink = `https://wa.me/919156906881?text=${encodeURIComponent(whatsappMessage)}`;

  const fields = [
    { id: 'name', type: 'text', label: t.contact.namePlaceholder, autoComplete: 'name' },
    { id: 'email', type: 'email', label: t.contact.emailPlaceholder, autoComplete: 'email' },
  ] as const;

  return (
    <section id="contact" className={`${s.section} ${s.sectionAlt}`} aria-labelledby="contact-title">
      <Backdrop place="left" shape="scatter" />
      <div className={s.container}>
        <div className={s.contactGrid}>
          <div className={s.contactIntro}>
            <h2 id="contact-title" className={s.h2}>
              {t.contact.headingPart1} {t.contact.headingPart2} {t.contact.headingAccent}
            </h2>
            <p className={s.lede}>{t.contact.subtitle}</p>

            <div className={s.contactActions}>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.btnWhatsapp}`}>
                <MessageCircle className={s.btnIcon} aria-hidden="true" />
                {t.contact.whatsappBtn}
              </a>
              <ul className={s.contactNotes}>
                <li>
                  <Zap aria-hidden="true" />
                  {t.contact.directChat}
                </li>
                <li>
                  <Clock aria-hidden="true" />
                  {t.contact.responseSpeed}
                </li>
              </ul>
            </div>
          </div>

          <form className={`${s.form} ${s.reveal}`} onSubmit={handleSubmit}>
            <div className={s.formRow}>
              {fields.map((field) => (
                <div key={field.id} className={s.field}>
                  <label htmlFor={field.id} className={s.label}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    id={field.id}
                    className={s.input}
                    value={formData[field.id]}
                    onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                    autoComplete={field.autoComplete}
                    disabled={isSubmitting}
                    required
                  />
                </div>
              ))}
            </div>

            <div className={s.field}>
              <label htmlFor="phone" className={s.label}>
                {t.contact.phonePlaceholder}
              </label>
              <input
                type="tel"
                id="phone"
                className={s.input}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                autoComplete="tel"
                disabled={isSubmitting}
              />
            </div>

            <div className={s.field}>
              <label htmlFor="message" className={s.label}>
                {t.contact.messagePlaceholder}
              </label>
              <textarea
                id="message"
                className={s.input}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                disabled={isSubmitting}
                required
                rows={5}
              />
            </div>

            <button type="submit" disabled={isSubmitting} className={`${s.btn} ${s.btnPrimary} ${s.submit}`}>
              {isSubmitting ? (
                <>
                  <Loader2 className={s.spinner} aria-hidden="true" />
                  {t.contact.submittingBtn}
                </>
              ) : (
                t.contact.submitBtn
              )}
            </button>

            <div aria-live="polite">
              {submitStatus === 'success' && (
                <p className={`${s.status} ${s.statusOk}`}>
                  <CheckCircle2 aria-hidden="true" />
                  {t.contact.successMessage}
                </p>
              )}
              {submitStatus === 'error' && (
                <p className={`${s.status} ${s.statusErr}`} role="alert">
                  <XCircle aria-hidden="true" />
                  {t.contact.errorMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
