import type { QuickTopic, ResourceItem, SampleConversation, SampleQuestion, SchemeItem } from '../types';

export const ASSETS = {
  heroField: '/src/assets/images/hero_cooperative_field_1797957584827.jpg',
  avatar: '/src/assets/images/sahakar_assistant_avatar_1797957585198.jpg',
  pacsBuilding: '/src/assets/images/pacs_center_visual_1797957586120.jpg',
  cropField: '/src/assets/images/crop_insurance_field_1797957587254.jpg',
};

export const QUICK_TOPICS: QuickTopic[] = [
  {
    id: 'laws',
    icon: 'scale',
    targetView: 'chat',
    title: {
      en: 'Cooperative Laws & Rights',
      kn: 'ಸಹಕಾರ ಕಾನೂನುಗಳು ಮತ್ತು ಹಕ್ಕುಗಳು',
      hi: 'सहकारी कानून और अधिकार',
    },
    description: {
      en: 'Registration, by-laws, voting rights, annual general meetings, and duties of members.',
      kn: 'ನೋಂದಣಿ, ಉಪನಿಯಮಗಳು, ಮತದಾನದ ಹಕ್ಕು, ವಾರ್ಷಿಕ ಸಭೆಗಳು ಮತ್ತು ಸದಸ್ಯರ ಕರ್ತವ್ಯಗಳು.',
      hi: 'पंजीकरण, उप-नियम, मतदान अधिकार, वार्षिक आम बैठक और सदस्यों के कर्तव्य।',
    },
    starterPrompt: {
      en: 'What are the basic rights and responsibilities of a cooperative society member in India?',
      kn: 'ಭಾರತದಲ್ಲಿ ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯರ ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಮತ್ತು ಜವಾಬ್ದಾರಿಗಳು ಯಾವುವು?',
      hi: 'भारत में सहकारी समिति के सदस्य के मूल अधिकार और जिम्मेदारियाँ क्या हैं?',
    },
  },
  {
    id: 'schemes',
    icon: 'landmark',
    targetView: 'chat',
    title: {
      en: 'Government Schemes',
      kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'सरकारी योजनाएं',
    },
    description: {
      en: 'Ministry of Cooperation initiatives, PACS computerization, and farmer support programs.',
      kn: 'ಸಹಕಾರ ಸಚಿವಾಲಯದ ಉಪಕ್ರಮಗಳು, PACS ಗಣಕೀಕರಣ ಮತ್ತು ರೈತ ಬೆಂಬಲ ಯೋಜನೆಗಳು.',
      hi: 'सहकारिता मंत्रालय की पहल, PACS कंप्यूटरीकरण और किसान सहायता कार्यक्रम।',
    },
    starterPrompt: {
      en: 'What are the key Ministry of Cooperation schemes that benefit farmers and PACS?',
      kn: 'ರೈತರು ಮತ್ತು PACS ಗೆ ಪ್ರಯೋಜನ ನೀಡುವ ಸಹಕಾರ ಸಚಿವಾಲಯದ ಪ್ರಮುಖ ಯೋಜನೆಗಳು ಯಾವುವು?',
      hi: 'किसानों और PACS को लाभ देने वाली सहकारिता मंत्रालय की प्रमुख योजनाएं कौन सी हैं?',
    },
  },
  {
    id: 'pmfby',
    icon: 'shield',
    targetView: 'chat',
    title: {
      en: 'PMFBY & Crop Insurance',
      kn: 'PMFBY ಮತ್ತು ಬೆಳೆ ವಿಮೆ',
      hi: 'PMFBY और फसल बीमा',
    },
    description: {
      en: 'Enrollment, coverage scope, loss reporting windows, and crop insurance claim steps.',
      kn: 'ನೋಂದಣಿ, ವಿಮಾ ವ್ಯಾಪ್ತಿ, ನಷ್ಟ ವರದಿ ಮಾಡುವ ವಿಧಾನ ಮತ್ತು ವಿಮಾ ಹಕ್ಕು ಹಂತಗಳು.',
      hi: 'पंजीकरण, बीमा सुरक्षा, नुकसान सूचना की प्रक्रिया और दावा निपटान के चरण।',
    },
    starterPrompt: {
      en: 'How does PMFBY crop insurance work and how do I report crop damage?',
      kn: 'PMFBY ಬೆಳೆ ವಿಮೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಮತ್ತು ಬೆಳೆ ನಷ್ಟವನ್ನು ಹೇಗೆ ವರದಿ ಮಾಡುವುದು?',
      hi: 'PMFBY फसल बीमा कैसे काम करता है और फसल नुकसान की सूचना कैसे दें?',
    },
  },
  {
    id: 'pacs',
    icon: 'building',
    targetView: 'chat',
    title: {
      en: 'PACS Services',
      kn: 'PACS ಸೇವೆಗಳು',
      hi: 'PACS सेवाएं',
    },
    description: {
      en: 'Short-term crop loans, fertilizer and seed supply, storage, and digital village services.',
      kn: 'ಅಲ್ಪಾವಧಿ ಬೆಳೆ ಸಾಲ, ಗೊಬ್ಬರ-ಬೀಜ ಪೂರೈಕೆ, ಸಂಗ್ರಹಣೆ ಮತ್ತು ಗ್ರಾಮೀಣ ಡಿಜಿಟಲ್ ಸೇವೆಗಳು.',
      hi: 'अल्पकालिक फसल ऋण, खाद-बीज आपूर्ति, भंडारण और ग्रामीण डिजिटल सेवाएं।',
    },
    starterPrompt: {
      en: 'What services do Primary Agricultural Credit Societies (PACS) provide to farmers?',
      kn: 'ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘಗಳು (PACS) ರೈತರಿಗೆ ಯಾವ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತವೆ?',
      hi: 'प्राथमिक कृषि ऋण समितियां (PACS) किसानों को कौन-कौन सी सेवाएं देती हैं?',
    },
  },
  {
    id: 'finance',
    icon: 'wallet',
    targetView: 'chat',
    title: {
      en: 'Financial Literacy',
      kn: 'ಹಣಕಾಸು ಸಾಕ್ಷರತೆ',
      hi: 'वित्तीय साक्षरता',
    },
    description: {
      en: 'Kisan Credit Card, savings accounts, reading passbooks, interest calculation, and fraud safety.',
      kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್, ಉಳಿತಾಯ ಖಾತೆ, ಪಾಸ್‌ಬುಕ್ ಓದುವಿಕೆ ಮತ್ತು ವಂಚನೆ ಸುರಕ್ಷತೆ.',
      hi: 'किसान क्रेडिट कार्ड, बचत खाता, पासबुक समझना और डिजिटल धोखाधड़ी से बचाव।',
    },
    starterPrompt: {
      en: 'How can I protect my bank account and understand interest on my Kisan Credit Card loan?',
      kn: 'ನನ್ನ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುವುದು ಮತ್ತು KCC ಸಾಲದ ಬಡ್ಡಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಹೇಗೆ?',
      hi: 'अपना बैंक खाता सुरक्षित कैसे रखें और KCC ऋण का ब्याज कैसे समझें?',
    },
  },
  {
    id: 'grievance',
    icon: 'fileText',
    targetView: 'grievance',
    title: {
      en: 'Grievance Redressal',
      kn: 'ದೂರು ಪರಿಹಾರ',
      hi: 'शिकायत निवारण',
    },
    description: {
      en: 'Record a prototype complaint, get a reference ID, and learn official escalation channels.',
      kn: 'ಮಾದರಿ ದೂರು ದಾಖಲಿಸಿ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ ಮತ್ತು ಅಧಿಕೃತ ದೂರು ಹಂತಗಳನ್ನು ತಿಳಿಯಿರಿ.',
      hi: 'डेमो शिकायत दर्ज करें, संदर्भ संख्या पाएं और आधिकारिक शिकायत प्रक्रिया जानें।',
    },
    starterPrompt: {
      en: 'How do I raise an official complaint against a cooperative society?',
      kn: 'ಸಹಕಾರ ಸಂಘದ ವಿರುದ್ಧ ಅಧಿಕೃತ ದೂರನ್ನು ಹೇಗೆ ಸಲ್ಲಿಸುವುದು?',
      hi: 'किसी सहकारी समिति के विरुद्ध आधिकारिक शिकायत कैसे दर्ज करें?',
    },
  },
];

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  // Cooperative Laws & Rights (5)
  {
    id: 'q1',
    category: 'laws',
    text: {
      en: 'How do I apply for membership in a cooperative society?',
      kn: 'ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯತ್ವಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?',
      hi: 'सहकारी समिति की सदस्यता के लिए आवेदन कैसे करें?',
    },
  },
  {
    id: 'q2',
    category: 'laws',
    text: {
      en: 'What are the basic rights of a cooperative society member?',
      kn: 'ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯರ ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಯಾವುವು?',
      hi: 'सहकारी समिति के सदस्य के मूल अधिकार क्या हैं?',
    },
  },
  {
    id: 'q3',
    category: 'laws',
    text: {
      en: 'What are cooperative society by-laws and why do they matter?',
      kn: 'ಸಹಕಾರ ಸಂಘದ ಉಪನಿಯಮಗಳು ಎಂದರೇನು ಮತ್ತು ಅವು ಏಕೆ ಮುಖ್ಯ?',
      hi: 'सहकारी समिति के उप-नियम (By-laws) क्या हैं और क्यों ज़रूरी हैं?',
    },
  },
  {
    id: 'q4',
    category: 'laws',
    text: {
      en: 'What steps are needed to register a new cooperative society?',
      kn: 'ಹೊಸ ಸಹಕಾರ ಸಂಘವನ್ನು ನೋಂದಾಯಿಸಲು ಯಾವ ಹಂತಗಳು ಬೇಕು?',
      hi: 'नई सहकारी समिति के पंजीकरण के लिए क्या चरण आवश्यक हैं?',
    },
  },
  {
    id: 'q5',
    category: 'laws',
    text: {
      en: 'What happens at a cooperative Annual General Meeting (AGM)?',
      kn: 'ಸಹಕಾರ ಸಂಘದ ವಾರ್ಷಿಕ ಮಹಾಸಭೆಯಲ್ಲಿ (AGM) ಏನು ನಡೆಯುತ್ತದೆ?',
      hi: 'सहकारी समिति की वार्षिक आम बैठक (AGM) में क्या होता है?',
    },
  },
  // PACS Services (5)
  {
    id: 'q6',
    category: 'pacs',
    text: {
      en: 'What services do PACS provide to village farmers?',
      kn: 'PACS ಸಂಘಗಳು ಗ್ರಾಮದ ರೈತರಿಗೆ ಯಾವ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತವೆ?',
      hi: 'PACS गांव के किसानों को कौन सी सेवाएं प्रदान करते हैं?',
    },
  },
  {
    id: 'q7',
    category: 'pacs',
    text: {
      en: 'What documents are required to open a PACS account?',
      kn: 'PACS ಖಾತೆ ತೆರೆಯಲು ಯಾವ ದಾಖಲೆಗಳು ಬೇಕಾಗುತ್ತವೆ?',
      hi: 'PACS में खाता खोलने के लिए कौन से दस्तावेज़ चाहिए?',
    },
  },
  {
    id: 'q8',
    category: 'pacs',
    text: {
      en: 'Can PACS offer storage, fertilizer, and CSC digital services?',
      kn: 'PACS ಸಂಗ್ರಹಣೆ, ಗೊಬ್ಬರ ಮತ್ತು CSC ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ನೀಡಬಹುದೇ?',
      hi: 'क्या PACS भंडारण, खाद और CSC डिजिटल सेवाएं भी दे सकते हैं?',
    },
  },
  {
    id: 'q9',
    category: 'pacs',
    text: {
      en: 'How does PACS computerization help ordinary members?',
      kn: 'PACS ಗಣಕೀಕರಣದಿಂದ ಸಾಮಾನ್ಯ ಸದಸ್ಯರಿಗೆ ಏನು ಪ್ರಯೋಜನ?',
      hi: 'PACS कंप्यूटरीकरण से सामान्य सदस्यों को क्या लाभ होता है?',
    },
  },
  {
    id: 'q10',
    category: 'pacs',
    text: {
      en: 'How can a member inspect society accounts or passbook entries?',
      kn: 'ಸದಸ್ಯರು ಸಂಘದ ಲೆಕ್ಕಪತ್ರ ಅಥವಾ ಪಾಸ್‌ಬುಕ್ ದಾಖಲೆಗಳನ್ನು ಹೇಗೆ ಪರಿಶೀಲಿಸಬಹುದು?',
      hi: 'सदस्य समिति के खाते या पासबुक प्रविष्टियां कैसे देख सकते हैं?',
    },
  },
  // PMFBY & Crop Insurance (5)
  {
    id: 'q11',
    category: 'pmfby',
    text: {
      en: 'How does PMFBY crop insurance work?',
      kn: 'PMFBY ಬೆಳೆ ವಿಮೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
      hi: 'PMFBY फसल बीमा कैसे काम करता है?',
    },
  },
  {
    id: 'q12',
    category: 'pmfby',
    text: {
      en: 'Who is eligible to enroll in PMFBY, including tenant farmers?',
      kn: 'ಗುತ್ತಿಗೆ ರೈತರು ಸೇರಿದಂತೆ PMFBY ಗೆ ಯಾರು ಅರ್ಹರು?',
      hi: 'बटाईदार किसानों सहित PMFBY के लिए कौन पात्र है?',
    },
  },
  {
    id: 'q13',
    category: 'pmfby',
    text: {
      en: 'What is the procedure to check a crop insurance claim status?',
      kn: 'ಬೆಳೆ ವಿಮೆ ಹಕ್ಕು ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸುವ ವಿಧಾನವೇನು?',
      hi: 'फसल बीमा दावे की स्थिति कैसे जांचें?',
    },
  },
  {
    id: 'q14',
    category: 'pmfby',
    text: {
      en: 'What types of crop damage are covered under PMFBY?',
      kn: 'PMFBY ಅಡಿಯಲ್ಲಿ ಯಾವ ರೀತಿಯ ಬೆಳೆ ನಷ್ಟಗಳು ವ್ಯಾಪ್ತಿಗೆ ಬರುತ್ತವೆ?',
      hi: 'PMFBY में किस प्रकार के फसल नुकसान कवर होते हैं?',
    },
  },
  {
    id: 'q15',
    category: 'pmfby',
    text: {
      en: 'What documents are required when reporting a crop loss?',
      kn: 'ಬೆಳೆ ನಷ್ಟವನ್ನು ವರದಿ ಮಾಡುವಾಗ ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?',
      hi: 'फसल नुकसान की सूचना देते समय कौन से दस्तावेज़ चाहिए?',
    },
  },
  // Loans & Financial Literacy (5)
  {
    id: 'q16',
    category: 'loans',
    text: {
      en: 'How do I apply for a Kisan Credit Card (KCC) loan?',
      kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC) ಸಾಲಕ್ಕೆ ಹೇಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು?',
      hi: 'किसान क्रेडिट कार्ड (KCC) ऋण के लिए आवेदन कैसे करें?',
    },
  },
  {
    id: 'q17',
    category: 'loans',
    text: {
      en: 'What is the difference between short-term and medium-term farm loans?',
      kn: 'ಅಲ್ಪಾವಧಿ ಮತ್ತು ಮಧ್ಯಮಾವಧಿ ಕೃಷಿ ಸಾಲಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
      hi: 'अल्पकालिक और मध्यम अवधि के कृषि ऋण में क्या अंतर है?',
    },
  },
  {
    id: 'q18',
    category: 'loans',
    text: {
      en: 'How do I keep my savings account safe from OTP and phone scams?',
      kn: 'OTP ಮತ್ತು ಫೋನ್ ವಂಚನೆಗಳಿಂದ ನನ್ನ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಹೇಗೆ ರಕ್ಷಿಸಿಕೊಳ್ಳುವುದು?',
      hi: 'OTP और फोन ठगी से अपना बैंक खाता कैसे सुरक्षित रखें?',
    },
  },
  {
    id: 'q19',
    category: 'loans',
    text: {
      en: 'What should I check before signing a cooperative loan agreement?',
      kn: 'ಸಹಕಾರ ಸಾಲದ ಒಪ್ಪಂದಕ್ಕೆ ಸಹಿ ಹಾಕುವ ಮೊದಲು ಏನನ್ನು ಪರಿಶೀಲಿಸಬೇಕು?',
      hi: 'सहकारी ऋण समझौते पर हस्ताक्षर करने से पहले क्या जांचें?',
    },
  },
  {
    id: 'q20',
    category: 'loans',
    text: {
      en: 'How do NABARD refinance and rural credit programs support PACS?',
      kn: 'NABARD ಮರುಹಣಕಾಸು ಮತ್ತು ಗ್ರಾಮೀಣ ಸಾಲ ಯೋಜನೆಗಳು PACS ಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ?',
      hi: 'NABARD पुनर्वित्त और ग्रामीण ऋण कार्यक्रम PACS की सहायता कैसे करते हैं?',
    },
  },
  // Government Schemes (4)
  {
    id: 'q21',
    category: 'schemes',
    text: {
      en: 'What are the main initiatives of the Ministry of Cooperation?',
      kn: 'ಸಹಕಾರ ಸಚಿವಾಲಯದ ಪ್ರಮುಖ ಯೋಜನೆಗಳು ಮತ್ತು ಉಪಕ್ರಮಗಳು ಯಾವುವು?',
      hi: 'सहकारिता मंत्रालय की प्रमुख योजनाएं और पहल क्या हैं?',
    },
  },
  {
    id: 'q22',
    category: 'schemes',
    text: {
      en: 'How do new Multipurpose PACS model by-laws help rural communities?',
      kn: 'ಹೊಸ ಬಹುಉದ್ದೇಶಿತ PACS ಮಾದರಿ ಉಪನಿಯಮಗಳು ಗ್ರಾಮೀಣರಿಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ?',
      hi: 'नए बहुउद्देशीय PACS मॉडल उप-नियम ग्रामीण समुदायों की मदद कैसे करते हैं?',
    },
  },
  {
    id: 'q23',
    category: 'schemes',
    text: {
      en: 'How does the world largest decentralized grain storage plan help farmers?',
      kn: 'ವಿಕೇಂದ್ರೀಕೃತ ಧಾನ್ಯ ಸಂಗ್ರಹಣಾ ಯೋಜನೆ ರೈತರಿಗೆ ಹೇಗೆ ಉಪಯುಕ್ತ?',
      hi: 'विकेंद्रीकृत अनाज भंडारण योजना किसानों को कैसे लाभ पहुँचाती है?',
    },
  },
  {
    id: 'q24',
    category: 'schemes',
    text: {
      en: 'Where can I check verified central and state farmer schemes?',
      kn: 'ಅಧಿಕೃತ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ರೈತ ಯೋಜನೆಗಳನ್ನು ಎಲ್ಲಿ ಪರಿಶೀಲಿಸಬಹುದು?',
      hi: 'केंद्र और राज्य की सत्यापित किसान योजनाएं कहाँ देख सकते हैं?',
    },
  },
  // Grievance Redressal (4)
  {
    id: 'q25',
    category: 'grievance',
    text: {
      en: 'How do I raise a complaint against a cooperative society?',
      kn: 'ಸಹಕಾರ ಸಂಘದ ವಿರುದ್ಧ ದೂರು ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?',
      hi: 'सहकारी समिति के विरुद्ध शिकायत कैसे दर्ज करें?',
    },
  },
  {
    id: 'q26',
    category: 'grievance',
    text: {
      en: 'Who is the Registrar of Cooperative Societies and when should I contact them?',
      kn: 'ಸಹಕಾರ ಸಂಘಗಳ ನಿಬಂಧಕರು ಯಾರು ಮತ್ತು ಅವರನ್ನು ಯಾವಾಗ ಸಂಪರ್ಕಿಸಬೇಕು?',
      hi: 'सहकारी समितियों के रजिस्ट्रार कौन हैं और उनसे कब संपर्क करें?',
    },
  },
  {
    id: 'q27',
    category: 'grievance',
    text: {
      en: 'What should I do if my cooperative membership application is rejected?',
      kn: 'ನನ್ನ ಸಹಕಾರ ಸದಸ್ಯತ್ವ ಅರ್ಜಿ ತಿರಸ್ಕೃತವಾದರೆ ಏನು ಮಾಡಬೇಕು?',
      hi: 'यदि मेरा सहकारी सदस्यता आवेदन अस्वीकार हो जाए तो क्या करें?',
    },
  },
  {
    id: 'q28',
    category: 'grievance',
    text: {
      en: 'How can I complain about delayed or rejected PMFBY insurance claims?',
      kn: 'PMFBY ಬೆಳೆ ವಿಮೆ ಹಕ್ಕು ವಿಳಂಬವಾದರೆ ಅಥವಾ ತಿರಸ್ಕೃತವಾದರೆ ಎಲ್ಲಿ ದೂರು ನೀಡಬೇಕು?',
      hi: 'PMFBY फसल बीमा दावा देरी या अस्वीकृति की शिकायत कहाँ करें?',
    },
  },
];

