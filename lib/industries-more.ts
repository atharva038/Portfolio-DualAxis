import type { Industry } from '@/lib/industries';

/**
 * Industries we build for where we have no client system of our own to show yet.
 * Their pages show related work from other industries instead, labelled as such.
 * Never add a project id to `projects` here unless that client exists.
 */
export const MORE_INDUSTRIES: Industry[] = [
  {
    slug: 'coaching',
    name: { en: 'Coaching & tuition classes', mr: 'कोचिंग आणि क्लासेस' },
    blurb: {
      en: 'Batches, fees, online tests and parent updates',
      mr: 'बॅच, फी, ऑनलाइन टेस्ट आणि पालकांना अपडेट्स',
    },
    icon: 'coaching',
    headline: {
      en: 'Software that runs your coaching class.',
      mr: 'तुमचा कोचिंग क्लास चालवणारे सॉफ्टवेअर.',
    },
    lede: {
      en: 'Admissions, batches, fees, tests and results in one app, with parents kept informed on WhatsApp.',
      mr: 'प्रवेश, बॅच, फी, टेस्ट आणि निकाल एकाच ॲपमध्ये, आणि पालकांना WhatsApp वर माहिती.',
    },
    builds: [
      {
        title: { en: 'Class website', mr: 'क्लासची वेबसाइट' },
        text: {
          en: 'Courses, faculty, toppers and an enquiry form that reaches you on WhatsApp.',
          mr: 'कोर्सेस, शिक्षक, टॉपर्स आणि WhatsApp वर पोहोचणारा चौकशी फॉर्म.',
        },
      },
      {
        title: { en: 'Batches and attendance', mr: 'बॅच आणि हजेरी' },
        text: {
          en: 'Students grouped by batch, with attendance marked from a phone.',
          mr: 'बॅचनुसार विद्यार्थी, आणि फोनवरून हजेरी.',
        },
      },
      {
        title: { en: 'Fees and receipts', mr: 'फी आणि पावत्या' },
        text: {
          en: 'Instalments, online payment, receipts and a list of pending fees.',
          mr: 'हप्ते, ऑनलाइन पेमेंट, पावत्या आणि बाकी फीची यादी.',
        },
      },
      {
        title: { en: 'Online tests', mr: 'ऑनलाइन टेस्ट' },
        text: {
          en: 'MCQ tests with timers, instant marks and rank lists for each batch.',
          mr: 'टायमरसह MCQ टेस्ट, लगेच गुण आणि प्रत्येक बॅचची रँक लिस्ट.',
        },
      },
      {
        title: { en: 'Student and parent app', mr: 'विद्यार्थी आणि पालक ॲप' },
        text: {
          en: 'Timetable, notes, results and notices on the phone.',
          mr: 'वेळापत्रक, नोट्स, निकाल आणि सूचना फोनवर.',
        },
      },
      {
        title: { en: 'Recorded lectures', mr: 'रेकॉर्ड केलेली लेक्चर्स' },
        text: {
          en: 'Videos and PDFs that only enrolled students can open.',
          mr: 'फक्त प्रवेश घेतलेले विद्यार्थीच उघडू शकतील असे व्हिडिओ आणि PDF.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Question papers drafted', mr: 'प्रश्नपत्रिका तयार' },
        text: {
          en: 'Generate practice questions from a chapter, then review and edit them before use.',
          mr: 'धड्यावरून सरावाचे प्रश्न तयार करा, आणि वापरण्यापूर्वी तपासून बदला.',
        },
      },
      {
        title: { en: 'Doubt solving assistant', mr: 'शंका निरसन सहाय्यक' },
        text: {
          en: 'Students ask doubts at night and get answers from your own notes.',
          mr: 'विद्यार्थी रात्रीही शंका विचारतात आणि तुमच्याच नोट्समधून उत्तर मिळते.',
        },
      },
      {
        title: { en: 'Progress reports', mr: 'प्रगती अहवाल' },
        text: {
          en: 'A short report for each parent on marks, attendance and weak topics.',
          mr: 'प्रत्येक पालकासाठी गुण, हजेरी आणि कच्च्या विषयांचा छोटा अहवाल.',
        },
      },
    ],
    projects: [],
    related: ['sggs'],
    faqs: [
      {
        q: { en: 'Can parents see attendance and marks?', mr: 'पालकांना हजेरी आणि गुण दिसतील का?' },
        a: {
          en: 'Yes. Parents get their own login, and can also receive updates on WhatsApp.',
          mr: 'हो. पालकांना स्वतंत्र लॉगिन मिळते, आणि WhatsApp वरही अपडेट्स मिळू शकतात.',
        },
      },
      {
        q: { en: 'Can students share recorded lectures?', mr: 'विद्यार्थी लेक्चर्स इतरांना शेअर करू शकतील का?' },
        a: {
          en: 'Videos open only after login and cannot be downloaded from the app, which makes sharing much harder.',
          mr: 'व्हिडिओ फक्त लॉगिननंतर उघडतात आणि ॲपमधून डाउनलोड होत नाहीत, त्यामुळे शेअर करणे खूप कठीण होते.',
        },
      },
      {
        q: { en: 'We have several branches. Will it work?', mr: 'आमच्या अनेक शाखा आहेत. चालेल का?' },
        a: {
          en: 'Yes. Each branch sees its own students and fees, and you see all of them together.',
          mr: 'हो. प्रत्येक शाखा स्वतःचे विद्यार्थी आणि फी पाहते, आणि तुम्ही सर्व एकत्र पाहता.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your classes', mr: 'तुमच्या क्लासेसबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Coaching class management software, apps and websites',
      description:
        'Dual Axis builds websites, apps and management software for coaching and tuition classes: batches, fees, online tests, attendance and parent updates.',
    },
  },
  {
    slug: 'healthcare',
    name: { en: 'Hospitals & clinics', mr: 'हॉस्पिटल आणि क्लिनिक' },
    blurb: {
      en: 'Appointments, patient records and billing',
      mr: 'अपॉइंटमेंट, रुग्ण नोंदी आणि बिलिंग',
    },
    icon: 'healthcare',
    headline: {
      en: 'Websites and software for clinics and hospitals.',
      mr: 'क्लिनिक आणि हॉस्पिटलसाठी वेबसाइट आणि सॉफ्टवेअर.',
    },
    lede: {
      en: 'Let patients book online, keep their records in one place and send reports without paperwork.',
      mr: 'रुग्णांना ऑनलाइन अपॉइंटमेंट, त्यांच्या नोंदी एकाच ठिकाणी, आणि कागदाशिवाय रिपोर्ट्स.',
    },
    builds: [
      {
        title: { en: 'Clinic website', mr: 'क्लिनिकची वेबसाइट' },
        text: {
          en: 'Doctors, specialities, timings and directions that patients can trust.',
          mr: 'डॉक्टर, विशेषता, वेळा आणि पत्ता, रुग्णांना विश्वास वाटेल अशा पद्धतीने.',
        },
      },
      {
        title: { en: 'Online appointments', mr: 'ऑनलाइन अपॉइंटमेंट' },
        text: {
          en: 'Patients pick a doctor and a slot, and get a token number on WhatsApp.',
          mr: 'रुग्ण डॉक्टर आणि वेळ निवडतात, आणि WhatsApp वर टोकन नंबर मिळतो.',
        },
      },
      {
        title: { en: 'Patient records', mr: 'रुग्णांच्या नोंदी' },
        text: {
          en: 'Visits, prescriptions and history, open only to the staff you allow.',
          mr: 'भेटी, प्रिस्क्रिप्शन आणि इतिहास, फक्त तुम्ही परवानगी दिलेल्या स्टाफसाठी.',
        },
      },
      {
        title: { en: 'Billing and pharmacy', mr: 'बिलिंग आणि फार्मसी' },
        text: {
          en: 'Bills, GST invoices and medicine stock with expiry alerts.',
          mr: 'बिले, GST इनव्हॉइस आणि एक्सपायरीच्या सूचनेसह औषधांचा साठा.',
        },
      },
      {
        title: { en: 'Lab reports', mr: 'लॅब रिपोर्ट्स' },
        text: {
          en: 'Reports sent to patients as a secure link instead of a printout.',
          mr: 'प्रिंटऐवजी सुरक्षित लिंकद्वारे रुग्णांना रिपोर्ट्स.',
        },
      },
      {
        title: { en: 'Beds and wards', mr: 'बेड आणि वॉर्ड' },
        text: {
          en: 'Admissions, discharges and bed availability for small hospitals.',
          mr: 'छोट्या हॉस्पिटलसाठी दाखल, डिस्चार्ज आणि बेडची उपलब्धता.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Appointment assistant', mr: 'अपॉइंटमेंट सहाय्यक' },
        text: {
          en: 'Answers timing and fee questions on WhatsApp and books the slot.',
          mr: 'WhatsApp वर वेळा आणि फीबद्दल उत्तर देतो आणि वेळ बुक करतो.',
        },
      },
      {
        title: { en: 'Notes from dictation', mr: 'बोलून नोंदी' },
        text: {
          en: 'Doctors speak, and the visit notes are typed for them to check.',
          mr: 'डॉक्टर बोलतात, आणि भेटीच्या नोंदी टाइप होऊन तपासण्यासाठी तयार असतात.',
        },
      },
      {
        title: { en: 'Reports in plain words', mr: 'सोप्या भाषेत रिपोर्ट' },
        text: {
          en: 'A simple Marathi or Hindi explanation alongside the report, reviewed by the doctor.',
          mr: 'रिपोर्टसोबत सोप्या मराठी किंवा हिंदीत माहिती, डॉक्टरांनी तपासलेली.',
        },
      },
    ],
    projects: [],
    related: ['nanaksar', 'beauty'],
    faqs: [
      {
        q: { en: 'Is patient data kept private?', mr: 'रुग्णांची माहिती खाजगी राहते का?' },
        a: {
          en: 'Yes. Every staff member has their own login with limited access, and data is stored on secure servers in India where you need it.',
          mr: 'हो. प्रत्येक स्टाफला मर्यादित प्रवेशासह स्वतंत्र लॉगिन असते, आणि गरज असल्यास माहिती भारतातील सुरक्षित सर्व्हरवर ठेवली जाते.',
        },
      },
      {
        q: { en: 'We are a single doctor clinic. Is this too much?', mr: 'आमचे एकाच डॉक्टरचे क्लिनिक आहे. हे जास्त होईल का?' },
        a: {
          en: 'No. Many clinics start with just a website and online appointments, and add records or billing later.',
          mr: 'नाही. अनेक क्लिनिक फक्त वेबसाइट आणि ऑनलाइन अपॉइंटमेंटपासून सुरुवात करतात, आणि नोंदी किंवा बिलिंग नंतर जोडतात.',
        },
      },
      {
        q: { en: 'Can it work with the software we already use?', mr: 'आम्ही आधी वापरत असलेल्या सॉफ्टवेअरसोबत चालेल का?' },
        a: {
          en: 'Often, yes. Tell us what you use and we will check how to connect it or move your data across.',
          mr: 'बहुतेक वेळा हो. तुम्ही काय वापरता ते सांगा, आम्ही ते कसे जोडायचे किंवा माहिती कशी आणायची ते तपासू.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your clinic', mr: 'तुमच्या क्लिनिकबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Websites, appointment booking and software for clinics and hospitals',
      description:
        'Dual Axis builds clinic websites, online appointment booking, patient records, billing and lab report systems for clinics and hospitals.',
    },
  },
  {
    slug: 'retail',
    name: { en: 'Retail & online stores', mr: 'रिटेल आणि ऑनलाइन स्टोअर' },
    blurb: {
      en: 'Online stores, billing and stock',
      mr: 'ऑनलाइन स्टोअर, बिलिंग आणि साठा',
    },
    icon: 'retail',
    headline: {
      en: 'Sell online and keep stock in order.',
      mr: 'ऑनलाइन विक्री करा आणि साठा नीट ठेवा.',
    },
    lede: {
      en: 'Your own online store, connected to the billing and stock of your shop.',
      mr: 'तुमचे स्वतःचे ऑनलाइन स्टोअर, दुकानातील बिलिंग आणि साठ्याशी जोडलेले.',
    },
    builds: [
      {
        title: { en: 'Online store', mr: 'ऑनलाइन स्टोअर' },
        text: {
          en: 'Products, cart and checkout under your own name and domain.',
          mr: 'तुमच्या नावाने आणि डोमेनवर प्रॉडक्ट्स, कार्ट आणि चेकआउट.',
        },
      },
      {
        title: { en: 'Payments and delivery', mr: 'पेमेंट आणि डिलिव्हरी' },
        text: {
          en: 'UPI, cards and cash on delivery, with courier tracking for customers.',
          mr: 'UPI, कार्ड आणि कॅश ऑन डिलिव्हरी, ग्राहकांसाठी कुरिअर ट्रॅकिंग.',
        },
      },
      {
        title: { en: 'Billing counter', mr: 'बिलिंग काउंटर' },
        text: {
          en: 'Fast GST billing with barcode scanning for the shop.',
          mr: 'दुकानासाठी बारकोड स्कॅनिंगसह जलद GST बिलिंग.',
        },
      },
      {
        title: { en: 'Stock and suppliers', mr: 'साठा आणि पुरवठादार' },
        text: {
          en: 'One stock count for the shop and the website, with low stock alerts.',
          mr: 'दुकान आणि वेबसाइटसाठी एकच साठा, कमी साठ्याची सूचना.',
        },
      },
      {
        title: { en: 'Customers and offers', mr: 'ग्राहक आणि ऑफर्स' },
        text: {
          en: 'Customer history, coupons and offers sent on WhatsApp.',
          mr: 'ग्राहकांचा इतिहास, कूपन्स आणि WhatsApp वर ऑफर्स.',
        },
      },
      {
        title: { en: 'Sales reports', mr: 'विक्री अहवाल' },
        text: {
          en: 'What sold, what did not and what to reorder, every day.',
          mr: 'काय विकले, काय नाही आणि काय पुन्हा मागवायचे, दररोज.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Product listings written', mr: 'प्रॉडक्ट माहिती तयार' },
        text: {
          en: 'Titles and descriptions drafted from a photo and a few details.',
          mr: 'फोटो आणि थोड्या माहितीवरून प्रॉडक्टचे नाव आणि वर्णन तयार.',
        },
      },
      {
        title: { en: 'Reorder suggestions', mr: 'पुन्हा मागवण्याच्या सूचना' },
        text: {
          en: 'Suggested order quantities based on what sold in past weeks.',
          mr: 'मागील आठवड्यांच्या विक्रीवरून किती मागवायचे याची सूचना.',
        },
      },
      {
        title: { en: 'Shopping assistant', mr: 'खरेदी सहाय्यक' },
        text: {
          en: 'Helps customers find the right product and answers order questions.',
          mr: 'ग्राहकांना योग्य प्रॉडक्ट शोधायला मदत करतो आणि ऑर्डरबद्दल उत्तर देतो.',
        },
      },
    ],
    projects: [],
    related: ['nanaksar', 'beauty'],
    faqs: [
      {
        q: {
          en: 'Why not just sell on marketplaces?',
          mr: 'फक्त मार्केटप्लेसवर का विकू नये?',
        },
        a: {
          en: 'You can do both. Your own store keeps the customer relationship with you and saves marketplace commission on repeat orders.',
          mr: 'दोन्ही करू शकता. स्वतःच्या स्टोअरमुळे ग्राहक तुमच्याशी जोडलेला राहतो, आणि पुन्हा येणाऱ्या ऑर्डरवर मार्केटप्लेसचे कमिशन वाचते.',
        },
      },
      {
        q: { en: 'Can I add products myself?', mr: 'मी प्रॉडक्ट्स स्वतः जोडू शकेन का?' },
        a: {
          en: 'Yes. Adding products, prices and photos is done from a simple admin panel.',
          mr: 'हो. प्रॉडक्ट्स, किंमती आणि फोटो एका सोप्या ॲडमिन पॅनेलमधून जोडता येतात.',
        },
      },
      {
        q: { en: 'Do I need a GST number to sell online?', mr: 'ऑनलाइन विक्रीसाठी GST नंबर लागतो का?' },
        a: {
          en: 'It depends on what and where you sell. Ask your accountant, and we will set up invoices to match.',
          mr: 'तुम्ही काय आणि कुठे विकता यावर अवलंबून आहे. तुमच्या CA ला विचारा, आणि आम्ही त्यानुसार इनव्हॉइस तयार करू.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your store', mr: 'तुमच्या स्टोअरबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Online stores, billing and stock software for retailers',
      description:
        'Dual Axis builds online stores, GST billing, stock and supplier management for shops and retail businesses in India.',
    },
  },
  {
    slug: 'restaurants',
    name: { en: 'Restaurants & cafes', mr: 'रेस्टॉरंट आणि कॅफे' },
    blurb: {
      en: 'Menus, orders and table bookings',
      mr: 'मेनू, ऑर्डर आणि टेबल बुकिंग',
    },
    icon: 'restaurant',
    headline: {
      en: 'Take orders directly, not through an app.',
      mr: 'ॲपमार्फत नव्हे, थेट ऑर्डर घ्या.',
    },
    lede: {
      en: 'A website with your menu, QR ordering at the table and your own online ordering page.',
      mr: 'तुमच्या मेनूसह वेबसाइट, टेबलवर QR ऑर्डरिंग आणि तुमचे स्वतःचे ऑनलाइन ऑर्डर पान.',
    },
    builds: [
      {
        title: { en: 'Restaurant website', mr: 'रेस्टॉरंटची वेबसाइट' },
        text: {
          en: 'Menu, photos, timings and directions, easy to update.',
          mr: 'मेनू, फोटो, वेळा आणि पत्ता, सहज बदलता येईल असे.',
        },
      },
      {
        title: { en: 'QR menu and ordering', mr: 'QR मेनू आणि ऑर्डर' },
        text: {
          en: 'Guests scan, order and pay from the table, and the kitchen sees it at once.',
          mr: 'पाहुणे स्कॅन करतात, टेबलवरून ऑर्डर आणि पेमेंट करतात, आणि किचनला लगेच दिसते.',
        },
      },
      {
        title: { en: 'Your own delivery orders', mr: 'स्वतःच्या डिलिव्हरी ऑर्डर' },
        text: {
          en: 'An ordering page you share on WhatsApp and Instagram, with no app commission.',
          mr: 'WhatsApp आणि Instagram वर शेअर करता येईल असे ऑर्डर पान, ॲपच्या कमिशनशिवाय.',
        },
      },
      {
        title: { en: 'Table bookings', mr: 'टेबल बुकिंग' },
        text: {
          en: 'Reservations for tables and parties with reminders.',
          mr: 'टेबल आणि पार्टीसाठी आरक्षण, आठवणीसह.',
        },
      },
      {
        title: { en: 'Kitchen and billing', mr: 'किचन आणि बिलिंग' },
        text: {
          en: 'Kitchen order tickets, GST bills and daily sales in one system.',
          mr: 'किचन ऑर्डर तिकीट, GST बिले आणि रोजची विक्री एकाच प्रणालीत.',
        },
      },
      {
        title: { en: 'Stock of ingredients', mr: 'कच्च्या मालाचा साठा' },
        text: {
          en: 'Track what comes in and what is used, so nothing runs out mid service.',
          mr: 'काय आले आणि काय वापरले याची नोंद, त्यामुळे सेवेदरम्यान काहीही संपत नाही.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Order assistant', mr: 'ऑर्डर सहाय्यक' },
        text: {
          en: 'Takes orders and answers menu questions on WhatsApp.',
          mr: 'WhatsApp वर ऑर्डर घेतो आणि मेनूबद्दलच्या प्रश्नांना उत्तर देतो.',
        },
      },
      {
        title: { en: 'Menu insights', mr: 'मेनू विश्लेषण' },
        text: {
          en: 'Which dishes sell, which do not and what to promote this week.',
          mr: 'कोणते पदार्थ विकले जातात, कोणते नाही, आणि या आठवड्यात काय प्रमोट करायचे.',
        },
      },
      {
        title: { en: 'Review replies', mr: 'रिव्ह्यूला उत्तर' },
        text: {
          en: 'Reply drafts for Google and Zomato reviews that you approve.',
          mr: 'Google आणि Zomato रिव्ह्यूसाठी उत्तरांचे मसुदे, तुम्ही मंजूर करा.',
        },
      },
    ],
    projects: [],
    related: ['beauty'],
    faqs: [
      {
        q: { en: 'Do guests need to install an app?', mr: 'पाहुण्यांना ॲप इन्स्टॉल करावे लागेल का?' },
        a: {
          en: 'No. The QR code opens the menu in the phone browser.',
          mr: 'नाही. QR कोड फोनच्या ब्राउझरमध्येच मेनू उघडतो.',
        },
      },
      {
        q: { en: 'Can I keep using delivery apps too?', mr: 'मी डिलिव्हरी ॲप्सही वापरत राहू शकेन का?' },
        a: {
          en: 'Yes. Most restaurants keep them and move regular customers to their own ordering page over time.',
          mr: 'हो. बहुतेक रेस्टॉरंट ते चालू ठेवतात आणि नियमित ग्राहकांना हळूहळू स्वतःच्या ऑर्डर पानावर आणतात.',
        },
      },
      {
        q: { en: 'Can I change the menu and prices daily?', mr: 'मी मेनू आणि दर रोज बदलू शकेन का?' },
        a: {
          en: 'Yes. Mark dishes as available or sold out and change prices from your phone.',
          mr: 'हो. पदार्थ उपलब्ध किंवा संपले असे फोनवरून दाखवा आणि दर बदला.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your restaurant', mr: 'तुमच्या रेस्टॉरंटबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Websites, QR ordering and billing for restaurants and cafes',
      description:
        'Dual Axis builds restaurant websites, QR menus and table ordering, direct delivery ordering and billing systems for restaurants and cafes.',
    },
  },
  {
    slug: 'real-estate',
    name: { en: 'Real estate & builders', mr: 'रिअल इस्टेट आणि बिल्डर्स' },
    blurb: {
      en: 'Project sites, leads and site visits',
      mr: 'प्रकल्प वेबसाइट, लीड्स आणि साइट व्हिजिट',
    },
    icon: 'realEstate',
    headline: {
      en: 'Project websites that bring serious buyers.',
      mr: 'गंभीर खरेदीदार आणणाऱ्या प्रकल्प वेबसाइट.',
    },
    lede: {
      en: 'Show each project properly, collect enquiries and follow every lead until the site visit.',
      mr: 'प्रत्येक प्रकल्प नीट दाखवा, चौकशी गोळा करा आणि साइट व्हिजिटपर्यंत प्रत्येक लीडचा पाठपुरावा करा.',
    },
    builds: [
      {
        title: { en: 'Project websites', mr: 'प्रकल्प वेबसाइट' },
        text: {
          en: 'Floor plans, amenities, location and RERA details for each project.',
          mr: 'प्रत्येक प्रकल्पासाठी फ्लोअर प्लॅन, सुविधा, लोकेशन आणि RERA तपशील.',
        },
      },
      {
        title: { en: 'Available units', mr: 'उपलब्ध युनिट्स' },
        text: {
          en: 'A live view of which flats or plots are available, booked or sold.',
          mr: 'कोणते फ्लॅट किंवा प्लॉट उपलब्ध, बुक किंवा विकले गेले याचे थेट दृश्य.',
        },
      },
      {
        title: { en: 'Lead management', mr: 'लीड व्यवस्थापन' },
        text: {
          en: 'Enquiries from the website, ads and portals in one list, assigned to your team.',
          mr: 'वेबसाइट, जाहिराती आणि पोर्टलवरील चौकशी एकाच यादीत, तुमच्या टीमला वाटून.',
        },
      },
      {
        title: { en: 'Site visit booking', mr: 'साइट व्हिजिट बुकिंग' },
        text: {
          en: 'Buyers pick a time, and your team gets the visit with reminders.',
          mr: 'खरेदीदार वेळ निवडतात, आणि टीमला आठवणीसह व्हिजिटची माहिती मिळते.',
        },
      },
      {
        title: { en: 'Brochures and walkthroughs', mr: 'ब्रोशर आणि वॉकथ्रू' },
        text: {
          en: 'Download brochures, photo galleries and video walkthroughs.',
          mr: 'ब्रोशर डाउनलोड, फोटो गॅलरी आणि व्हिडिओ वॉकथ्रू.',
        },
      },
      {
        title: { en: 'Buyer portal', mr: 'खरेदीदार पोर्टल' },
        text: {
          en: 'Payment schedule, receipts and construction updates for buyers.',
          mr: 'खरेदीदारांसाठी पेमेंट वेळापत्रक, पावत्या आणि बांधकामाचे अपडेट्स.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Enquiry assistant', mr: 'चौकशी सहाय्यक' },
        text: {
          en: 'Answers price, size and location questions and books site visits.',
          mr: 'किंमत, आकार आणि लोकेशनबद्दल उत्तर देतो आणि साइट व्हिजिट बुक करतो.',
        },
      },
      {
        title: { en: 'Lead scoring', mr: 'लीड स्कोअरिंग' },
        text: {
          en: 'Shows which enquiries are most likely to buy, so your team calls them first.',
          mr: 'कोणती चौकशी खरेदीची शक्यता जास्त आहे ते दाखवते, त्यामुळे टीम त्यांना आधी कॉल करते.',
        },
      },
      {
        title: { en: 'Listings written', mr: 'लिस्टिंग तयार' },
        text: {
          en: 'Portal listings and ad copy drafted from your project details.',
          mr: 'तुमच्या प्रकल्पाच्या माहितीवरून पोर्टल लिस्टिंग आणि जाहिरातीचा मजकूर तयार.',
        },
      },
    ],
    projects: [],
    related: ['serene'],
    faqs: [
      {
        q: { en: 'One website or one per project?', mr: 'एकच वेबसाइट की प्रत्येक प्रकल्पासाठी वेगळी?' },
        a: {
          en: 'Either. Many builders have one company site with a page for each project, plus separate landing pages for ads.',
          mr: 'दोन्ही चालते. अनेक बिल्डर्सची एक कंपनी वेबसाइट असते, प्रत्येक प्रकल्पासाठी पान, आणि जाहिरातींसाठी वेगळी लँडिंग पाने.',
        },
      },
      {
        q: { en: 'Can leads from ads come in automatically?', mr: 'जाहिरातींमधील लीड्स आपोआप येतील का?' },
        a: {
          en: 'Yes. Leads from Facebook, Instagram and Google forms can flow into the same list.',
          mr: 'हो. Facebook, Instagram आणि Google फॉर्ममधील लीड्स त्याच यादीत येऊ शकतात.',
        },
      },
      {
        q: { en: 'Can we show RERA details?', mr: 'आम्ही RERA तपशील दाखवू शकतो का?' },
        a: {
          en: 'Yes. Each project page has a place for its RERA number and documents.',
          mr: 'हो. प्रत्येक प्रकल्प पानावर RERA नंबर आणि कागदपत्रांसाठी जागा असते.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your project', mr: 'तुमच्या प्रकल्पाबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Project websites and lead management for builders and real estate',
      description:
        'Dual Axis builds project websites, unit availability, lead management and site visit booking for builders and real estate firms.',
    },
  },
  {
    slug: 'manufacturing',
    name: { en: 'Manufacturing & distribution', mr: 'उत्पादन आणि वितरण' },
    blurb: {
      en: 'ERP, inventory, orders and dispatch',
      mr: 'ERP, इन्व्हेंटरी, ऑर्डर आणि डिस्पॅच',
    },
    icon: 'manufacturing',
    headline: {
      en: 'ERP built around how your factory works.',
      mr: 'तुमचा कारखाना जसा चालतो, त्यानुसार बनवलेले ERP.',
    },
    lede: {
      en: 'Orders, production, inventory and dispatch in one system, instead of registers and spreadsheets.',
      mr: 'रजिस्टर आणि एक्सेलऐवजी ऑर्डर, उत्पादन, इन्व्हेंटरी आणि डिस्पॅच एकाच प्रणालीत.',
    },
    builds: [
      {
        title: { en: 'Orders and quotations', mr: 'ऑर्डर आणि कोटेशन' },
        text: {
          en: 'Quotations, purchase orders and order status that everyone can see.',
          mr: 'कोटेशन, पर्चेस ऑर्डर आणि सर्वांना दिसणारी ऑर्डरची स्थिती.',
        },
      },
      {
        title: { en: 'Inventory', mr: 'इन्व्हेंटरी' },
        text: {
          en: 'Raw material and finished goods across godowns, with reorder alerts.',
          mr: 'गोदामांमधील कच्चा माल आणि तयार माल, पुन्हा मागवण्याच्या सूचनेसह.',
        },
      },
      {
        title: { en: 'Production planning', mr: 'उत्पादन नियोजन' },
        text: {
          en: 'Job cards, machine schedules and daily output from the floor.',
          mr: 'जॉब कार्ड, मशीनचे वेळापत्रक आणि फ्लोअरवरून रोजचे उत्पादन.',
        },
      },
      {
        title: { en: 'Dispatch and invoices', mr: 'डिस्पॅच आणि इनव्हॉइस' },
        text: {
          en: 'Challans, GST invoices and e-way bill details for every dispatch.',
          mr: 'प्रत्येक डिस्पॅचसाठी चलन, GST इनव्हॉइस आणि ई-वे बिल तपशील.',
        },
      },
      {
        title: { en: 'Dealer portal', mr: 'डीलर पोर्टल' },
        text: {
          en: 'Dealers place orders, see stock and download invoices themselves.',
          mr: 'डीलर्स स्वतः ऑर्डर देतात, साठा पाहतात आणि इनव्हॉइस डाउनलोड करतात.',
        },
      },
      {
        title: { en: 'Owner dashboard', mr: 'मालकासाठी डॅशबोर्ड' },
        text: {
          en: 'Sales, dues, stock and production on one screen on your phone.',
          mr: 'विक्री, येणी, साठा आणि उत्पादन तुमच्या फोनवर एकाच स्क्रीनवर.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Demand forecast', mr: 'मागणीचा अंदाज' },
        text: {
          en: 'Expected orders for the coming weeks from your past sales.',
          mr: 'मागील विक्रीवरून पुढील आठवड्यांतील अपेक्षित ऑर्डर.',
        },
      },
      {
        title: { en: 'Documents read for you', mr: 'कागदपत्रे आपोआप वाचली जातात' },
        text: {
          en: 'Supplier bills and purchase orders read from a photo or PDF into the system.',
          mr: 'पुरवठादारांची बिले आणि पर्चेस ऑर्डर फोटो किंवा PDF मधून थेट प्रणालीत.',
        },
      },
      {
        title: { en: 'Ask your data', mr: 'तुमच्या माहितीला प्रश्न विचारा' },
        text: {
          en: 'Ask in plain words, like which dealers owe the most, and get the answer.',
          mr: 'साध्या शब्दांत विचारा, जसे कोणत्या डीलरकडे सर्वाधिक बाकी आहे, आणि उत्तर मिळवा.',
        },
      },
    ],
    projects: [],
    related: ['nanaksar', 'sggs'],
    faqs: [
      {
        q: { en: 'Why custom ERP instead of ready software?', mr: 'तयार सॉफ्टवेअरऐवजी कस्टम ERP का?' },
        a: {
          en: 'Ready software makes you change how you work. A custom system follows your process and grows with you.',
          mr: 'तयार सॉफ्टवेअरमुळे तुम्हाला कामाची पद्धत बदलावी लागते. कस्टम प्रणाली तुमच्या पद्धतीनुसार चालते आणि तुमच्यासोबत वाढते.',
        },
      },
      {
        q: { en: 'Can we keep using Tally?', mr: 'आम्ही Tally वापरत राहू शकतो का?' },
        a: {
          en: 'Yes. Entries can be exported to Tally so your accountant keeps working as before.',
          mr: 'हो. नोंदी Tally मध्ये पाठवता येतात, त्यामुळे तुमचे अकाउंटंट पूर्वीसारखेच काम करतात.',
        },
      },
      {
        q: { en: 'Will it work on the factory floor?', mr: 'हे कारखान्याच्या फ्लोअरवर चालेल का?' },
        a: {
          en: 'Yes. Screens for the floor are simple, work on phones and tablets, and can be in Marathi.',
          mr: 'हो. फ्लोअरसाठीचे स्क्रीन सोपे असतात, फोन आणि टॅबलेटवर चालतात, आणि मराठीतही असू शकतात.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your business', mr: 'तुमच्या व्यवसायाबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Custom ERP, inventory and dispatch software for manufacturers and distributors',
      description:
        'Dual Axis builds custom ERP for manufacturers and distributors: orders, inventory, production planning, dispatch, GST invoices and dealer portals.',
    },
  },
  {
    slug: 'hospitality',
    name: { en: 'Hotels & travel', mr: 'हॉटेल आणि पर्यटन' },
    blurb: {
      en: 'Direct bookings, packages and guest stays',
      mr: 'थेट बुकिंग, पॅकेजेस आणि पाहुण्यांचा मुक्काम',
    },
    icon: 'hospitality',
    headline: {
      en: 'More direct bookings for your hotel or tours.',
      mr: 'तुमच्या हॉटेल किंवा टूर्ससाठी जास्त थेट बुकिंग.',
    },
    lede: {
      en: 'A website guests book from directly, and a simple system to manage rooms, stays and packages.',
      mr: 'पाहुणे थेट बुकिंग करू शकतील अशी वेबसाइट, आणि खोल्या, मुक्काम व पॅकेजेस सांभाळण्यासाठी सोपी प्रणाली.',
    },
    builds: [
      {
        title: { en: 'Hotel or resort website', mr: 'हॉटेल किंवा रिसॉर्ट वेबसाइट' },
        text: {
          en: 'Rooms, photos, amenities and location that make guests want to stay.',
          mr: 'खोल्या, फोटो, सुविधा आणि ठिकाण, जे पाहून पाहुण्यांना राहावेसे वाटेल.',
        },
      },
      {
        title: { en: 'Direct booking', mr: 'थेट बुकिंग' },
        text: {
          en: 'Dates, rooms and online payment without a travel portal commission.',
          mr: 'तारखा, खोल्या आणि ऑनलाइन पेमेंट, ट्रॅव्हल पोर्टलच्या कमिशनशिवाय.',
        },
      },
      {
        title: { en: 'Tour packages', mr: 'टूर पॅकेजेस' },
        text: {
          en: 'Itineraries, prices and dates for each package, with enquiry and booking.',
          mr: 'प्रत्येक पॅकेजसाठी प्रवासाचा आराखडा, किंमत आणि तारखा, चौकशी आणि बुकिंगसह.',
        },
      },
      {
        title: { en: 'Front desk', mr: 'फ्रंट डेस्क' },
        text: {
          en: 'Check in, check out, guest details and room status in one view.',
          mr: 'चेक-इन, चेक-आउट, पाहुण्यांची माहिती आणि खोल्यांची स्थिती एकाच दृश्यात.',
        },
      },
      {
        title: { en: 'Groups and events', mr: 'ग्रुप आणि कार्यक्रम' },
        text: {
          en: 'Enquiries for weddings, conferences and group stays.',
          mr: 'लग्न, परिषदा आणि ग्रुप मुक्कामासाठी चौकशी.',
        },
      },
      {
        title: { en: 'Billing and reports', mr: 'बिलिंग आणि अहवाल' },
        text: {
          en: 'GST bills, occupancy and revenue reports for the owner.',
          mr: 'मालकासाठी GST बिले, ऑक्युपन्सी आणि उत्पन्न अहवाल.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Booking assistant', mr: 'बुकिंग सहाय्यक' },
        text: {
          en: 'Answers guests on WhatsApp in their language and checks room availability.',
          mr: 'पाहुण्यांना त्यांच्या भाषेत WhatsApp वर उत्तर देतो आणि खोल्यांची उपलब्धता तपासतो.',
        },
      },
      {
        title: { en: 'Itineraries drafted', mr: 'प्रवास आराखडा तयार' },
        text: {
          en: 'Day by day plans for a group, ready for your team to adjust and send.',
          mr: 'ग्रुपसाठी दिवसनिहाय योजना, टीमने बदलून पाठवण्यासाठी तयार.',
        },
      },
      {
        title: { en: 'Review replies', mr: 'रिव्ह्यूला उत्तर' },
        text: {
          en: 'Reply drafts for guest reviews on Google and travel sites.',
          mr: 'Google आणि ट्रॅव्हल साइट्सवरील रिव्ह्यूसाठी उत्तरांचे मसुदे.',
        },
      },
    ],
    projects: [],
    related: ['serene', 'beauty'],
    faqs: [
      {
        q: { en: 'Can we still list on booking portals?', mr: 'आम्ही बुकिंग पोर्टलवरही राहू शकतो का?' },
        a: {
          en: 'Yes. The website adds a direct channel, so returning guests can book with you without the portal.',
          mr: 'हो. वेबसाइटमुळे थेट मार्ग मिळतो, त्यामुळे परत येणारे पाहुणे पोर्टलशिवाय तुमच्याकडे बुकिंग करू शकतात.',
        },
      },
      {
        q: { en: 'Can guests pay online?', mr: 'पाहुणे ऑनलाइन पेमेंट करू शकतील का?' },
        a: {
          en: 'Yes. UPI and cards, as a full payment or an advance, set the way you prefer.',
          mr: 'हो. UPI आणि कार्ड, पूर्ण पेमेंट किंवा ॲडव्हान्स, तुम्हाला हवे तसे.',
        },
      },
      {
        q: { en: 'We are a small homestay. Is this for us?', mr: 'आमचा छोटा होमस्टे आहे. हे आमच्यासाठी आहे का?' },
        a: {
          en: 'Yes. A small site with photos, rooms and WhatsApp booking is often all a homestay needs to start.',
          mr: 'हो. फोटो, खोल्या आणि WhatsApp बुकिंग असलेली छोटी वेबसाइट होमस्टेच्या सुरुवातीसाठी पुरेशी असते.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your property', mr: 'तुमच्या प्रॉपर्टीबद्दल आम्हाला सांगा' },
    seo: {
      title: 'Websites and direct booking systems for hotels, resorts and tour operators',
      description:
        'Dual Axis builds hotel and resort websites with direct booking, tour package pages and front desk software for hotels, homestays and travel companies.',
    },
  },
  {
    slug: 'startups',
    name: { en: 'Startups & AI products', mr: 'स्टार्टअप आणि AI प्रॉडक्ट्स' },
    blurb: {
      en: 'MVPs, SaaS, mobile apps and AI features',
      mr: 'MVP, SaaS, मोबाइल ॲप्स आणि AI फीचर्स',
    },
    icon: 'startup',
    headline: {
      en: 'From idea to a product people can use.',
      mr: 'कल्पनेपासून लोक वापरू शकतील अशा प्रॉडक्टपर्यंत.',
    },
    lede: {
      en: 'We design and build your first version, web or mobile, with AI where it truly helps.',
      mr: 'आम्ही तुमची पहिली आवृत्ती डिझाइन करून बनवतो, वेब किंवा मोबाइल, आणि जिथे खरोखर उपयोग आहे तिथे AI.',
    },
    builds: [
      {
        title: { en: 'MVP in weeks', mr: 'काही आठवड्यांत MVP' },
        text: {
          en: 'The smallest version that proves your idea with real users.',
          mr: 'खऱ्या वापरकर्त्यांसोबत तुमची कल्पना सिद्ध करणारी सर्वात छोटी आवृत्ती.',
        },
      },
      {
        title: { en: 'Web apps and SaaS', mr: 'वेब ॲप्स आणि SaaS' },
        text: {
          en: 'Logins, subscriptions, dashboards and admin panels.',
          mr: 'लॉगिन, सबस्क्रिप्शन, डॅशबोर्ड आणि ॲडमिन पॅनेल.',
        },
      },
      {
        title: { en: 'Mobile apps', mr: 'मोबाइल ॲप्स' },
        text: {
          en: 'Android and iPhone apps from one codebase.',
          mr: 'एकाच कोडमधून Android आणि iPhone ॲप्स.',
        },
      },
      {
        title: { en: 'AI features', mr: 'AI फीचर्स' },
        text: {
          en: 'Chat assistants, search over your documents, summaries and automation.',
          mr: 'चॅट सहाय्यक, तुमच्या कागदपत्रांमध्ये शोध, सारांश आणि ऑटोमेशन.',
        },
      },
      {
        title: { en: 'Payments and integrations', mr: 'पेमेंट आणि इंटिग्रेशन' },
        text: {
          en: 'Payment gateways, WhatsApp, email, maps and the APIs you depend on.',
          mr: 'पेमेंट गेटवे, WhatsApp, ईमेल, मॅप्स आणि तुम्हाला लागणारे APIs.',
        },
      },
      {
        title: { en: 'Launch and scale', mr: 'लॉन्च आणि वाढ' },
        text: {
          en: 'Hosting, analytics and the changes users ask for after launch.',
          mr: 'होस्टिंग, ॲनालिटिक्स आणि लॉन्चनंतर वापरकर्ते मागतील ते बदल.',
        },
      },
    ],
    ai: [
      {
        title: { en: 'Assistants on your data', mr: 'तुमच्या माहितीवर सहाय्यक' },
        text: {
          en: 'Chat that answers from your documents, products or knowledge base.',
          mr: 'तुमची कागदपत्रे, प्रॉडक्ट्स किंवा माहितीसंग्रहातून उत्तर देणारा चॅट.',
        },
      },
      {
        title: { en: 'Workflow automation', mr: 'कामाचे ऑटोमेशन' },
        text: {
          en: 'AI agents that read, sort and act on emails, forms and documents.',
          mr: 'ईमेल, फॉर्म आणि कागदपत्रे वाचून, वर्गीकरण करून काम करणारे AI एजंट्स.',
        },
      },
      {
        title: { en: 'Indian languages', mr: 'भारतीय भाषा' },
        text: {
          en: 'Products that understand and reply in Marathi, Hindi and English.',
          mr: 'मराठी, हिंदी आणि इंग्रजी समजणारे आणि उत्तर देणारे प्रॉडक्ट्स.',
        },
      },
    ],
    projects: [],
    related: ['sggs', 'nanaksar'],
    faqs: [
      {
        q: { en: 'Who owns the code?', mr: 'कोडची मालकी कोणाची?' },
        a: {
          en: 'You do. The code and accounts are handed over to you, as written in our agreement.',
          mr: 'तुमची. कोड आणि अकाउंट्स तुमच्याकडे सोपवले जातात, आमच्या करारात लिहिल्याप्रमाणे.',
        },
      },
      {
        q: { en: 'Will you sign an NDA?', mr: 'तुम्ही NDA वर सही कराल का?' },
        a: {
          en: 'Yes. We are a registered private limited company and sign an NDA before you share details.',
          mr: 'हो. आम्ही नोंदणीकृत प्रायव्हेट लिमिटेड कंपनी आहोत आणि तुम्ही तपशील सांगण्यापूर्वी NDA वर सही करतो.',
        },
      },
      {
        q: { en: 'We only have an idea. Where do we start?', mr: 'आमच्याकडे फक्त कल्पना आहे. सुरुवात कुठून करायची?' },
        a: {
          en: 'With a call. We help you cut the idea down to a first version worth building and give you a written plan.',
          mr: 'एका कॉलने. कल्पनेतून बनवण्याजोगी पहिली आवृत्ती ठरवायला आम्ही मदत करतो आणि लेखी योजना देतो.',
        },
      },
    ],
    ctaTitle: { en: 'Tell us about your idea', mr: 'तुमच्या कल्पनेबद्दल आम्हाला सांगा' },
    seo: {
      title: 'MVP, SaaS, mobile app and AI development for startups',
      description:
        'Dual Axis designs and builds MVPs, SaaS products, mobile apps and AI features for startups and founders in India.',
    },
  },
];
