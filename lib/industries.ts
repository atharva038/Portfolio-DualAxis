import type { Language } from '@/context/LanguageContext';
import { MORE_INDUSTRIES } from '@/lib/industries-more';

type Localized = Record<Language, string>;

export interface Item {
  title: Localized;
  text: Localized;
}

export type IndustryIconName =
  | 'education'
  | 'coaching'
  | 'healthcare'
  | 'retail'
  | 'restaurant'
  | 'business'
  | 'realEstate'
  | 'manufacturing'
  | 'hospitality'
  | 'trust'
  | 'portfolio'
  | 'startup';

export interface IndustryFaq {
  q: Localized;
  a: Localized;
}

export interface Industry {
  slug: string;
  /** Short name for the nav dropdown and footer. */
  name: Localized;
  /** One line under the name in the dropdown. */
  blurb: Localized;
  icon: IndustryIconName;
  headline: Localized;
  lede: Localized;
  /** What we build for this industry: title and one line each. */
  builds: Item[];
  /** Where AI saves this kind of customer time: three items. */
  ai: Item[];
  /** Ids from lib/work.ts: real client systems built for this industry. Empty when there are none yet. */
  projects: string[];
  /** Ids from lib/work.ts: live systems for other industries that use the same building blocks. */
  related?: string[];
  faqs: IndustryFaq[];
  ctaTitle: Localized;
  seo: { title: string; description: string };
}