export const SAMPLE_CONVERSATIONS: SampleConversation[] = [
  {
    id: 'sc-membership',
    title: {
      en: 'Applying for Cooperative Membership',
      kn: 'ಸಹಕಾರ ಸದಸ್ಯತ್ವಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ',
      hi: 'सहकारी सदस्यता के लिए आवेदन',
    },
    topic: {
      en: 'Membership',
      kn: 'ಸದಸ್ಯತ್ವ',
      hi: 'सदस्यता',
    },
    messages: [
      {
        role: 'user',
        content: {
          en: 'How do I apply for membership in a cooperative society?',
          kn: 'ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯತ್ವಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?',
          hi: 'सहकारी समिति की सदस्यता के लिए आवेदन कैसे करें?',
        },
      },
      {
        role: 'assistant',
        content: {
          en: 'To become a member of a cooperative society (such as your local PACS), follow these general steps:\n\n1. Confirm eligibility under the society by-laws (such as living or farming in the society area and meeting age criteria).\n2. Visit the society office and request the official Membership Application Form.\n3. Carry basic documents: identity/address proof (Aadhaar or voter ID), passport-size photos, and land/cultivation proof if applying to an agricultural credit society.\n4. Pay the prescribed share capital and entrance fee against an official stamped receipt.\n5. Keep your acknowledgment copy. The managing committee reviews the application according to the applicable State Cooperative Societies Act.\n\nIf you are unsure about local fees or timelines, please ask your PACS Secretary or the jurisdictional Assistant Registrar of Cooperative Societies.',
          kn: 'ಸ್ಥಳೀಯ ಸಹಕಾರ ಸಂಘದಲ್ಲಿ (ಉದಾ: PACS) ಸದಸ್ಯತ್ವ ಪಡೆಯಲು ಈ ಸಾಮಾನ್ಯ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ:\n\n1. ಸಂಘದ ಉಪನಿಯಮಗಳ ಪ್ರಕಾರ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ (ಸಂಘದ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ವಾಸ ಅಥವಾ ಕೃಷಿ ಚಟುವಟಿಕೆ).\n2. ಸಂಘದ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ ಅಧಿಕೃತ ಸದಸ್ಯತ್ವ ಅರ್ಜಿ ನಮೂನೆ ಪಡೆಯಿರಿ.\n3. ಮೂಲ ದಾಖಲೆಗಳನ್ನು ತೆಗೆದುಕೊಂಡು ಹೋಗಿ: ಗುರುತಿನ/ವಿಳಾಸ ಪುರಾವೆ, ಫೋಟೋಗಳು ಮತ್ತು ಕೃಷಿ ಸಂಘವಾದರೆ ಜಮೀನಿನ ದಾಖಲೆಗಳು.\n4. ನಿಗದಿತ ಷೇರು ಬಂಡವಾಳ ಮತ್ತು ಪ್ರವೇಶ ಶುಲ್ಕವನ್ನು ಪಾವತಿಸಿ ಅಧಿಕೃತ ರಸೀದಿ ಪಡೆಯಿರಿ.\n5. ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ಸ್ವೀಕೃತಿ ಪ್ರತಿಯನ್ನು ಜೋಪಾನವಾಗಿಡಿ. ಆಡಳಿತ ಮಂಡಳಿಯು ರಾಜ್ಯ ಸಹಕಾರ ಕಾನೂನಿನ ಪ್ರಕಾರ ಪರಿಶೀಲಿಸುತ್ತದೆ.\n\nನಿಖರ ಶುಲ್ಕ ಮತ್ತು ಸಮಯದ ಬಗ್ಗೆ ನಿಮ್ಮ PACS ಕಾರ್ಯದರ್ಶಿ ಅಥವಾ ಸಹಕಾರ ಸಂಘಗಳ ಸಹಾಯಕ ನಿಬಂಧಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
          hi: 'स्थानीय सहकारी समिति (जैसे PACS) का सदस्य बनने के लिए ये सामान्य चरण अपनाएं:\n\n1. समिति के उप-नियमों के अनुसार पात्रता जांचें (जैसे क्षेत्र में निवास या खेती)।\n2. समिति कार्यालय जाकर आधिकारिक सदस्यता आवेदन पत्र लें।\n3. बुनियादी दस्तावेज़ साथ रखें: पहचान/पता प्रमाण, पासपोर्ट फोटो और कृषि समिति के लिए भूमि/खेती से जुड़े कागज़ात।\n4. निर्धारित शेयर राशि व प्रवेश शुल्क जमा करके रसीद अवश्य लें।\n5. आवेदन की पावती सुरक्षित रखें। प्रबंध समिति राज्य सहकारी अधिनियम के अनुसार निर्णय लेती है।\n\nसटीक शुल्क और समय-सीमा की पुष्टि अपने PACS सचिव या सहायक रजिस्ट्रार (RCS) से करें।',
        },
        sources: [
          { title: 'Ministry of Cooperation', url: 'https://cooperation.gov.in/' },
          { title: 'National Portal of India', url: 'https://www.india.gov.in/' },
        ],
      },
    ],
  },
  {
    id: 'sc-pacs',
    title: {
      en: 'Services Provided by PACS',
      kn: 'PACS ನೀಡುವ ಸೇವೆಗಳು',
      hi: 'PACS द्वारा दी जाने वाली सेवाएं',
    },
    topic: {
      en: 'PACS',
      kn: 'PACS',
      hi: 'PACS',
    },
    messages: [
      {
        role: 'user',
        content: {
          en: 'What services do PACS provide to farmers?',
          kn: 'PACS ಸಂಘಗಳು ರೈತರಿಗೆ ಯಾವ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತವೆ?',
          hi: 'PACS किसानों को कौन-कौन सी सेवाएं देते हैं?',
        },
      },
      {
        role: 'assistant',
        content: {
          en: 'Primary Agricultural Credit Societies (PACS) serve as the village-level pillar of the cooperative credit system. Common services include:\n\n- Short-term and medium-term agricultural loans for seeds, cultivation, and farm needs.\n- Supply of quality seeds, fertilizers, and farm inputs.\n- Storage/godown facilities and grain procurement support (where available).\n- Processing crop insurance enrollments such as PMFBY for loanee and member farmers.\n- Expanded services under the Ministry of Cooperation model by-laws, such as Common Service Centre (CSC) digital services, Jan Aushadhi Kendra, dairy/fisheries support, or custom hiring centers in participating societies.\n\nExact services vary by village society, so check with your local PACS Secretary for what is currently active.',
          kn: 'ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘಗಳು (PACS) ಗ್ರಾಮ ಮಟ್ಟದ ಸಹಕಾರ ವ್ಯವಸ್ಥೆಯ ಮೂಲ ಆಧಾರವಾಗಿವೆ. ಸಾಮಾನ್ಯ ಸೇವೆಗಳು:\n\n- ಬಿತ್ತನೆ ಬೀಜ, ಕೃಷಿ ವೆಚ್ಚ ಮತ್ತು ಇತರ ಅಗತ್ಯಗಳಿಗೆ ಅಲ್ಪಾವಧಿ ಮತ್ತು ಮಧ್ಯಮಾವಧಿ ಸಾಲಗಳು.\n- ಗುಣಮಟ್ಟದ ಬೀಜಗಳು, ರಸಗೊಬ್ಬರ ಮತ್ತು ಕೃಷಿ ಪರಿಕರಗಳ ಪೂರೈಕೆ.\n- ಧಾನ್ಯ ಸಂಗ್ರಹಣಾ ಗೋದಾಮು ಮತ್ತು ಖರೀದಿ ಬೆಂಬಲ (ಲಭ್ಯವಿರುವೆಡೆ).\n- ಸದಸ್ಯ ರೈತರಿಗೆ PMFBY ಬೆಳೆ ವಿಮೆ ನೋಂದಣಿ ಸಹಾಯ.\n- ಮಾದರಿ ಉಪನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ CSC ಡಿಜಿಟಲ್ ಸೇವೆಗಳು, ಜನ ಔಷಧಿ ಕೇಂದ್ರ ಅಥವಾ ಹೈನುಗಾರಿಕೆ ಬೆಂಬಲ (ಭಾಗವಹಿಸುವ ಸಂಘಗಳಲ್ಲಿ).\n\nಪ್ರತಿ ಸಂಘದಲ್ಲಿನ ಸೇವೆಗಳು ಭಿನ್ನವಾಗಿರಬಹುದು; ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸ್ಥಳೀಯ PACS ಕಾರ್ಯದರ್ಶಿಯನ್ನು ವಿಚಾರಿಸಿ.',
          hi: 'प्राथमिक कृषि ऋण समितियां (PACS) गांव स्तर पर सहकारी ऋण प्रणाली की मुख्य आधार हैं। सामान्य सेवाएं:\n\n- बीज, खेती और अन्य कृषि आवश्यकताओं के लिए अल्पकालिक और मध्यम अवधि के ऋण।\n- गुणवत्तापूर्ण बीज, खाद और कृषि सामग्री की आपूर्ति।\n- अनाज भंडारण (गोदाम) और खरीद सहायता (जहाँ उपलब्ध हो)।\n- सदस्य किसानों के लिए PMFBY फसल बीमा पंजीकरण में सहायता।\n- मॉडल उप-नियमों के तहत CSC डिजिटल सेवाएं, जन औषधि केंद्र, डेयरी/मत्स्य सहायता आदि (भागीदार समितियों में)।\n\nहर समिति की सक्रिय सेवाएं अलग हो सकती हैं, इसलिए स्थानीय PACS सचिव से पुष्टि करें।',
        },
        sources: [
          { title: 'Ministry of Cooperation', url: 'https://cooperation.gov.in/' },
          { title: 'NABARD', url: 'https://www.nabard.org/' },
        ],
      },
    ],
  },
  {
    id: 'sc-pmfby',
    title: {
      en: 'How PMFBY Crop Insurance Works',
      kn: 'PMFBY ಬೆಳೆ ವಿಮೆ ಕಾರ್ಯವಿಧಾನ',
      hi: 'PMFBY फसल बीमा कैसे काम करता है',
    },
    topic: {
      en: 'PMFBY',
      kn: 'PMFBY',
      hi: 'PMFBY',
    },
    messages: [
      {
        role: 'user',
        content: {
          en: 'How does PMFBY work?',
          kn: 'PMFBY ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
          hi: 'PMFBY कैसे काम करता है?',
        },
      },
      {
        role: 'assistant',
        content: {
          en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY) is a government-sponsored crop insurance scheme designed to protect farmers against financial loss from unforeseen natural risks.\n\n- Who can join: Both loanee and non-loanee farmers growing notified crops in notified areas (state rules apply for tenant/sharecropper documentation).\n- Risk coverage: Covers yield losses from non-preventable natural calamities, prevented sowing, post-harvest losses, and localized calamities such as hailstorm or inundation as per scheme guidelines.\n- Enrollment: Apply through your PACS/bank, Common Service Centre (CSC), or directly on pmfby.gov.in before the seasonal cutoff date.\n- Always save your enrollment receipt and policy number.\n\nNotified crops, premium shares, and enrollment deadlines change by season and district. Always confirm exact details on https://pmfby.gov.in/ or with your District Agriculture Officer.',
          kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (PMFBY) ಪ್ರಕೃತಿ ವಿಕೋಪಗಳಿಂದಾಗುವ ಬೆಳೆ ನಷ್ಟದಿಂದ ರೈತರಿಗೆ ಆರ್ಥಿಕ ರಕ್ಷಣೆ ನೀಡುವ ಸರ್ಕಾರಿ ಬೆಳೆ ವಿಮಾ ಯೋಜನೆಯಾಗಿದೆ.\n\n- ಯಾರು ಸೇರಬಹುದು: ಅಧಿಸೂಚಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಸಾಲ ಪಡೆದ ಮತ್ತು ಸಾಲ ಪಡೆಯದ ರೈತರು.\n- ವಿಮಾ ವ್ಯಾಪ್ತಿ: ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳಿಂದಾಗುವ ಇಳುವರಿ ನಷ್ಟ, ಬಿತ್ತನೆ ವೈಫಲ್ಯ, ಕೊಯ್ಲಿನ ನಂತರದ ನಷ್ಟ ಮತ್ತು ಆಲಿಕಲ್ಲು/ಪ್ರವಾಹದಂತಹ ಸ್ಥಳೀಯ ವಿಪತ್ತುಗಳು.\n- ನೋಂದಣಿ: PACS/ಬ್ಯಾಂಕ್, CSC ಕೇಂದ್ರ ಅಥವಾ pmfby.gov.in ಮೂಲಕ ನಿಗದಿತ ದಿನಾಂಕದೊಳಗೆ ನೋಂದಾಯಿಸಿ.\n- ನಿಮ್ಮ ಪಾಲಿಸಿ ಸಂಖ್ಯೆ ಮತ್ತು ರಸೀದಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ.\n\nಬೆಳೆಗಳ ಪಟ್ಟಿ ಮತ್ತು ಅಂತಿಮ ದಿನಾಂಕಗಳು ಪ್ರತಿ ಋತುವಿಗೆ ಬದಲಾಗುತ್ತವೆ. ನಿಖರ ಮಾಹಿತಿಗಾಗಿ pmfby.gov.in ಪರಿಶೀಲಿಸಿ.',
          hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY) प्राकृतिक आपदाओं से होने वाले फसल नुकसान की भरपाई के लिए सरकार समर्थित फसल बीमा योजना है।\n\n- पात्रता: अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले ऋणी व गैर-ऋणी दोनों किसान (बटाईदार किसानों हेतु राज्य के नियम लागू होते हैं)।\n- जोखिम सुरक्षा: प्राकृतिक आपदा से उपज हानि, बुवाई न हो पाना, कटाई के बाद का नुकसान और स्थानीय आपदाएं (जैसे ओलावृष्टि या जलभराव)।\n- पंजीकरण: समय-सीमा से पहले PACS/बैंक, CSC या pmfby.gov.in के माध्यम से आवेदन करें।\n- रसीद और पॉलिसी नंबर सुरक्षित रखें।\n\nअधिसूचित फसलें, प्रीमियम और अंतिम तिथियाँ मौसम व ज़िले के अनुसार बदलती हैं। सटीक जानकारी pmfby.gov.in पर देखें।',
        },
        sources: [{ title: 'PMFBY Official Portal', url: 'https://pmfby.gov.in/' }],
      },
    ],
  },
  {
    id: 'sc-claim',
    title: {
      en: 'Checking Crop Insurance Claims',
      kn: 'ಬೆಳೆ ವಿಮೆ ಹಕ್ಕು ಪರಿಶೀಲನೆ',
      hi: 'फसल बीमा दावे की जांच',
    },
    topic: {
      en: 'Claims',
      kn: 'ವಿಮಾ ಹಕ್ಕು',
      hi: 'बीमा दावा',
    },
    messages: [
      {
        role: 'user',
        content: {
          en: 'How do I check crop insurance claim procedures?',
          kn: 'ಬೆಳೆ ವಿಮೆ ಹಕ್ಕು ಪ್ರಕ್ರಿಯೆಯನ್ನು ಹೇಗೆ ಪರಿಶೀಲಿಸುವುದು?',
          hi: 'फसल बीमा दावा प्रक्रिया की जांच कैसे करें?',
        },
      },
      {
        role: 'assistant',
        content: {
          en: 'Here are the standard steps to report crop loss and track a PMFBY claim:\n\n1. Report localized crop damage quickly (within the official scheme intimation window—commonly 72 hours for localized/post-harvest loss, verify current guideline on pmfby.gov.in).\n2. Intimate via the Crop Insurance App, the official PMFBY helpline (14447), your bank/PACS branch, or the District Agriculture Officer.\n3. Keep your policy/application number, bank passbook, land record, and clear photos of damaged crops ready.\n4. To check application or claim status online, visit https://pmfby.gov.in/ and open the Application Status option using your receipt number.\n\nNote that widespread yield-based claims are assessed through official Crop Cutting Experiments (CCE) notified by the state government.',
          kn: 'PMFBY ಬೆಳೆ ನಷ್ಟ ವರದಿ ಮತ್ತು ಹಕ್ಕು ಸ್ಥಿತಿ ಪರಿಶೀಲನೆಯ ಸಾಮಾನ್ಯ ಹಂತಗಳು:\n\n1. ಸ್ಥಳೀಯ ಬೆಳೆ ನಷ್ಟವನ್ನು ತಕ್ಷಣವೇ ವರದಿ ಮಾಡಿ (ಸಾಮಾನ್ಯವಾಗಿ 72 ಗಂಟೆಗಳ ಒಳಗೆ; ಪ್ರಸ್ತುತ ಮಾರ್ಗಸೂಚಿಯನ್ನು pmfby.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).\n2. Crop Insurance App, PMFBY ಸಹಾಯವಾಣಿ (14447), ನಿಮ್ಮ ಬ್ಯಾಂಕ್/PACS ಅಥವಾ ಜಿಲ್ಲಾ ಕೃಷಿ ಅಧಿಕಾರಿಗಳಿಗೆ ತಿಳಿಸಿ.\n3. ಪಾಲಿಸಿ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್, ಜಮೀನು ದಾಖಲೆ ಮತ್ತು ನಷ್ಟವಾದ ಬೆಳೆಯ ಫೋಟೋಗಳನ್ನು ಸಿದ್ಧವಾಗಿಡಿ.\n4. ಆನ್‌ಲೈನ್ ಸ್ಥಿತಿ ನೋಡಲು https://pmfby.gov.in/ ತೆರೆದು ರಸೀದಿ ಸಂಖ್ಯೆ ಬಳಸಿ Application Status ಪರಿಶೀಲಿಸಿ.\n\nಸಾರ್ವತ್ರಿಕ ಇಳುವರಿ ಆಧಾರಿತ ಹಕ್ಕುಗಳನ್ನು ರಾಜ್ಯ ಸರ್ಕಾರದ ಬೆಳೆ ಕಟಾವು ಪ್ರಯೋಗಗಳ (CCE) ಆಧಾರದ ಮೇಲೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.',
          hi: 'PMFBY फसल नुकसान की सूचना और दावा स्थिति जांचने के सामान्य चरण:\n\n1. स्थानीय फसल नुकसान की सूचना तुरंत दें (सामान्यतः योजना नियमों के अनुसार 72 घंटे के भीतर; pmfby.gov.in पर वर्तमान नियम जांचें)।\n2. Crop Insurance App, PMFBY हेल्पलाइन (14447), बैंक/PACS शाखा या ज़िला कृषि अधिकारी को सूचना दें।\n3. पॉलिसी/रसीद संख्या, बैंक पासबुक, भूमि रिकॉर्ड और प्रभावित फसल के फोटो रखें।\n4. ऑनलाइन स्थिति जानने के लिए https://pmfby.gov.in/ पर जाकर रसीद संख्या से Application Status देखें।\n\nव्यापक उपज आधारित दावे राज्य सरकार के क्रॉप कटिंग प्रयोग (CCE) से तय होते हैं।',
        },
        sources: [{ title: 'PMFBY Official Portal', url: 'https://pmfby.gov.in/' }],
      },
    ],
  },
  {
    id: 'sc-complaint',
    title: {
      en: 'Raising a Cooperative Complaint',
      kn: 'ಸಹಕಾರ ಸಂಘದ ವಿರುದ್ಧ ದೂರು',
      hi: 'सहकारी समिति के खिलाफ शिकायत',
    },
    topic: {
      en: 'Grievance',
      kn: 'ದೂರು',
      hi: 'शिकायत',
    },
    messages: [
      {
        role: 'user',
        content: {
          en: 'How do I raise a complaint against a cooperative society?',
          kn: 'ಸಹಕಾರ ಸಂಘದ ವಿರುದ್ಧ ದೂರು ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?',
          hi: 'सहकारी समिति के विरुद्ध शिकायत कैसे दर्ज करें?',
        },
      },
      {
        role: 'assistant',
        content: {
          en: 'Follow this step-by-step official escalation path for cooperative disputes:\n\n1. Keep all records together: receipts, share certificate, passbook entries, loan statements, and any written notices.\n2. Submit a signed written complaint to the society Secretary or Managing Committee and ask for a dated acknowledgment copy.\n3. If there is no satisfactory response, file a formal complaint with the jurisdictional Assistant Registrar or Deputy Registrar of Cooperative Societies (RCS) in your district.\n4. For financial irregularities or member disputes under state jurisdiction, the Registrar office can guide inquiry or arbitration under the State Cooperative Societies Act.\n\nImportant: The grievance form inside Krishi Mitra is a prototype demonstration only. For legal action, always submit your complaint directly to the official authority.',
          kn: 'ಸಹಕಾರ ಸಂಘದ ವಿವಾದಗಳಿಗೆ ಈ ಅಧಿಕೃತ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ:\n\n1. ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ: ರಸೀದಿಗಳು, ಷೇರು ಪ್ರಮಾಣಪತ್ರ, ಪಾಸ್‌ಬುಕ್ ದಾಖಲೆಗಳು ಮತ್ತು ನೋಟಿಸ್‌ಗಳು.\n2. ಸಂಘದ ಕಾರ್ಯದರ್ಶಿ ಅಥವಾ ಆಡಳಿತ ಮಂಡಳಿಗೆ ಲಿಖಿತ ದೂರು ನೀಡಿ ದಿನಾಂಕ ಸಹಿತ ಸ್ವೀಕೃತಿ ಪಡೆಯಿರಿ.\n3. ಸಮಾಧಾನಕರ ಉತ್ತರ ದೊರೆಯದಿದ್ದರೆ ಜಿಲ್ಲೆಯ ಸಹಾಯಕ ನಿಬಂಧಕರು ಅಥವಾ ಉಪ ನಿಬಂಧಕರು (RCS) ಅವರಿಗೆ ಅಧಿಕೃತ ದೂರು ಸಲ್ಲಿಸಿ.\n4. ಹಣಕಾಸು ಅವ್ಯವಹಾರ ಅಥವಾ ಸದಸ್ಯರ ವಿವಾದಗಳಿಗೆ ರಾಜ್ಯ ಸಹಕಾರ ಕಾನೂನಿನ ಪ್ರಕಾರ ನಿಬಂಧಕರ ಕಚೇರಿ ತನಿಖೆ ಅಥವಾ ಮಧ್ಯಸ್ಥಿಕೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.\n\nಗಮನಿಸಿ: ಕೃಷಿ ಮಿತ್ರದಲ್ಲಿರುವ ದೂರು ಫಾರ್ಮ್ ಕೇವಲ ಮಾದರಿ ಪ್ರದರ್ಶನವಾಗಿದೆ. ಅಧಿಕೃತ ಕ್ರಮಕ್ಕಾಗಿ ನೇರವಾಗಿ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳಿಗೆ ದೂರು ನೀಡಿ.',
          hi: 'सहकारी समिति संबंधी विवादों के लिए यह आधिकारिक प्रक्रिया अपनाएं:\n\n1. सभी दस्तावेज़ एकत्र करें: रसीदें, शेयर प्रमाण पत्र, पासबुक प्रविष्टियां और कोई भी लिखित नोटिस।\n2. समिति सचिव या प्रबंध समिति को हस्ताक्षरित लिखित शिकायत दें और दिनांकित पावती प्राप्त करें।\n3. संतोषजनक समाधान न मिलने पर अपने ज़िले के सहायक या उप रजिस्ट्रार सहकारी समितियां (RCS) को औपचारिक शिकायत दें।\n4. वित्तीय अनियमितता या सदस्य विवादों के लिए रजिस्ट्रार कार्यालय राज्य सहकारी अधिनियम के अंतर्गत जांच या मध्यस्थता का मार्गदर्शन करता है।\n\nमहत्वपूर्ण: कृषि मित्र का शिकायत फॉर्म केवल प्रोटोटाइप डेमो है। आधिकारिक कार्रवाई हेतु सीधे सक्षम प्राधिकरण से संपर्क करें।',
        },
        sources: [
          { title: 'Ministry of Cooperation', url: 'https://cooperation.gov.in/' },
          { title: 'National Portal of India', url: 'https://www.india.gov.in/' },
        ],
      },
    ],
  },
];

