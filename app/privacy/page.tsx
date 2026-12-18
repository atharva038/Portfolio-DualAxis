import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import LegalDocument, { type LegalSection } from '@/components/LegalDocument';
import { COMPANY } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Privacy Policy — Dual Axis',
  description: `How Dual Axis, a brand of ${COMPANY.legalName}, collects, uses and protects your personal data.`,
  alternates: {
    canonical: '/privacy',
  },
};

const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: '1. Who We Are',
    paragraphs: [
      `Dual Axis is a brand of ${COMPANY.legalName} (CIN ${COMPANY.cin}), a company registered in India with its registered office at ${COMPANY.registeredOffice}. In this policy, "we", "us" and "our" refer to ${COMPANY.legalName}.`,
      'We are responsible for the personal data described in this policy, as a Data Fiduciary under the Digital Personal Data Protection Act, 2023.',
    ],
  },
  {
    id: 'what-we-collect',
    title: '2. Information We Collect',
    paragraphs: ['We collect only what we need to respond to you and deliver our services:'],
    list: [
      'Contact form: your name, email address, phone number (optional) and the message you write.',
      'Direct contact: details you share when you email, call or message us on WhatsApp.',
      'Client projects: business contact details, content and access credentials you provide so we can deliver a project.',
      'Technical data: our hosting provider may record basic server logs such as IP address, browser type and pages requested, to keep the website secure and working.',
      'Browser storage: the website saves your language and theme choice in your browser so it remembers them. We do not use advertising or tracking cookies.',
    ],
  },
  {
    id: 'how-we-use',
    title: '3. How We Use Your Information',
    paragraphs: ['We use your information to:'],
    list: [
      'Reply to your enquiries and prepare quotations or proposals.',
      'Plan, build, deliver and support projects you engage us for.',
      'Send invoices and meet our legal, tax and accounting obligations.',
      'Keep our website and systems secure.',
    ],
  },
  {
    id: 'sharing',
    title: '4. Who We Share It With',
    paragraphs: [
      'We do not sell or rent your personal data. We share it only with service providers that help us run our business, and only as much as they need:',
    ],
    list: [
      'EmailJS — delivers contact form messages to our inbox.',
      'Vercel — hosts this website.',
      'Google (Gmail) — receives and stores our email.',
      'WhatsApp (Meta) — only if you choose to contact us on WhatsApp.',
      'Government authorities, auditors or advisers — where required by law.',
    ],
  },
  {
    id: 'client-data',
    title: '5. Data Inside Client Projects',
    paragraphs: [
      'When we build or maintain software for a client, we may process personal data of that client\'s users (for example students, devotees or customers). In that case we act on the client\'s instructions, the client decides how that data is used, and the project agreement governs it.',
    ],
  },
  {
    id: 'retention',
    title: '6. How Long We Keep It',
    paragraphs: [
      'We keep enquiry details for as long as needed to respond and follow up, and project and billing records for as long as Indian tax and company law requires. After that, we delete or anonymise the data.',
    ],
  },
  {
    id: 'security',
    title: '7. Security',
    paragraphs: [
      'We use reasonable technical and organisational measures to protect your data, including encrypted connections (HTTPS) and limited access. No online service is completely secure, but we work to protect your information and will inform you and the authorities of a personal data breach where the law requires it.',
    ],
  },
  {
    id: 'your-rights',
    title: '8. Your Rights',
    paragraphs: ['Under the Digital Personal Data Protection Act, 2023, you can:'],
    list: [
      'Ask for a summary of the personal data we hold about you.',
      'Ask us to correct, complete or update it.',
      'Ask us to erase it, where we no longer need it or are not legally required to keep it.',
      'Withdraw consent you gave earlier.',
      'Raise a grievance with us, and if it is not resolved, with the Data Protection Board of India.',
      'Nominate another person to exercise these rights for you.',
    ],
  },
  {
    id: 'children',
    title: '9. Children',
    paragraphs: [
      'This website is meant for businesses and adults. We do not knowingly collect personal data from children under 18 through it.',
    ],
  },
  {
    id: 'changes',
    title: '10. Changes to This Policy',
    paragraphs: [
      'We may update this policy from time to time. The latest version will always be on this page, with the "Last updated" date at the top.',
    ],
  },
  {
    id: 'contact',
    title: '11. Contact & Grievances',
    paragraphs: [
      `For any privacy question, request or grievance, email us at ${COMPANY.contactEmail} or write to ${COMPANY.legalName}, ${COMPANY.registeredOffice}. We aim to respond within 7 working days.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      lastUpdated="18 December 2026"
      icon={<ShieldCheck className="h-7 w-7 text-[#C07A3D] dark:text-[#C6A75E]" />}
      intro={
        <p>
          This policy explains how <strong className="font-medium text-[#3F3A34] dark:text-white">Dual Axis</strong>, a
          brand of {COMPANY.legalName}, collects, uses and protects your personal data when you visit this website or
          work with us.
        </p>
      }
      sections={sections}
      ctaTitle="Questions about your data?"
    />
  );
}
