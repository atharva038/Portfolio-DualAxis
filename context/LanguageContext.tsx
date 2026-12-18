'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'mr';

export interface Translations {
  nav: {
    about: string;
    services: string;
    work: string;
    contact: string;
    lampMode: string;
    navMode: string;
  };
  hero: {
    headline: string;
    lede: string;
    primaryCta: string;
    whatsappCta: string;
    registered: string;
    deployLabel: string;
    badge: string;
    titlePart1: string;
    titleRight: string;
    subtitlePrefix: string;
    rotatingNiches: string[];
    description: string;
    startConversation: string;
    seeRecentWork: string;
    selectedDeployments: string;
    liveProduction: string;
    visitLiveSite: string;
    metrics: {
      loadTime: string;
      loadTimeLabel: string;
      students: string;
      studentsLabel: string;
      devotees: string;
      devoteesLabel: string;
      bespoke: string;
      bespokeLabel: string;
    };
  };
  proof: {
    studentsContext: string;
    devoteesContext: string;
  };
  philosophy: {
    titlePart1: string;
    titlePart2: string;
    points: string[];
  };
  about: {
    teamLabel: string;
    titlePart1: string;
    titlePart2: string;
    titlePart3: string;
    desc1: string;
    desc2Part1: string;
    desc2Part2: string;
    teamAtharvaRole: string;
    teamRameshwarRole: string;
  };
  services: {
    heading: string;
    headingAccent: string;
    subheading: string;
    coreServices: {
      title: string;
      description: string;
    }[];
    advancedTitle: string;
    advancedBadge: string;
    advancedSubtitle: string;
    advancedCapabilities: {
      title: string;
      description: string;
    }[];
  };
  projects: {
    heading: string;
    headingAccent: string;
    subheading: string;
    liveProject: string;
    scrollHint: string;
    whatWeBuilt: string;
  };
  expect: {
    heading: string;
    items: string[];
  };
  contact: {
    headingPart1: string;
    headingPart2: string;
    headingAccent: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successMessage: string;
    errorMessage: string;
    whatsappBtn: string;
    directChat: string;
    responseSpeed: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    allRightsReserved: string;
    termsLink: string;
    privacyLink: string;
    brandOf: string;
    registeredOfficeLabel: string;
    contactTitle: string;
    emailLabel: string;
    phoneLabel: string;
    quickLinksTitle: string;
    location: string;
  };
  modal: {
    title: string;
    subtitle: string;
    englishTitle: string;
    englishDesc: string;
    marathiTitle: string;
    marathiDesc: string;
    selectBtn: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      work: 'Work',
      contact: 'Contact',
      lampMode: 'Lamp Mode',
      navMode: 'Navigation',
    },
    hero: {
      headline: 'Software your organisation can rely on.',
      lede: 'We design and build websites, apps, ERP systems and AI tools.',
      primaryCta: 'Start a project',
      whatsappCta: 'WhatsApp us',
      registered: 'Dual Axis is a brand of Atindra Technology Private Limited, a registered company.',
      deployLabel: 'Live client systems',
      badge: 'Dual Axis · Software, Web & AI',
      titlePart1: 'Websites that feel',
      titleRight: 'right',
      subtitlePrefix: 'Calm, thoughtful software for',
      rotatingNiches: ['institutions', 'devotional trusts', 'startups', 'businesses'],
      description:
        'Websites, apps and AI solutions, thoughtfully crafted for institutes, devotional trusts, startups and ambitious businesses.',
      startConversation: 'Start a conversation',
      seeRecentWork: 'See recent work',
      selectedDeployments: 'Selected Client Deployments',
      liveProduction: 'Live',
      visitLiveSite: 'Visit live site',
      metrics: {
        loadTime: '0.4s',
        loadTimeLabel: 'Avg Load Time',
        students: '3,500+',
        studentsLabel: 'Campus Students',
        devotees: '10,000+',
        devoteesLabel: 'Daily Devotees',
        bespoke: '100%',
        bespokeLabel: 'Bespoke Code',
      },
    },
    proof: {
      studentsContext: 'students on the SGGS campus portal we built',
      devoteesContext: 'daily devotees reached through the Nanaksar Sahib platform',
    },
    philosophy: {
      titlePart1: 'Software built to perform,',
      titlePart2: 'not just to exist.',
      points: ['Custom products', 'Scalable systems', 'Production-ready delivery'],
    },
    about: {
      teamLabel: 'The team',
      titlePart1: 'A small team, focused on',
      titlePart2: 'simple things that',
      titlePart3: 'work',
      desc1:
        'Dual Axis is the software services brand of Atindra Technology Private Limited. We are a small, hands-on team building websites, apps, ERP systems and AI tools for institutes, trusts and ambitious businesses.',
      desc2Part1: 'No noise, no unnecessary complexity,',
      desc2Part2: 'just work that feels right.',
      teamAtharvaRole: 'Developer & Architect',
      teamRameshwarRole: 'Developer & Designer',
    },
    services: {
      heading: 'What we',
      headingAccent: 'do',
      subheading: 'Websites, apps and AI, built to solve real problems for real organisations.',
      coreServices: [
        {
          title: 'Website Design',
          description: 'Clean, modern designs that reflect your brand identity and resonate with your audience.',
        },
        {
          title: 'Web Development',
          description: 'Fast, reliable websites built with modern tech. Optimized for high performance and speed.',
        },
        {
          title: 'Web & Mobile Apps',
          description: 'Fast, easy-to-use apps for Android, iOS and the web, from first idea to launch.',
        },
        {
          title: 'AI Solutions & Automation',
          description: 'Chatbots, smart search, document processing and automations that save hours, built into how you already work.',
        },
        {
          title: 'Portfolio Sites',
          description: 'Beautiful showcases for creative work. Designed to let your projects speak for themselves.',
        },
        {
          title: 'Institutional & Business Portals',
          description: 'Professional web ecosystems for colleges, trusts, and local businesses. Simple and effective.',
        },
      ],
      advancedTitle: 'Business & Trust Management Systems',
      advancedBadge: 'Enterprise Systems',
      advancedSubtitle: 'Custom operational platforms tailored to your daily workflow.',
      advancedCapabilities: [
        {
          title: 'Portal Management',
          description: 'Academic archives, merit lists, notices, and faculty directories.',
        },
        {
          title: 'Inventory & Seva Tracking',
          description: 'Live stock management, donations, and automated volunteer workflows.',
        },
        {
          title: 'Staff & Team Scheduling',
          description: 'Timetables, duty rosters, and simple attendance tracking.',
        },
        {
          title: 'Customer & Devotee Relations',
          description: 'Appointment bookings, registrations, and clean database management.',
        },
        {
          title: 'Analytics & Dashboards',
          description: 'Live operational insights, reports, and clear visual summaries.',
        },
        {
          title: 'Online Payments & Receipts',
          description: 'Secure instant payments, registration fees, and digital receipts.',
        },
      ],
    },
    projects: {
      heading: 'Recent',
      headingAccent: 'work',
      subheading: "Selected projects we're proud of.",
      liveProject: 'Visit live site',
      scrollHint: 'Hover to see the whole page',
      whatWeBuilt: 'What we built',
    },
    expect: {
      heading: 'What you can expect',
      items: [
        'Clear, honest communication at every step',
        'Fast turnaround and reliable delivery dates',
        'Practical solutions tailored to your real needs',
        'No unnecessary complexity or bloated code',
      ],
    },
    contact: {
      headingPart1: "Let's talk about",
      headingPart2: 'your',
      headingAccent: 'project',
      subtitle:
        "Have a project in mind? We'd love to hear about it. Tell us what you're looking to build.",
      emailLabel: 'Email us directly',
      phoneLabel: 'Call us',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your email address',
      phonePlaceholder: 'Phone number (optional)',
      messagePlaceholder: 'Tell us about your project, goals, and timeline...',
      submitBtn: 'Send message',
      submittingBtn: 'Sending...',
      successMessage: 'Thank you! We received your message and will reply within 24 hours.',
      errorMessage: 'Something went wrong. Please try again or reach out on WhatsApp.',
      whatsappBtn: 'Chat on WhatsApp',
      directChat: 'Quickest response via WhatsApp',
      responseSpeed: 'Usually replies in under 1 hour',
    },
    footer: {
      tagline: 'Software, websites and AI that feel right.',
      copyright: 'Atindra Technology Private Limited. All rights reserved.',
      allRightsReserved: 'Crafted with care in Maharashtra, India.',
      termsLink: 'Terms & Conditions',
      privacyLink: 'Privacy Policy',
      brandOf: 'Dual Axis is a brand of',
      registeredOfficeLabel: 'Registered office',
      contactTitle: 'Contact',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      quickLinksTitle: 'Quick links',
      location: 'Maharashtra, India',
    },
    modal: {
      title: 'Welcome to Dual Axis',
      subtitle: 'Please select your preferred language',
      englishTitle: 'English',
      englishDesc: 'Calm, thoughtful digital experiences',
      marathiTitle: 'मराठी (Marathi)',
      marathiDesc: 'मनाला भावणाऱ्या आणि दर्जेदार वेबसाइट्स',
      selectBtn: 'Continue',
    },
  },
  mr: {
    nav: {
      about: 'आमच्याबद्दल',
      services: 'सेवा',
      work: 'कामे',
      contact: 'संपर्क',
      lampMode: 'लॅम्प मोड',
      navMode: 'नेव्हिगेशन',
    },
    hero: {
      headline: 'तुमच्या संस्थेसाठी विश्वासार्ह सॉफ्टवेअर.',
      lede: 'आम्ही वेबसाइट्स, ॲप्स, ERP प्रणाली आणि AI टूल्स डिझाइन करून बनवतो.',
      primaryCta: 'प्रकल्प सुरू करा',
      whatsappCta: 'व्हॉट्सॲप करा',
      registered: 'Dual Axis हा Atindra Technology Private Limited या नोंदणीकृत कंपनीचा ब्रँड आहे.',
      deployLabel: 'थेट सुरू असलेल्या क्लायंट प्रणाली',
      badge: 'Dual Axis · सॉफ्टवेअर, वेब आणि AI',
      titlePart1: 'मनाला भावणाऱ्या',
      titleRight: 'वेबसाइट्स',
      subtitlePrefix: 'शांत आणि विचारपूर्वक तयार केलेले सॉफ्टवेअर',
      rotatingNiches: ['संस्थांसाठी', 'धार्मिक ट्रस्टसाठी', 'स्टार्टअप्ससाठी', 'व्यवसायांसाठी'],
      description:
        'वेबसाइट्स, ॲप्स आणि AI सोल्यूशन्स: शैक्षणिक संस्था, धार्मिक ट्रस्ट, स्टार्टअप्स आणि महत्त्वाकांक्षी व्यवसायांसाठी विचारपूर्वक तयार केलेले.',
      startConversation: 'संवाद सुरू करा',
      seeRecentWork: 'कामे पहा',
      selectedDeployments: 'निवडक थेट प्रकल्प (Live Deployments)',
      liveProduction: 'थेट',
      visitLiveSite: 'साइट पहा',
      metrics: {
        loadTime: '०.४ सेकंद',
        loadTimeLabel: 'सरासरी वेग',
        students: '३,५००+',
        studentsLabel: 'विद्यार्थी जोडलेले',
        devotees: '१०,०००+',
        devoteesLabel: 'दैनिक भाविक',
        bespoke: '१००%',
        bespokeLabel: 'खास कोडिंग',
      },
    },
    proof: {
      studentsContext: 'आम्ही बनवलेल्या SGGS कॅम्पस पोर्टलवरील विद्यार्थी',
      devoteesContext: 'नानकसर साहिब प्लॅटफॉर्मद्वारे दररोज जोडले जाणारे भाविक',
    },
    philosophy: {
      titlePart1: 'फक्त अस्तित्वात असण्यासाठी नाही,',
      titlePart2: 'तर उत्कृष्ट कामगिरीसाठी तयार केलेले सॉफ्टवेअर.',
      points: ['कस्टम प्रॉडक्ट्स', 'स्केलेबल सिस्टीम्स', 'खात्रीशीर डिलिव्हरी'],
    },
    about: {
      teamLabel: 'आमची टीम',
      titlePart1: 'एक छोटी टीम, खरोखर',
      titlePart2: 'काम करणाऱ्या सोप्या गोष्टींवर',
      titlePart3: 'लक्ष केंद्रित करणारी',
      desc1:
        'Dual Axis हा Atindra Technology Private Limited चा सॉफ्टवेअर सेवा ब्रँड आहे. आम्ही एक छोटी, प्रत्यक्ष काम करणारी टीम आहोत, जी संस्था, मंदिरे/ट्रस्ट आणि व्यवसायांसाठी वेबसाइट्स, ॲप्स, ERP प्रणाली आणि AI टूल्स बनवते.',
      desc2Part1: 'कोणताही गोंधळ नाही, कोणतीही अनावश्यक क्लिष्टता नाही,',
      desc2Part2: 'फक्त मनाला भावणारे दर्जेदार काम.',
      teamAtharvaRole: 'डेव्हलपर आणि आर्किटेक्ट',
      teamRameshwarRole: 'डेव्हलपर आणि डिझायनर',
    },
    services: {
      heading: 'आमच्या',
      headingAccent: 'सेवा',
      subheading: 'वेबसाइट्स, ॲप्स आणि AI, खऱ्या संस्थांच्या खऱ्या समस्या सोडवण्यासाठी.',
      coreServices: [
        {
          title: 'वेबसाइट डिझाईन',
          description: 'स्वच्छ, आधुनिक आणि आकर्षक डिझाईन जे तुमच्या ब्रँडला एक मजबूत ओळख मिळवून देतात.',
        },
        {
          title: 'वेब डेव्हलपमेंट',
          description: 'आधुनिक तंत्रज्ञानावर आधारित जलद आणि सुरक्षित वेबसाइट्स. कामगिरी आणि सुरक्षेसाठी अत्यंत अनुकूल.',
        },
        {
          title: 'वेब आणि मोबाइल ॲप्स',
          description: 'Android, iOS आणि वेबसाठी वेगवान, वापरण्यास सोपी ॲप्स, कल्पनेपासून लॉन्चपर्यंत.',
        },
        {
          title: 'AI सोल्यूशन्स आणि ऑटोमेशन',
          description: 'चॅटबॉट्स, स्मार्ट शोध, डॉक्युमेंट प्रोसेसिंग आणि वेळ वाचवणारे ऑटोमेशन, तुमच्या रोजच्या कामकाजात थेट जोडलेले.',
        },
        {
          title: 'पोर्टफोलिओ वेबसाइट्स',
          description: 'तुमच्या सर्जनशील कामाचे सुंदर प्रदर्शन. तुमच्या कलाकृतींना योग्य वाव देणारे डिझाईन.',
        },
        {
          title: 'संस्था व बिझनेस पोर्टल्स',
          description: 'महाविद्यालये, ट्रस्ट आणि स्थानिक व्यवसायांसाठी व्यावसायिक डिजिटल व्यवस्थापन. वापरण्यास अत्यंत सोपे.',
        },
      ],
      advancedTitle: 'बिझनेस & ट्रस्ट मॅनेजमेंट सिस्टीम्स (ERP)',
      advancedBadge: 'प्रगत व्यवस्थापन प्रणाली',
      advancedSubtitle: 'तुमच्या दैनंदिन कामकाजासाठी तयार केलेली खास डिजिटल प्रणाली.',
      advancedCapabilities: [
        {
          title: 'पोर्टल मॅनेजमेंट',
          description: 'शैक्षणिक निकाल, गुणवत्ता यादी, सूचना फलक आणि प्राध्यापक डिरेक्टरी व्यवस्थापन.',
        },
        {
          title: 'इन्व्हेंटरी & सेवा ट्रॅकिंग',
          description: 'थेट स्टॉक व्यवस्थापन, देणग्या आणि स्वयंसेवक सेवा नोंदणी.',
        },
        {
          title: 'कर्मचारी वेळापत्रक & उपस्थिती',
          description: 'कामाचे नियोजन, हजेरी आणि साधी कार्यप्रदर्शन नोंद.',
        },
        {
          title: 'ग्राहक & भाविक संबंध (CRM)',
          description: 'ऑनलाइन अपॉइंटमेंट बुकिंग, नोंदणी आणि सुरक्षित डेटाबेस व्यवस्थापन.',
        },
        {
          title: 'ॲनालिटिक्स आणि रिपोर्ट्स',
          description: 'दैनिक कामकाज, जमा-खर्च आणि थेट स्पष्ट व्हिज्युअल डॅशबोर्ड.',
        },
        {
          title: 'ऑनलाइन पेमेंट & डिजिटल पावत्या',
          description: 'सुरक्षित झटपट पेमेंट, नोंदणी फी आणि तत्काळ डिजिटल पावत्या.',
        },
      ],
    },
    projects: {
      heading: 'अलीकडील',
      headingAccent: 'कामे',
      subheading: 'आम्हाला अभिमान असलेले काही निवडक प्रकल्प.',
      liveProject: 'साइट पहा',
      scrollHint: 'संपूर्ण पान पाहण्यासाठी कर्सर ठेवा',
      whatWeBuilt: 'आम्ही काय बनवले',
    },
    expect: {
      heading: 'तुम्ही आमच्याकडून काय अपेक्षा करू शकता',
      items: [
        'प्रत्येक टप्प्यावर स्पष्ट, प्रामाणिक आणि पारदर्शक संवाद',
        'वेळेवर जलद डिलिव्हरी आणि खात्रीशीर सहकार्य',
        'तुमच्या खऱ्या गरजांनुसार व्यावहारिक आणि सोपे उपाय',
        'कोणताही अनावश्यक गोंधळ किंवा जड कोड नाही',
      ],
    },
    contact: {
      headingPart1: 'तुमच्या प्रकल्पाबद्दल',
      headingPart2: '',
      headingAccent: 'बोलूया',
      subtitle: 'तुमच्या मनात एखादा प्रकल्प आहे का? आम्हाला ऐकायला आवडेल. तुम्हाला काय तयार करायचे आहे ते सांगा.',
      emailLabel: 'थेट ईमेल करा',
      phoneLabel: 'थेट कॉल करा',
      namePlaceholder: 'तुमचे नाव',
      emailPlaceholder: 'तुमचा ईमेल पत्ता',
      phonePlaceholder: 'फोन नंबर (ऐच्छिक)',
      messagePlaceholder: 'तुमच्या प्रकल्पाबद्दल, उद्दिष्टांबद्दल आणि वेळेबद्दल सांगा...',
      submitBtn: 'संदेश पाठवा',
      submittingBtn: 'पाठवत आहे...',
      successMessage: 'धन्यवाद! आम्हाला तुमचा संदेश मिळाला आहे, आम्ही २४ तासांच्या आत संपर्क करू.',
      errorMessage: 'काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा किंवा व्हॉट्सॲपवर संपर्क साधा.',
      whatsappBtn: 'व्हॉट्सॲपवर चॅट करा',
      directChat: 'व्हॉट्सॲपवर सर्वात जलद प्रतिसाद',
      responseSpeed: 'सामान्यतः १ तासाच्या आत उत्तर दिले जाते',
    },
    footer: {
      tagline: 'मनाला भावणारे सॉफ्टवेअर, वेबसाइट्स आणि AI.',
      copyright: 'Atindra Technology Private Limited. सर्व हक्क राखीव.',
      allRightsReserved: 'महाराष्ट्रात आपुलकीने तयार केलेले.',
      termsLink: 'अटी व शर्ती',
      privacyLink: 'गोपनीयता धोरण',
      brandOf: 'Dual Axis हा खालील कंपनीचा ब्रँड आहे:',
      registeredOfficeLabel: 'नोंदणीकृत कार्यालय',
      contactTitle: 'संपर्क',
      emailLabel: 'ईमेल',
      phoneLabel: 'फोन',
      quickLinksTitle: 'द्रुत दुवे',
      location: 'महाराष्ट्र, भारत',
    },
    modal: {
      title: 'ड्युअल ॲक्सिस मध्ये आपले स्वागत आहे',
      subtitle: 'कृपया आपली पसंतीची भाषा निवडा',
      englishTitle: 'English (इंग्रजी)',
      englishDesc: 'Calm, thoughtful digital experiences',
      marathiTitle: 'मराठी (Marathi)',
      marathiDesc: 'शांत, विचारपूर्वक आणि दर्जेदार वेबसाइट्स',
      selectBtn: 'निवडा आणि सुरू करा',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
  isLanguageModalOpen: boolean;
  setIsLanguageModalOpen: (open: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('da-language') as Language | null;
      if (saved === 'en' || saved === 'mr') {
        queueMicrotask(() => {
          setLanguageState(saved);
          setIsLanguageModalOpen(false);
        });
      } else {
        queueMicrotask(() => {
          setIsLanguageModalOpen(true);
        });
      }
    } catch {
      // ignore
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('da-language', lang);
    } catch {
      // ignore
    }
    setIsLanguageModalOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'mr' : 'en');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        isLanguageModalOpen,
        setIsLanguageModalOpen,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