export const FEATURED_SCHEMES: SchemeItem[] = [
  {
    id: 'pmfby',
    image: ASSETS.cropField,
    officialUrl: 'https://pmfby.gov.in/',
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (PMFBY)',
      hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    },
    summary: {
      en: 'Crop insurance covering financial losses caused by non-preventable natural calamities, prevented sowing, localized risks, and post-harvest damage for notified crops.',
      kn: 'ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳಿಗೆ ಪ್ರಕೃತಿ ವಿಕೋಪಗಳು, ಬಿತ್ತನೆ ವೈಫಲ್ಯ, ಸ್ಥಳೀಯ ಅಪಾಯಗಳು ಮತ್ತು ಕೊಯ್ಲಿನ ನಂತರದ ನಷ್ಟಕ್ಕೆ ವಿಮಾ ರಕ್ಷಣೆ.',
      hi: 'अधिसूचित फसलों के लिए प्राकृतिक आपदाओं, बुवाई विफलता और कटाई उपरांत नुकसान से सुरक्षा देने वाली फसल बीमा योजना।',
    },
    whoCanApply: {
      en: 'Loanee and non-loanee cultivators growing notified crops in notified areas.',
      kn: 'ಅಧಿಸೂಚಿತ ಪ್ರದೇಶದಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆ ಬೆಳೆಯುವ ರೈತರು.',
      hi: 'अधिसूचित क्षेत्र में अधिसूचित फसल उगाने वाले सभी पात्र किसान।',
    },
    keySteps: {
      en: 'Enroll via PACS, bank branch, CSC, or pmfby.gov.in before the seasonal cutoff date.',
      kn: 'ಅಂತಿಮ ದಿನಾಂಕದೊಳಗೆ PACS, ಬ್ಯಾಂಕ್, CSC ಅಥವಾ pmfby.gov.in ಮೂಲಕ ನೋಂದಾಯಿಸಿ.',
      hi: 'अंतिम तिथि से पूर्व PACS, बैंक, CSC या pmfby.gov.in पर आवेदन करें।',
    },
    askPrompt: {
      en: 'Explain PMFBY eligibility, documents required, and how to report crop loss.',
      kn: 'PMFBY ಅರ್ಹತೆ, ಬೇಕಾದ ದಾಖಲೆಗಳು ಮತ್ತು ಬೆಳೆ ನಷ್ಟ ವರದಿ ವಿಧಾನವನ್ನು ವಿವರಿಸಿ.',
      hi: 'PMFBY की पात्रता, आवश्यक दस्तावेज़ और फसल नुकसान सूचना की प्रक्रिया समझाएं।',
    },
  },
  {
    id: 'pacs-computerization',
    image: ASSETS.pacsBuilding,
    officialUrl: 'https://cooperation.gov.in/',
    name: {
      en: 'Computerization of PACS',
      kn: 'PACS ಗಣಕೀಕರಣ ಯೋಜನೆ',
      hi: 'PACS का कंप्यूटरीकरण',
    },
    department: {
      en: 'Ministry of Cooperation',
      kn: 'ಸಹಕಾರ ಸಚಿವಾಲಯ',
      hi: 'सहकारिता मंत्रालय',
    },
    summary: {
      en: 'Brings village-level Primary Agricultural Credit Societies onto a unified ERP digital system to improve accounting transparency, faster loan processing, and audit accuracy.',
      kn: 'ಗ್ರಾಮ ಮಟ್ಟದ PACS ಸಂಘಗಳ ಲೆಕ್ಕಪತ್ರ ಪಾರದರ್ಶಕತೆ, ವೇಗದ ಸಾಲ ವಿತರಣೆ ಮತ್ತು ನಿಖರ ಆಡಿಟ್‌ಗಾಗಿ ಏಕೀಕೃತ ERP ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆ.',
      hi: 'लेखा पारदर्शिता, तेज़ ऋण वितरण और सटीक ऑडिट के लिए ग्रामीण PACS समितियों को एकीकृत ERP डिजिटल प्रणाली से जोड़ने की पहल।',
    },
    whoCanApply: {
      en: 'Functional PACS nominated through State Cooperative Departments and NABARD.',
      kn: 'ರಾಜ್ಯ ಸಹಕಾರ ಇಲಾಖೆ ಮತ್ತು NABARD ಮೂಲಕ ಆಯ್ಕೆಯಾದ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿರುವ PACS.',
      hi: 'राज्य सहकारिता विभाग और NABARD द्वारा नामित सक्रिय PACS समितियां।',
    },
    keySteps: {
      en: 'Check participation status with your local PACS Secretary or District Central Cooperative Bank.',
      kn: 'ಸ್ಥಳೀಯ PACS ಕಾರ್ಯದರ್ಶಿ ಅಥವಾ DCCB ಬ್ಯಾಂಕ್ ಮೂಲಕ ಸ್ಥಿತಿ ತಿಳಿಯಿರಿ.',
      hi: 'अपने स्थानीय PACS सचिव या DCCB बैंक से स्थिति की जानकारी लें।',
    },
    askPrompt: {
      en: 'How does the Computerization of PACS scheme benefit ordinary farmer members?',
      kn: 'PACS ಗಣಕೀಕರಣ ಯೋಜನೆಯಿಂದ ಸಾಮಾನ್ಯ ರೈತ ಸದಸ್ಯರಿಗೆ ಹೇಗೆ ಪ್ರಯೋಜನವಾಗುತ್ತದೆ?',
      hi: 'PACS कंप्यूटरीकरण योजना से सामान्य किसान सदस्यों को क्या लाभ मिलता है?',
    },
  },
  {
    id: 'model-bylaws',
    officialUrl: 'https://cooperation.gov.in/',
    name: {
      en: 'Model Bye-Laws for Multipurpose PACS',
      kn: 'ಬಹುಉದ್ದೇಶಿತ PACS ಮಾದರಿ ಉಪನಿಯಮಗಳು',
      hi: 'बहुउद्देशीय PACS मॉडल उप-नियम',
    },
    department: {
      en: 'Ministry of Cooperation',
      kn: 'ಸಹಕಾರ ಸಚಿವಾಲಯ',
      hi: 'सहकारिता मंत्रालय',
    },
    summary: {
      en: 'Enables rural PACS to diversify into dairy, fisheries, godowns, CSC digital services, custom hiring, and retail distribution subject to state adoption.',
      kn: 'ರಾಜ್ಯ ಸರ್ಕಾರಗಳ ಅಂಗೀಕಾರದ ಮೇರೆಗೆ PACS ಸಂಘಗಳಿಗೆ ಹೈನುಗಾರಿಕೆ, ಗೋದಾಮು, CSC ಮತ್ತು ವಿವಿಧ ಗ್ರಾಮೀಣ ಸೇವೆಗಳಿಗೆ ಅವಕಾಶ.',
      hi: 'राज्यों की स्वीकृति के अनुसार PACS को डेयरी, गोदाम, CSC डिजिटल सेवाओं और विविध ग्रामीण कारोबार से जोड़ने की व्यवस्था।',
    },
    whoCanApply: {
      en: 'Registered PACS adopting the state-notified model bye-laws.',
      kn: 'ರಾಜ್ಯ ಅಧಿಸೂಚಿತ ಮಾದರಿ ಉಪನಿಯಮಗಳನ್ನು ಅಳವಡಿಸಿಕೊಳ್ಳುವ ನೋಂದಾಯಿತ PACS.',
      hi: 'राज्य द्वारा अधिसूचित मॉडल उप-नियम अपनाने वाली पंजीकृत PACS।',
    },
    keySteps: {
      en: 'Adopted through General Body resolution and registered with the Registrar of Cooperative Societies.',
      kn: 'ಸಾಮಾನ್ಯ ಸಭೆಯ ನಿರ್ಣಯದ ಮೂಲಕ ಅಂಗೀಕರಿಸಿ ಸಹಕಾರ ನಿಬಂಧಕರ ಬಳಿ ನೋಂದಾಯಿಸಬೇಕು.',
      hi: 'आम सभा के प्रस्ताव से स्वीकार कर रजिस्ट्रार के पास पंजीकृत कराया जाता है।',
    },
    askPrompt: {
      en: 'What new activities can a PACS undertake under the Model Bye-Laws?',
      kn: 'ಮಾದರಿ ಉಪನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ PACS ಯಾವ ಹೊಸ ಸೇವೆಗಳನ್ನು ಆರಂಭಿಸಬಹುದು?',
      hi: 'मॉडल उप-नियमों के तहत PACS कौन से नए कार्य शुरू कर सकता है?',
    },
  },
  {
    id: 'kcc',
    officialUrl: 'https://www.nabard.org/',
    name: {
      en: 'Kisan Credit Card (KCC)',
      kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)',
      hi: 'किसान क्रेडिट कार्ड (KCC)',
    },
    department: {
      en: 'NABARD & Cooperative / Commercial Banks',
      kn: 'NABARD ಮತ್ತು ಸಹಕಾರ / ವಾಣಿಜ್ಯ ಬ್ಯಾಂಕುಗಳು',
      hi: 'NABARD एवं सहकारी / वाणिज्यिक बैंक',
    },
    summary: {
      en: 'Provides timely short-term credit access for crop cultivation, post-harvest expenses, and allied dairy or fisheries working capital requirements.',
      kn: 'ಬೆಳೆ ಸಾಗುವಳಿ, ಕೊಯ್ಲಿನ ನಂತರದ ವೆಚ್ಚ ಮತ್ತು ಹೈನುಗಾರಿಕೆ/ಮೀನುಗಾರಿಕೆ ಅಗತ್ಯಗಳಿಗೆ ಸುಲಭ ಅಲ್ಪಾವಧಿ ಸಾಲ.',
      hi: 'फसल खेती, कटाई के बाद के खर्च और डेयरी/मत्स्य कार्यशील पूंजी हेतु समय पर अल्पकालिक ऋण सुविधा।',
    },
    whoCanApply: {
      en: 'Owner cultivators, tenant farmers, oral lessees, and eligible Self-Help / Joint Liability Groups.',
      kn: 'ಭೂಮಾಲೀಕ ರೈತರು, ಗುತ್ತಿಗೆ ರೈತರು ಮತ್ತು ಅರ್ಹ ಸ್ವ-ಸಹಾಯ ಗುಂಪುಗಳು.',
      hi: 'भू-स्वामी किसान, बटाईदार और पात्र स्वयं सहायता समूह।',
    },
    keySteps: {
      en: 'Apply with land records, KYC proof, and photos at your PACS, DCCB, or bank branch.',
      kn: 'ಜಮೀನು ದಾಖಲೆ, KYC ಮತ್ತು ಫೋಟೋಗಳೊಂದಿಗೆ PACS, DCCB ಅಥವಾ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      hi: 'भूमि रिकॉर्ड, KYC और फोटो के साथ PACS, DCCB या बैंक शाखा में आवेदन करें।',
    },
    askPrompt: {
      en: 'What documents are needed for a Kisan Credit Card loan and how should I manage repayments?',
      kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಸಾಲಕ್ಕೆ ಬೇಕಾದ ದಾಖಲೆಗಳು ಮತ್ತು ಮರುಪಾವತಿ ವಿಧಾನವೇನು?',
      hi: 'किसान क्रेडिट कार्ड के लिए कौन से दस्तावेज़ चाहिए और भुगतान कैसे करें?',
    },
  },
];

