import type { Language } from '@/context/LanguageContext';

type Localized = Record<Language, string>;

export interface Project {
  id: string;
  name: Localized;
  fullName: Localized;
  tag: Localized;
  domain: string;
  url: string;
  summary: Localized;
  highlights: Record<Language, string[]>;
  /** A figure the page already carried for this client; verify before publishing more. */
  stat?: Localized;
  /** Shown in the hero's live deployments card. */
  featured: boolean;
  /** A screenshot of the live site, captured at 1440px wide (full page where it loaded). */
  shot: { src: string; width: number; height: number };
}

// Every fact below was already on the site (hero, showcase and work sections).
export const PROJECTS: Project[] = [
  {
    id: 'sggs',
    name: { en: 'SGGS Institute', mr: 'SGGS इन्स्टिट्यूट' },
    fullName: {
      en: 'SGGS Institute of Engineering & Technology',
      mr: 'श्री गुरु गोविंद सिंघजी अभियांत्रिकी आणि तंत्रज्ञान संस्था',
    },
    tag: { en: 'Education ERP', mr: 'शैक्षणिक ERP' },
    domain: 'sggs.ac.in',
    url: 'https://sggs.ac.in',
    summary: {
      en: 'Academic portal and ERP for an autonomous institute: student dashboards, examination archives, faculty directory and admissions.',
      mr: 'स्वायत्त संस्थेसाठी शैक्षणिक पोर्टल आणि ERP: विद्यार्थी डॅशबोर्ड, परीक्षा संग्रह, प्राध्यापक डिरेक्टरी आणि प्रवेश प्रक्रिया.',
    },
    highlights: {
      en: ['Autonomous examination portal', 'Admissions and merit engine', 'Central research hub'],
      mr: ['स्वायत्त परीक्षा पोर्टल', 'प्रवेश आणि गुणवत्ता यादी इंजिन', 'केंद्रीय संशोधन विभाग'],
    },
    stat: { en: '3,500+ students', mr: '३,५००+ विद्यार्थी' },
    featured: true,
    shot: { src: '/images/work/sggs.jpg', width: 1280, height: 960 },
  },
  {
    id: 'nanaksar',
    name: { en: 'Nanaksar Sahib', mr: 'नानकसर साहिब' },
    fullName: {
      en: 'Nanaksar Sahib Gurudwara & Trust',
      mr: 'नानकसर साहिब गुरुद्वारा आणि ट्रस्ट',
    },
    tag: { en: 'Devotional trust', mr: 'धार्मिक ट्रस्ट' },
    domain: 'nanaksarsahib.org',
    url: 'https://test.nanaksarsahib.org/',
    summary: {
      en: 'Heritage and seva ERP connecting devotees with live Gurbani audio, langar seva tracking and transparent trust administration.',
      mr: 'थेट गुरबानी ऑडिओ, लंगर सेवा नोंद आणि पारदर्शक ट्रस्ट व्यवस्थापनासह भाविकांना जोडणारी हेरिटेज आणि सेवा ERP.',
    },
    highlights: {
      en: ['Live Gurbani audio streams', 'Langar seva tracking', 'Devotee portal'],
      mr: ['थेट गुरबानी ऑडिओ प्रवाह', 'लंगर सेवा व्यवस्थापन', 'भाविक पोर्टल'],
    },
    stat: { en: '10,000+ daily devotees', mr: '१०,०००+ दैनिक भाविक' },
    featured: true,
    shot: { src: '/images/work/nanaksar.jpg', width: 1440, height: 3560 },
  },
  {
    id: 'serene',
    name: { en: 'Serene Photography', mr: 'सेरीन फोटोग्राफी' },
    fullName: { en: 'Serene Photography studio', mr: 'सेरीन फोटोग्राफी स्टुडिओ' },
    tag: { en: 'Creative portfolio', mr: 'क्रिएटिव्ह पोर्टफोलिओ' },
    domain: 'photographer-portfolio-mauve-nine.vercel.app',
    url: 'https://photographer-portfolio-mauve-nine.vercel.app',
    summary: {
      en: 'A studio portfolio with masonry galleries, private client proofing and direct booking enquiries.',
      mr: 'मेसनरी गॅलरी, खाजगी क्लायंट प्रुफिंग आणि थेट बुकिंग चौकशीसह स्टुडिओ पोर्टफोलिओ.',
    },
    highlights: {
      en: ['Masonry galleries', 'Private client proofing', 'Booking enquiries'],
      mr: ['मेसनरी गॅलरी', 'खाजगी क्लायंट प्रुफिंग', 'बुकिंग चौकशी'],
    },
    featured: true,
    shot: { src: '/images/work/serene.jpg', width: 1440, height: 5400 },
  },
  {
    id: 'beauty',
    name: { en: 'Glow & Grace', mr: 'ग्लो & ग्रेस' },
    fullName: { en: 'Glow & Grace salon', mr: 'ग्लो & ग्रेस सलून' },
    tag: { en: 'Salon booking', mr: 'सलून बुकिंग' },
    domain: 'beauty-parler.vercel.app',
    url: 'https://beauty-parler.vercel.app/',
    summary: {
      en: 'Salon booking with real-time slot selection, bridal and treatment menus and automatic confirmations.',
      mr: 'रिअल-टाइम स्लॉट निवड, ब्रायडल आणि ट्रीटमेंट मेनू आणि आपोआप पुष्टीकरणासह सलून बुकिंग.',
    },
    highlights: {
      en: ['Real-time slot booking', 'Bridal and treatment menus', 'Automatic confirmations'],
      mr: ['रिअल-टाइम स्लॉट बुकिंग', 'ब्रायडल आणि ट्रीटमेंट मेनू', 'आपोआप पुष्टीकरण'],
    },
    featured: true,
    shot: { src: '/images/work/beauty.jpg', width: 1440, height: 5400 },
  },
  {
    id: 'gym',
    name: { en: 'Gym Portfolio', mr: 'जिम पोर्टफोलिओ' },
    fullName: { en: 'Gym portfolio website', mr: 'जिम पोर्टफोलिओ वेबसाइट' },
    tag: { en: 'Fitness website', mr: 'फिटनेस वेबसाइट' },
    domain: 'gym-portfolio-theta.vercel.app',
    url: 'https://gym-portfolio-theta.vercel.app/',
    summary: {
      en: 'A portfolio website for a fitness studio.',
      mr: 'फिटनेस स्टुडिओसाठी पोर्टफोलिओ वेबसाइट.',
    },
    highlights: { en: [], mr: [] },
    featured: false,
    shot: { src: '/images/work/gym.jpg', width: 1440, height: 5400 },
  },
];