/** Industries with live client work of our own. */
const PROVEN_INDUSTRIES: Industry[] = [
  {
    slug: 'education',
    name: { en: 'Education & EdTech', mr: 'शिक्षण आणि EdTech' },
    blurb: {
      en: 'College websites, CMS, student portals and ERP',
      mr: 'कॉलेज वेबसाइट, CMS, विद्यार्थी पोर्टल आणि ERP',
    },
    icon: 'education',
    headline: {
      en: 'Websites and ERP for colleges and schools.',
      mr: 'कॉलेज आणि शाळांसाठी वेबसाइट आणि ERP.',
    },
    lede: {
      en: 'An official website your staff can update themselves, with portals for students, exams and admissions behind it.',
      mr: 'तुमचा स्टाफ स्वतः अपडेट करू शकेल अशी अधिकृत वेबसाइट, आणि त्यामागे विद्यार्थी, परीक्षा आणि प्रवेशासाठी पोर्टल.',
    },
    builds: [
      {
        title: { en: 'Institute website and CMS', mr: 'संस्थेची वेबसाइट आणि CMS' },
        text: {
          en: 'Departments, notices, news and events, updated by your own staff without any code.',
          mr: 'विभाग, सूचना, बातम्या आणि कार्यक्रम, कोणत्याही कोडशिवाय तुमचा स्टाफ स्वतः अपडेट करतो.',
        },
      },
      {
        title: { en: 'Student portal', mr: 'विद्यार्थी पोर्टल' },
        text: {
          en: 'One login for timetables, results, documents and announcements.',
          mr: 'वेळापत्रक, निकाल, कागदपत्रे आणि सूचनांसाठी एकच लॉगिन.',
        },
      },
      {
        title: { en: 'Examinations', mr: 'परीक्षा विभाग' },
        text: {
          en: 'Exam schedules, results and an archive of past papers in one place.',
          mr: 'परीक्षेचे वेळापत्रक, निकाल आणि जुन्या प्रश्नपत्रिकांचा संग्रह एकाच ठिकाणी.',
        },
      },
      {
        title: { en: 'Admissions', mr: 'प्रवेश प्रक्रिया' },
        text: {
          en: 'Online applications, document checks and merit lists.',
          mr: 'ऑनलाइन अर्ज, कागदपत्र तपासणी आणि गुणवत्ता यादी.',
        },
      },
      {
        title: { en: 'Faculty and research', mr: 'प्राध्यापक आणि संशोधन' },
        text: {
          en: 'A faculty directory with profiles, publications and research projects.',
          mr: 'प्रोफाइल, प्रकाशने आणि संशोधन प्रकल्पांसह प्राध्यापक डिरेक्टरी.',
        },
      },
      {
        title: { en: 'Accreditation pages', mr: 'मान्यता आणि मानांकन' },
        text: {
          en: 'NAAC, NBA and NIRF documents organised so reviewers find them quickly.',
          mr: 'NAAC, NBA आणि NIRF ची कागदपत्रे अशी मांडलेली की तपासणाऱ्यांना पटकन सापडतील.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Admissions assistant', mr: 'प्रवेश सहाय्यक' },
        text: {
          en: 'A chat assistant that answers questions about courses, fees and dates from your own documents.',
          mr: 'अभ्यासक्रम, फी आणि तारखांबद्दलच्या प्रश्नांना तुमच्याच कागदपत्रांमधून उत्तर देणारा चॅट सहाय्यक.',
        },
      },
      {
        title: { en: 'Result analysis', mr: 'निकाल विश्लेषण' },
        text: {
          en: 'Automatic summaries of results by subject and class, ready for meetings and reports.',
          mr: 'विषय आणि वर्गानुसार निकालांचा आपोआप सारांश, बैठका आणि अहवालांसाठी तयार.',
        },
      },
      {
        title: { en: 'Notices in every language', mr: 'प्रत्येक भाषेत सूचना' },
        text: {
          en: 'Write a notice once in English and publish it in Marathi and Hindi as well.',
          mr: 'सूचना एकदाच इंग्रजीत लिहा आणि ती मराठी व हिंदीतही प्रकाशित करा.',
        },
      },
    ],
    projects: ['sggs'],
    faqs: [
      {
        q: { en: 'Can our staff update the website themselves?', mr: 'आमचा स्टाफ वेबसाइट स्वतः अपडेट करू शकेल का?' },
        a: {
          en: 'Yes. Notices, news, events and department pages are edited from a simple admin panel, and we train your team to use it.',
          mr: 'हो. सूचना, बातम्या, कार्यक्रम आणि विभागांची पाने एका सोप्या ॲडमिन पॅनेलमधून बदलता येतात, आणि आम्ही तुमच्या टीमला त्याचे प्रशिक्षण देतो.',
        },
      },
      {
        q: {
          en: 'Can you move content from our old website?',
          mr: 'जुन्या वेबसाइटवरील माहिती तुम्ही नवीन वेबसाइटवर आणाल का?',
        },
        a: {
          en: 'Yes. We move your existing pages, documents and images across, and keep important links working.',
          mr: 'हो. आम्ही तुमची सध्याची पाने, कागदपत्रे आणि फोटो नवीन वेबसाइटवर आणतो, आणि महत्त्वाच्या लिंक्स चालू ठेवतो.',
        },
      },
      {
        q: { en: 'Do we have to build everything at once?', mr: 'सगळे एकदमच बनवावे लागेल का?' },
        a: {
          en: 'No. Most institutes start with the website and add portals like exams or admissions in later phases.',
          mr: 'नाही. बहुतेक संस्था आधी वेबसाइटपासून सुरुवात करतात आणि परीक्षा किंवा प्रवेशासारखी पोर्टल पुढच्या टप्प्यांमध्ये जोडतात.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your institute', mr: 'तुमच्या संस्थेबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Websites, CMS and ERP for colleges and schools',
      description:
        'Dual Axis builds official websites, CMS, student portals, examination and admissions systems for colleges and schools in India.',
    },
  },
  {
    slug: 'religious-trusts',
    name: { en: 'Religious & charitable trusts', mr: 'धार्मिक आणि धर्मादाय ट्रस्ट' },
    blurb: {
      en: 'Portals for gurudwaras, temples and trusts',
      mr: 'गुरुद्वारा, मंदिर आणि ट्रस्टसाठी पोर्टल',
    },
    icon: 'trust',
    headline: {
      en: 'Digital portals for gurudwaras, temples and trusts.',
      mr: 'गुरुद्वारा, मंदिर आणि ट्रस्टसाठी डिजिटल पोर्टल.',
    },
    lede: {
      en: 'Share history and live darshan with devotees, and run seva, donations and records from one transparent system.',
      mr: 'भाविकांपर्यंत इतिहास आणि थेट दर्शन पोहोचवा, आणि सेवा, देणग्या आणि नोंदी एकाच पारदर्शक प्रणालीतून सांभाळा.',
    },
    builds: [
      {
        title: { en: 'Official website', mr: 'अधिकृत वेबसाइट' },
        text: {
          en: 'History, daily programme, events and visitor information in your own languages.',
          mr: 'इतिहास, दैनंदिन कार्यक्रम, उत्सव आणि भाविकांसाठी माहिती, तुमच्या भाषांमध्ये.',
        },
      },
      {
        title: { en: 'Live audio and video', mr: 'थेट ऑडिओ आणि व्हिडिओ' },
        text: {
          en: 'Live Gurbani, kirtan or aarti streams that devotees can open from anywhere.',
          mr: 'थेट गुरबाणी, कीर्तन किंवा आरती, भाविक कुठूनही ऐकू आणि पाहू शकतात.',
        },
      },
      {
        title: { en: 'Seva and langar tracking', mr: 'सेवा आणि लंगर नोंदी' },
        text: {
          en: 'Plan seva, record langar supplies and see stock at a glance.',
          mr: 'सेवेचे नियोजन, लंगर साहित्याच्या नोंदी आणि साठा एका नजरेत.',
        },
      },
      {
        title: { en: 'Donations and receipts', mr: 'देणग्या आणि पावत्या' },
        text: {
          en: 'Record every donation with a proper receipt, ready for audits and trust reports.',
          mr: 'प्रत्येक देणगीची नोंद आणि योग्य पावती, ऑडिट आणि ट्रस्ट अहवालांसाठी तयार.',
        },
      },
      {
        title: { en: 'Devotee portal', mr: 'भाविक पोर्टल' },
        text: {
          en: 'Bookings, announcements and updates for the sangat in one place.',
          mr: 'बुकिंग, सूचना आणि संगतसाठीचे अपडेट्स एकाच ठिकाणी.',
        },
      },
      {
        title: { en: 'Trust administration', mr: 'ट्रस्ट प्रशासन' },
        text: {
          en: 'Volunteers, staff and committee records with access for the right people only.',
          mr: 'स्वयंसेवक, कर्मचारी आणि समितीच्या नोंदी, फक्त योग्य व्यक्तींना प्रवेश.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Devotee help desk', mr: 'भाविक मदत केंद्र' },
        text: {
          en: 'A chat assistant that answers questions about timings, events and stay arrangements, day and night.',
          mr: 'वेळा, उत्सव आणि निवास व्यवस्थेबद्दलच्या प्रश्नांना दिवसरात्र उत्तर देणारा चॅट सहाय्यक.',
        },
      },
      {
        title: { en: 'Announcements translated', mr: 'घोषणांचे भाषांतर' },
        text: {
          en: 'Publish one announcement in Punjabi, Hindi, Marathi and English together.',
          mr: 'एकच घोषणा पंजाबी, हिंदी, मराठी आणि इंग्रजीत एकत्र प्रकाशित करा.',
        },
      },
      {
        title: { en: 'Reports for the committee', mr: 'समितीसाठी अहवाल' },
        text: {
          en: 'Monthly summaries of donations, langar stock and expenses written for you.',
          mr: 'देणग्या, लंगर साठा आणि खर्चाचे मासिक सारांश आपोआप तयार.',
        },
      },
    ],
    projects: ['nanaksar'],
    faqs: [
      {
        q: { en: 'Can the website be in Punjabi, Hindi or Marathi?', mr: 'वेबसाइट पंजाबी, हिंदी किंवा मराठीत असू शकते का?' },
        a: {
          en: 'Yes. We build multilingual websites so devotees can switch to the language they read best.',
          mr: 'हो. आम्ही बहुभाषिक वेबसाइट बनवतो, त्यामुळे भाविक त्यांना सोयीची भाषा निवडू शकतात.',
        },
      },
      {
        q: { en: 'Who can see the donation and stock records?', mr: 'देणगी आणि साठ्याच्या नोंदी कोण पाहू शकते?' },
        a: {
          en: 'Only the people you choose. Each committee member or staff member gets their own login and access level.',
          mr: 'फक्त तुम्ही निवडलेल्या व्यक्ती. प्रत्येक समिती सदस्य किंवा कर्मचाऱ्याला स्वतंत्र लॉगिन आणि ठरावीक प्रवेश मिळतो.',
        },
      },
      {
        q: { en: 'Will you help after the launch?', mr: 'वेबसाइट सुरू झाल्यानंतरही तुम्ही मदत कराल का?' },
        a: {
          en: 'Yes. We stay available for updates, festival pages and fixes after the site goes live.',
          mr: 'हो. वेबसाइट सुरू झाल्यानंतरही अपडेट्स, उत्सवांची पाने आणि दुरुस्तीसाठी आम्ही उपलब्ध असतो.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your trust', mr: 'तुमच्या ट्रस्टबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Websites and management systems for gurudwaras, temples and trusts',
      description:
        'Dual Axis builds websites, live streaming pages, seva, langar and donation management systems for religious and charitable trusts.',
    },
  },
  {
    slug: 'portfolios',
    name: { en: 'Portfolios & creative studios', mr: 'पोर्टफोलिओ आणि क्रिएटिव्ह स्टुडिओ' },
    blurb: {
      en: 'For photographers, artists and professionals',
      mr: 'फोटोग्राफर, कलाकार आणि व्यावसायिकांसाठी',
    },
    icon: 'portfolio',
    headline: {
      en: 'Portfolio websites that let your work speak.',
      mr: 'तुमचे काम स्वतः बोलेल अशी पोर्टफोलिओ वेबसाइट.',
    },
    lede: {
      en: 'Fast galleries, a clear story about you and an easy way for clients to book.',
      mr: 'वेगवान गॅलरी, तुमची स्पष्ट ओळख आणि क्लायंटना सहज बुकिंग करण्याचा मार्ग.',
    },
    builds: [
      {
        title: { en: 'Galleries', mr: 'गॅलरी' },
        text: {
          en: 'Masonry and full screen galleries that load fast without losing image quality.',
          mr: 'फोटोची गुणवत्ता न घालवता पटकन उघडणाऱ्या मेसनरी आणि फुल स्क्रीन गॅलरी.',
        },
      },
      {
        title: { en: 'Categories and stories', mr: 'श्रेणी आणि कथा' },
        text: {
          en: 'Weddings, portraits, events or projects, each with its own page.',
          mr: 'लग्न, पोर्ट्रेट, कार्यक्रम किंवा प्रकल्प, प्रत्येकासाठी स्वतंत्र पान.',
        },
      },
      {
        title: { en: 'Client proofing', mr: 'क्लायंट प्रूफिंग' },
        text: {
          en: 'Private galleries where clients view and pick their photos.',
          mr: 'खाजगी गॅलरी जिथे क्लायंट त्यांचे फोटो पाहून निवडतात.',
        },
      },
      {
        title: { en: 'Booking enquiries', mr: 'बुकिंग चौकशी' },
        text: {
          en: 'An enquiry form and WhatsApp button that bring clients straight to you.',
          mr: 'चौकशी फॉर्म आणि WhatsApp बटण, ज्यातून क्लायंट थेट तुमच्याकडे येतात.',
        },
      },
      {
        title: { en: 'Services and packages', mr: 'सेवा आणि पॅकेजेस' },
        text: {
          en: 'Clear packages so clients know what they are booking.',
          mr: 'स्पष्ट पॅकेजेस, त्यामुळे क्लायंटना काय बुक करत आहेत ते कळते.',
        },
      },
      {
        title: { en: 'Found on Google', mr: 'Google वर सापडणारी' },
        text: {
          en: 'Search friendly pages so people nearby find you when they look.',
          mr: 'सर्चसाठी तयार पाने, त्यामुळे जवळचे लोक शोधताना तुम्ही सापडता.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Photos sorted for you', mr: 'फोटो आपोआप वर्गवारी' },
        text: {
          en: 'New uploads are tagged and grouped by event, place or style automatically.',
          mr: 'नवीन अपलोड केलेले फोटो कार्यक्रम, ठिकाण किंवा शैलीनुसार आपोआप टॅग आणि गट केले जातात.',
        },
      },
      {
        title: { en: 'Descriptions for Google', mr: 'Google साठी वर्णन' },
        text: {
          en: 'Image descriptions and page text drafted for search, which you approve.',
          mr: 'सर्चसाठी फोटोंचे वर्णन आणि पानांचा मजकूर तयार, तुम्ही फक्त मंजूर करा.',
        },
      },
      {
        title: { en: 'Enquiry replies', mr: 'चौकशीला उत्तर' },
        text: {
          en: 'An assistant that answers package and availability questions and passes serious leads to you.',
          mr: 'पॅकेज आणि उपलब्धतेबद्दल उत्तर देणारा सहाय्यक, जो गंभीर चौकशी तुमच्याकडे पाठवतो.',
        },
      },
    ],
    projects: ['serene'],
    faqs: [
      {
        q: { en: 'Can I add new work myself?', mr: 'मी नवीन काम स्वतः जोडू शकेन का?' },
        a: {
          en: 'Yes. You can upload new photos and projects yourself, and we show you how.',
          mr: 'हो. तुम्ही नवीन फोटो आणि प्रकल्प स्वतः अपलोड करू शकता, आणि ते कसे करायचे ते आम्ही दाखवतो.',
        },
      },
      {
        q: { en: 'Will large photos slow the website down?', mr: 'मोठ्या फोटोंमुळे वेबसाइट हळू होईल का?' },
        a: {
          en: 'No. Images are resized and compressed for each screen, so galleries stay fast on phones.',
          mr: 'नाही. प्रत्येक स्क्रीनसाठी फोटो योग्य आकारात आणि कॉम्प्रेस करून दाखवले जातात, त्यामुळे फोनवरही गॅलरी वेगवान राहते.',
        },
      },
      {
        q: { en: 'Can I use my own domain name?', mr: 'मी माझे स्वतःचे डोमेन नाव वापरू शकेन का?' },
        a: {
          en: 'Yes. We connect the website to your own domain and help you buy one if you do not have it yet.',
          mr: 'हो. आम्ही वेबसाइट तुमच्या डोमेनला जोडतो, आणि डोमेन नसेल तर ते घेण्यासाठी मदत करतो.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your work', mr: 'तुमच्या कामाबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Portfolio websites for photographers, artists and professionals',
      description:
        'Dual Axis builds fast portfolio websites with galleries, client proofing and booking enquiries for photographers, artists and creative studios.',
    },
  },
  {
    slug: 'local-business',
    name: { en: 'Salons, gyms & local business', mr: 'सलून, जिम आणि स्थानिक व्यवसाय' },
    blurb: {
      en: 'Booking, service menus and enquiries',
      mr: 'बुकिंग, सेवांची यादी आणि चौकशी',
    },
    icon: 'business',
    headline: {
      en: 'Websites that bring local customers to your door.',
      mr: 'स्थानिक ग्राहकांना तुमच्यापर्यंत आणणाऱ्या वेबसाइट.',
    },
    lede: {
      en: 'Show your services and prices, take bookings online and answer enquiries on WhatsApp.',
      mr: 'तुमच्या सेवा आणि दर दाखवा, ऑनलाइन बुकिंग घ्या आणि WhatsApp वर चौकशीला उत्तर द्या.',
    },
    builds: [
      {
        title: { en: 'Online booking', mr: 'ऑनलाइन बुकिंग' },
        text: {
          en: 'Customers pick a service and a free time slot, and you get a confirmation.',
          mr: 'ग्राहक सेवा आणि मोकळी वेळ निवडतात, आणि तुम्हाला खात्रीचा संदेश मिळतो.',
        },
      },
      {
        title: { en: 'Services and prices', mr: 'सेवा आणि दर' },
        text: {
          en: 'A clear menu of treatments, plans or packages that you can update.',
          mr: 'उपचार, प्लॅन किंवा पॅकेजेसची स्पष्ट यादी, जी तुम्ही बदलू शकता.',
        },
      },
      {
        title: { en: 'WhatsApp enquiries', mr: 'WhatsApp चौकशी' },
        text: {
          en: 'One tap from the website to a WhatsApp chat with you.',
          mr: 'वेबसाइटवरून एका टॅपमध्ये तुमच्याशी WhatsApp चॅट.',
        },
      },
      {
        title: { en: 'Gallery and team', mr: 'गॅलरी आणि टीम' },
        text: {
          en: 'Photos of your space, your work and the people customers will meet.',
          mr: 'तुमची जागा, तुमचे काम आणि ग्राहक ज्यांना भेटतील त्या टीमचे फोटो.',
        },
      },
      {
        title: { en: 'Memberships and offers', mr: 'मेंबरशिप आणि ऑफर्स' },
        text: {
          en: 'Plans, seasonal offers and bridal or event packages on their own pages.',
          mr: 'प्लॅन, सणासुदीच्या ऑफर्स आणि ब्रायडल किंवा कार्यक्रम पॅकेजेस स्वतंत्र पानांवर.',
        },
      },
      {
        title: { en: 'Found on Google Maps', mr: 'Google Maps वर सापडणारे' },
        text: {
          en: 'Your address, hours and directions set up so nearby customers find you.',
          mr: 'पत्ता, वेळा आणि दिशा अशा प्रकारे की जवळचे ग्राहक तुम्हाला शोधू शकतील.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'WhatsApp assistant', mr: 'WhatsApp सहाय्यक' },
        text: {
          en: 'Answers prices and timings and books appointments on WhatsApp, even after hours.',
          mr: 'दर आणि वेळा सांगतो आणि WhatsApp वर अपॉइंटमेंट बुक करतो, दुकान बंद असतानाही.',
        },
      },
      {
        title: { en: 'Reminders and follow ups', mr: 'आठवण आणि फॉलो-अप' },
        text: {
          en: 'Automatic reminders before visits and renewal messages for members.',
          mr: 'भेटीपूर्वी आपोआप आठवण आणि मेंबर्सना नूतनीकरणाचे संदेश.',
        },
      },
      {
        title: { en: 'Replies to reviews', mr: 'रिव्ह्यूला उत्तर' },
        text: {
          en: 'Polite reply drafts for Google reviews that you can send with one tap.',
          mr: 'Google रिव्ह्यूसाठी नम्र उत्तरांचे मसुदे, एका टॅपमध्ये पाठवा.',
        },
      },
    ],
    projects: ['beauty', 'gym'],
    faqs: [
      {
        q: { en: 'Do I need a website if I already use Instagram?', mr: 'माझे Instagram आधीच आहे, मग वेबसाइट हवी का?' },
        a: {
          en: 'A website gives customers your prices, timings and a booking button in one place, and helps you show up on Google.',
          mr: 'वेबसाइटवर ग्राहकांना दर, वेळा आणि बुकिंग बटण एकाच ठिकाणी मिळते, आणि तुम्ही Google वर दिसता.',
        },
      },
      {
        q: { en: 'Can I change prices and offers myself?', mr: 'मी दर आणि ऑफर्स स्वतः बदलू शकेन का?' },
        a: {
          en: 'Yes. Services, prices and offers are easy to edit, and we show you how.',
          mr: 'हो. सेवा, दर आणि ऑफर्स सहज बदलता येतात, आणि ते कसे करायचे ते आम्ही दाखवतो.',
        },
      },
      {
        q: { en: 'Will it work well on phones?', mr: 'वेबसाइट फोनवर नीट चालेल का?' },
        a: {
          en: 'Yes. Most of your customers will visit on a phone, so every page is designed for phones first.',
          mr: 'हो. तुमचे बहुतेक ग्राहक फोनवरून येतात, म्हणून प्रत्येक पान आधी फोनसाठी डिझाइन केले जाते.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your business', mr: 'तुमच्या व्यवसायाबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Websites with online booking for salons, gyms and local businesses',
      description:
        'Dual Axis builds websites with online booking, service menus and WhatsApp enquiries for salons, gyms and local businesses.',
    },
  },
];

/** Display order for the nav, footer and index page. */
const ORDER = [
  'education',
  'coaching',
  'healthcare',
  'retail',
  'restaurants',
  'local-business',
  'real-estate',
  'manufacturing',
  'hospitality',
  'religious-trusts',
  'portfolios',
  'startups',
];

export const INDUSTRIES: Industry[] = [...PROVEN_INDUSTRIES, ...MORE_INDUSTRIES].sort(
  (a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug),
);

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}

/** Interface text for the industry pages and the nav dropdown. */
export const INDUSTRY_UI = {
  navLabel: { en: 'Industries', mr: 'क्षेत्रे' },
  allIndustries: { en: 'Industries we serve', mr: 'आम्ही सेवा देत असलेली क्षेत्रे' },
  buildsTitle: { en: 'What we build', mr: 'आम्ही काय बनवतो' },
  buildsLede: {
    en: 'Pick what you need now and add the rest later.',
    mr: 'आत्ता हवे ते निवडा, बाकीचे नंतर जोडा.',
  },
  indexTitle: { en: 'Software for the way your industry works.', mr: 'तुमच्या क्षेत्राच्या कामानुसार सॉफ्टवेअर.' },
  indexLede: {
    en: 'Websites, apps, ERP and AI for twelve kinds of organisations. Pick yours to see what we build.',
    mr: 'बारा प्रकारच्या संस्थांसाठी वेबसाइट, ॲप्स, ERP आणि AI. तुमचे क्षेत्र निवडा आणि आम्ही काय बनवतो ते पाहा.',
  },
  viewAll: { en: 'See all industries', mr: 'सर्व क्षेत्रे पाहा' },
  scopeTitle: { en: 'What a first build can include', mr: 'पहिल्या टप्प्यात काय असू शकते' },
  aiTitle: { en: 'Where AI helps', mr: 'AI कुठे मदत करते' },
  aiLede: {
    en: 'Practical AI that saves your team time, always with a person checking the result.',
    mr: 'तुमच्या टीमचा वेळ वाचवणारे व्यावहारिक AI, निकाल नेहमी एखादी व्यक्ती तपासते.',
  },
  relatedTitle: { en: 'Work that shows how we build', mr: 'आम्ही कसे बनवतो हे दाखवणारे काम' },
  relatedLede: {
    en: 'Live systems we built for other clients, using the same building blocks: portals, records, bookings and admin panels.',
    mr: 'इतर क्लायंटसाठी आम्ही बनवलेल्या चालू प्रणाली, त्याच घटकांपासून: पोर्टल, नोंदी, बुकिंग आणि ॲडमिन पॅनेल.',
  },
  workTitle: { en: 'Live client work', mr: 'प्रत्यक्ष क्लायंट प्रकल्प' },
  workLede: {
    en: 'Systems we built that are running today.',
    mr: 'आम्ही बनवलेल्या आणि आज चालू असलेल्या प्रणाली.',
  },
  processTitle: { en: 'How we work', mr: 'आम्ही कसे काम करतो' },
  process: [
    {
      title: { en: 'Talk', mr: 'चर्चा' },
      text: {
        en: 'A call or meeting to understand what you need.',
        mr: 'तुमची गरज समजून घेण्यासाठी कॉल किंवा भेट.',
      },
    },
    {
      title: { en: 'Plan and quote', mr: 'नियोजन आणि कोटेशन' },
      text: {
        en: 'A written scope, timeline and price before any work starts.',
        mr: 'काम सुरू करण्यापूर्वी लेखी स्कोप, वेळापत्रक आणि किंमत.',
      },
    },
    {
      title: { en: 'Build and review', mr: 'निर्मिती आणि तपासणी' },
      text: {
        en: 'You see progress as we build and tell us what to change.',
        mr: 'काम होत असताना तुम्ही प्रगती पाहता आणि बदल सांगता.',
      },
    },
    {
      title: { en: 'Launch and support', mr: 'सुरुवात आणि सपोर्ट' },
      text: {
        en: 'We go live, train your team and stay available for updates.',
        mr: 'आम्ही वेबसाइट सुरू करतो, टीमला प्रशिक्षण देतो आणि अपडेट्ससाठी उपलब्ध राहतो.',
      },
    },
  ],
  faqTitle: { en: 'Common questions', mr: 'नेहमीचे प्रश्न' },
  ctaLede: {
    en: 'Share what you have in mind and we will reply within a day.',
    mr: 'तुमच्या मनात काय आहे ते सांगा, आम्ही एका दिवसात उत्तर देऊ.',
  },
  otherTitle: { en: 'Other industries', mr: 'इतर क्षेत्रे' },
} as const;