export const OFFICIAL_RESOURCES: ResourceItem[] = [
  {
    id: 'cooperation',
    title: {
      en: 'Ministry of Cooperation',
      kn: 'ಸಹಕಾರ ಸಚಿವಾಲಯ (Ministry of Cooperation)',
      hi: 'सहकारिता मंत्रालय (Ministry of Cooperation)',
    },
    organization: {
      en: 'Government of India',
      kn: 'ಭಾರತ ಸರ್ಕಾರ',
      hi: 'भारत सरकार',
    },
    description: {
      en: 'Official portal for national cooperative policy, Multi-State Cooperative Societies info, PACS strengthening, and Sahakar Se Samriddhi initiatives.',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಸಹಕಾರ ನೀತಿ, ಬಹು-ರಾಜ್ಯ ಸಹಕಾರ ಸಂಘಗಳು, PACS ಬಲವರ್ಧನೆ ಮತ್ತು ಸಹಕಾರ ಉಪಕ್ರಮಗಳ ಅಧಿಕೃತ ತಾಣ.',
      hi: 'राष्ट्रीय सहकारी नीति, बहु-राज्य सहकारी समितियों, PACS सुदृढ़ीकरण और सहकारी पहलों का आधिकारिक पोर्टल।',
    },
    url: 'https://cooperation.gov.in/',
    displayUrl: 'cooperation.gov.in',
  },
  {
    id: 'india-gov',
    title: {
      en: 'National Portal of India',
      kn: 'ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪೋರ್ಟಲ್ (India.gov.in)',
      hi: 'भारत का राष्ट्रीय पोर्टल (India.gov.in)',
    },
    organization: {
      en: 'National Informatics Centre',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಮಾಹಿತಿ ಕೇಂದ್ರ',
      hi: 'राष्ट्रीय सूचना विज्ञान केंद्र',
    },
    description: {
      en: 'Single-window access to central and state government schemes, citizen rights, acts, forms, and public grievance portals.',
      kn: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಕಾನೂನುಗಳು, ಅರ್ಜಿ ನಮೂನೆಗಳು ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಿಗೆ ಏಕಗವಾಕ್ಷಿ ಪ್ರವೇಶ.',
      hi: 'केंद्र और राज्य सरकार की योजनाओं, कानूनों, फॉर्म और जन-शिकायत सेवाओं का एकीकृत पोर्टल।',
    },
    url: 'https://www.india.gov.in/',
    displayUrl: 'india.gov.in',
  },
  {
    id: 'pmfby',
    title: {
      en: 'Pradhan Mantri Fasal Bima Yojana',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (PMFBY)',
      hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    },
    organization: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    },
    description: {
      en: 'Calculate estimated crop insurance premium, enroll before seasonal cutoff dates, check application status, and review official claim rules.',
      kn: 'ಬೆಳೆ ವಿಮೆ ಪ್ರೀಮಿಯಂ ಅಂದಾಜು, ನೋಂದಣಿ, ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಧಿಕೃತ ಹಕ್ಕು ನಿಯಮಗಳಿಗಾಗಿ.',
      hi: 'फसल बीमा प्रीमियम अनुमान, पंजीकरण, आवेदन स्थिति और आधिकारिक दावा नियमों की जांच करें।',
    },
    url: 'https://pmfby.gov.in/',
    displayUrl: 'pmfby.gov.in',
  },
  {
    id: 'nabard',
    title: {
      en: 'NABARD',
      kn: 'ನಬಾರ್ಡ್ (NABARD)',
      hi: 'नाबार्ड (NABARD)',
    },
    organization: {
      en: 'National Bank for Agriculture and Rural Development',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ಮತ್ತು ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿ ಬ್ಯಾಂಕ್',
      hi: 'राष्ट्रीय कृषि और ग्रामीण विकास बैंक',
    },
    description: {
      en: 'Guidance on rural cooperative credit institutions, PACS strengthening, refinance schemes, farmer producer organizations (FPOs), and financial literacy.',
      kn: 'ಗ್ರಾಮೀಣ ಸಹಕಾರ ಪತ್ತಿನ ಸಂಸ್ಥೆಗಳು, PACS ಅಭಿವೃದ್ಧಿ, FPO ಗಳು ಮತ್ತು ಹಣಕಾಸು ಸಾಕ್ಷರತೆಯ ಮಾಹಿತಿ.',
      hi: 'ग्रामीण सहकारी ऋण संस्थाओं, PACS विकास, FPO और वित्तीय साक्षरता से संबंधित आधिकारिक जानकारी।',
    },
    url: 'https://www.nabard.org/',
    displayUrl: 'nabard.org',
  },
  {
    id: 'digital-india',
    title: {
      en: 'Digital India',
      kn: 'ಡಿಜಿಟಲ್ ಇಂಡಿಯಾ (Digital India)',
      hi: 'डिजिटल इंडिया (Digital India)',
    },
    organization: {
      en: 'Ministry of Electronics & Information Technology',
      kn: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ ಸಚಿವಾಲಯ',
      hi: 'इलेक्ट्रॉनिकी और सूचना प्रौद्योगिकी मंत्रालय',
    },
    description: {
      en: 'Information on digital public services, Common Service Centres (CSCs), DigiLocker documents, and safe digital participation for rural citizens.',
      kn: 'ಡಿಜಿಟಲ್ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು, ಸಾಮಾನ್ಯ ಸೇವಾ ಕೇಂದ್ರಗಳು (CSC), DigiLocker ಮತ್ತು ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಸೇವೆಗಳ ಮಾಹಿತಿ.',
      hi: 'डिजिटल जन सेवाओं, कॉमन सर्विस सेंटर (CSC), DigiLocker और सुरक्षित डिजिटल सेवाओं की जानकारी।',
    },
    url: 'https://www.digitalindia.gov.in/',
    displayUrl: 'digitalindia.gov.in',
  },
];

export const STATES_AND_DISTRICTS: Record<string, string[]> = {
  Karnataka: [
    'Bagalkot',
    'Ballari',
    'Belagavi',
    'Bengaluru Rural',
    'Bengaluru Urban',
    'Bidar',
    'Chamarajanagar',
    'Chikkaballapur',
    'Chikkamagaluru',
    'Chitradurga',
    'Dakshina Kannada',
    'Davanagere',
    'Dharwad',
    'Gadag',
    'Hassan',
    'Haveri',
    'Kalaburagi',
    'Kodagu',
    'Kolar',
    'Koppal',
    'Mandya',
    'Mysuru',
    'Raichur',
    'Ramanagara',
    'Shivamogga',
    'Tumakuru',
    'Udupi',
    'Uttara Kannada',
    'Vijayanagara',
    'Vijayapura',
    'Yadgir',
  ],
  Maharashtra: ['Pune', 'Nashik', 'Nagpur', 'Satara', 'Sangli', 'Kolhapur', 'Solapur', 'Ahmednagar', 'Aurangabad'],
  'Andhra Pradesh': ['Anantapur', 'Chittoor', 'Guntur', 'Krishna', 'Kurnool', 'Prakasam', 'Visakhapatnam'],
  Telangana: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Nalgonda', 'Mahabubnagar'],
  'Tamil Nadu': ['Coimbatore', 'Erode', 'Madurai', 'Salem', 'Thanjavur', 'Tiruchirappalli', 'Vellore'],
  Kerala: ['Alappuzha', 'Ernakulam', 'Kannur', 'Kozhikode', 'Malappuram', 'Palakkad', 'Thrissur', 'Wayanad'],
  'Uttar Pradesh': ['Agra', 'Lucknow', 'Kanpur Nagar', 'Varanasi', 'Prayagraj', 'Meerut', 'Gorakhpur'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Sehore'],
  Gujarat: ['Ahmedabad', 'Anand', 'Banaskantha', 'Kheda', 'Mehsana', 'Rajkot', 'Surat'],
  Rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Alwar'],
};
