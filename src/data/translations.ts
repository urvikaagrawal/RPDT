import type { GrievanceCategory, Language, LocalizedText } from '../types';

export interface UIStrings {
  brandName: string;
  nav: {
    home: string;
    chat: string;
    schemes: string;
    grievance: string;
    resources: string;
    profile: string;
  };
  hero: {
    kicker: string;
    heading: string;
    subtitle: string;
    startChat: string;
    fileGrievance: string;
    photoCaption: string;
    trustLine: string;
  };
  dashboard: {
    heading: string;
    subtitle: string;
    openTopic: string;
  };
  schemes: {
    heading: string;
    subtitle: string;
    viewAll: string;
    eligibilityLabel: string;
    howToApplyLabel: string;
    askAssistant: string;
    officialPortal: string;
  };
  grievanceTeaser: {
    heading: string;
    subtitle: string;
    cta: string;
    loggedCount: string;
    demoNotice: string;
  };
  resources: {
    heading: string;
    subtitle: string;
    visitPortal: string;
    viewAll: string;
  };
  chat: {
    assistantName: string;
    assistantRole: string;
    greeting: string;
    suggestedHeading: string;
    samplesHeading: string;
    samplesSubtitle: string;
    loadSample: string;
    allCategories: string;
    catLaws: string;
    catPacs: string;
    catPmfby: string;
    catLoans: string;
    catSchemes: string;
    catGrievance: string;
    inputPlaceholder: string;
    send: string;
    clearChat: string;
    clearConfirm: string;
    voiceStart: string;
    voiceStop: string;
    voiceListening: string;
    voiceUnsupported: string;
    voiceError: string;
    listenResponse: string;
    stopReading: string;
    copyResponse: string;
    copied: string;
    sourcesLabel: string;
    retry: string;
    showPrompts: string;
    hidePrompts: string;
    sampleTag: string;
    disclaimer: string;
    loadingText: string;
    emptySuggestions: string;
    voiceLanguageHint: string;
    errorNetwork: string;
  };
  grievance: {
    heading: string;
    subtitle: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    formTitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    mobile: string;
    mobilePlaceholder: string;
    state: string;
    district: string;
    selectState: string;
    selectDistrict: string;
    societyName: string;
    societyPlaceholder: string;
    category: string;
    description: string;
    descriptionPlaceholder: string;
    attachment: string;
    attachmentHint: string;
    removeFile: string;
    submit: string;
    validationName: string;
    validationMobile: string;
    validationState: string;
    validationDistrict: string;
    validationSociety: string;
    validationDescription: string;
    successTitle: string;
    successBody: string;
    referenceLabel: string;
    submittedOnLabel: string;
    submitAnother: string;
    copyRef: string;
    historyTitle: string;
    historyEmpty: string;
    deleteRecord: string;
    categories: Record<GrievanceCategory, string>;
    escalationTitle: string;
    escalationSteps: string[];
  };
  profile: {
    title: string;
    subtitle: string;
    fullName: string;
    state: string;
    district: string;
    society: string;
    preferredLanguage: string;
    saveProfile: string;
    savedMessage: string;
    recentGrievances: string;
    noGrievances: string;
    localNote: string;
    close: string;
  };
  footer: {
    tagline: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    helplineLabel: string;
    helplineValue: string;
    copyright: string;
    linksHeading: string;
    portalsHeading: string;
  };
}

export const LANGUAGE_OPTIONS: Array<{ code: Language; label: string; nativeLabel: string; speechLang: string }> = [
  { code: 'en', label: 'EN', nativeLabel: 'English', speechLang: 'en-IN' },
  { code: 'kn', label: 'KN', nativeLabel: 'ಕನ್ನಡ', speechLang: 'kn-IN' },
  { code: 'hi', label: 'HI', nativeLabel: 'हिन्दी', speechLang: 'hi-IN' },
];

export const UI_STRINGS: Record<Language, UIStrings> = {
  en: {
    brandName: 'Krishi Mitra',
    nav: {
      home: 'Home',
      chat: 'Assistant',
      schemes: 'Schemes',
      grievance: 'Grievance',
      resources: 'Resources',
      profile: 'Profile',
    },
    hero: {
      kicker: 'Multilingual Cooperative Guidance · English · ಕನ್ನಡ · हिन्दी',
      heading: 'Your Cooperative. Your Rights. Your Digital Assistant.',
      subtitle:
        'Plain-language help for farmers, PACS members, and rural citizens on cooperative laws, government schemes, PMFBY crop insurance, agricultural credit, and grievance redressal.',
      startChat: 'Start Chatting',
      fileGrievance: 'File a Grievance',
      photoCaption: 'Rural cooperative members reviewing passbooks and credit records at a village society verandah.',
      trustLine: 'Supports voice input and spoken replies in English, Kannada, and Hindi.',
    },
    dashboard: {
      heading: 'Quick Assistance',
      subtitle: 'Select a topic to open guided questions with Krishi Mitra or go straight to grievance submission.',
      openTopic: 'Open guide',
    },
    schemes: {
      heading: 'Featured Cooperative & Farmer Schemes',
      subtitle: 'Verified overview of central initiatives for PACS members and cultivators. Confirm seasonal dates and state circulars on official portals.',
      viewAll: 'View all schemes',
      eligibilityLabel: 'Who can apply',
      howToApplyLabel: 'How to apply',
      askAssistant: 'Ask about this scheme',
      officialPortal: 'Official portal',
    },
    grievanceTeaser: {
      heading: 'Grievance Redressal & Complaint Guide',
      subtitle: 'Record a prototype complaint to receive a reference ID and follow the proper escalation route through your society committee and Registrar of Cooperative Societies.',
      cta: 'Open Grievance Form',
      loggedCount: 'saved demo records on this device',
      demoNotice: 'Prototype submissions stay in local browser storage and are not forwarded to government departments.',
    },
    resources: {
      heading: 'Official Government Portals',
      subtitle: 'Verify legal acts, insurance cutoff dates, circulars, and scheme forms directly from authorized Indian government websites.',
      visitPortal: 'Visit portal',
      viewAll: 'All resources',
    },
    chat: {
      assistantName: 'Krishi Mitra',
      assistantRole: 'Cooperative & Legal Guide',
      greeting:
        'Namaste! Welcome to Krishi Mitra. I can help you understand cooperative services, government schemes, crop insurance, financial matters, and your rights. How can I assist you today?',
      suggestedHeading: 'Suggested Questions',
      samplesHeading: 'Sample Walkthroughs',
      samplesSubtitle: 'Load a complete example conversation to see how Krishi Mitra explains key procedures.',
      loadSample: 'Open',
      allCategories: 'All',
      catLaws: 'Laws',
      catPacs: 'PACS',
      catPmfby: 'PMFBY',
      catLoans: 'Loans',
      catSchemes: 'Schemes',
      catGrievance: 'Grievance',
      inputPlaceholder: 'Ask about PACS, crop insurance, member rights, or loans...',
      send: 'Send',
      clearChat: 'Clear Chat',
      clearConfirm: 'Start a fresh conversation? Current messages will be cleared.',
      voiceStart: 'Speak question',
      voiceStop: 'Stop listening',
      voiceListening: 'Listening... speak clearly in your selected language.',
      voiceUnsupported: 'Voice recognition is not available in this browser. Please type your question or use Chrome / Edge.',
      voiceError: 'Could not capture audio. Check microphone permission and try again.',
      listenResponse: 'Listen',
      stopReading: 'Stop audio',
      copyResponse: 'Copy',
      copied: 'Copied',
      sourcesLabel: 'Reference links',
      retry: 'Retry',
      showPrompts: 'Questions',
      hidePrompts: 'Hide',
      sampleTag: 'Sample walkthrough',
      disclaimer: 'AI guidance for awareness. Verify exact legal provisions, deadlines, and rates with your PACS Secretary, Registrar of Cooperative Societies, or official portals.',
      loadingText: 'Preparing verified answer...',
      emptySuggestions: 'No questions in this category.',
      voiceLanguageHint: 'Voice language',
      errorNetwork: 'Could not connect to the assistant right now. Please check your connection and try again.',
    },
    grievance: {
      heading: 'Cooperative Grievance Redressal',
      subtitle: 'Use this form to document a cooperative, loan, membership, or crop insurance complaint and generate a demonstration reference ID.',
      demoBannerTitle: 'Prototype Demonstration Notice',
      demoBannerBody:
        'Submissions made here are stored locally on your device strictly for demonstration and project evaluation. They are NOT automatically forwarded to any government office, PACS, bank, or Registrar of Cooperative Societies.',
      formTitle: 'Submit a Prototype Grievance',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g., Ramesh Gowda',
      mobile: 'Mobile Number (10 digits)',
      mobilePlaceholder: 'e.g., 9845012345',
      state: 'State',
      district: 'District',
      selectState: 'Select state',
      selectDistrict: 'Select district',
      societyName: 'Cooperative Society / PACS Name',
      societyPlaceholder: 'e.g., Doddaballapur PACS Ltd.',
      category: 'Grievance Category',
      description: 'Detailed Description of the Issue',
      descriptionPlaceholder: 'Describe what happened, relevant dates, passbook/policy numbers (avoid sharing sensitive PINs or passwords), and the help you are requesting.',
      attachment: 'Supporting Document (Optional)',
      attachmentHint: 'Receipt, passbook copy, or notice (PDF, JPG, PNG up to 5 MB). Only file metadata is stored in this demo.',
      removeFile: 'Remove file',
      submit: 'Submit Grievance',
      validationName: 'Please enter your full name.',
      validationMobile: 'Please enter a valid 10-digit Indian mobile number.',
      validationState: 'Please select your state.',
      validationDistrict: 'Please select your district.',
      validationSociety: 'Please enter your cooperative society or PACS name.',
      validationDescription: 'Please provide at least 20 characters describing your issue.',
      successTitle: 'Prototype Grievance Logged',
      successBody:
        'Your demonstration complaint has been saved locally in this browser. Keep the reference ID below for your records. To file an official complaint, follow the authority escalation steps listed below.',
      referenceLabel: 'Reference ID',
      submittedOnLabel: 'Submitted on',
      submitAnother: 'Submit another grievance',
      copyRef: 'Copy ID',
      historyTitle: 'Saved Prototype Submissions',
      historyEmpty: 'No prototype grievances have been submitted on this device yet.',
      deleteRecord: 'Remove',
      categories: {
        loan: 'Loan-related issues',
        membership: 'Membership disputes',
        management: 'Cooperative management issues',
        insurance: 'Crop insurance claims',
        schemes: 'Government scheme benefits',
        irregularities: 'Financial irregularities',
        other: 'Other complaints',
      },
      escalationTitle: 'Official Escalation Route in India',
      escalationSteps: [
        '1. Submit a written application to your PACS Secretary or Managing Committee and keep a dated acknowledgment copy.',
        '2. If unresolved, approach the jurisdictional Assistant or Deputy Registrar of Cooperative Societies (RCS) in your district.',
        '3. For PMFBY crop insurance disputes, call the national helpline (14447) or lodge a grievance on pmfby.gov.in with your policy number.',
        '4. For banking or KCC service issues, contact the District Central Cooperative Bank (DCCB) nodal officer or NABARD regional office.',
      ],
    },
    profile: {
      title: 'Local Profile',
      subtitle: 'Optional details saved only on this browser to pre-fill grievance forms during evaluation.',
      fullName: 'Full Name',
      state: 'State',
      district: 'District',
      society: 'Cooperative Society / PACS',
      preferredLanguage: 'Preferred Language',
      saveProfile: 'Save Profile',
      savedMessage: 'Profile saved locally.',
      recentGrievances: 'Your Prototype Grievances',
      noGrievances: 'No submissions saved yet.',
      localNote: 'All profile and grievance records stay inside your browser localStorage.',
      close: 'Close',
    },
    footer: {
      tagline: 'Clear cooperative governance, crop insurance, and rural financial guidance in English, Kannada, and Hindi.',
      disclaimerTitle: 'Important Disclaimer',
      disclaimerBody:
        'Krishi Mitra is an educational prototype built for project demonstration. Information generated by the assistant is for general awareness and does not constitute formal legal advice. Prototype grievances are stored locally and are not sent to government authorities.',
      helplineLabel: 'Official PMFBY Helpline',
      helplineValue: '14447 (verify on pmfby.gov.in)',
      copyright: 'Krishi Mitra · Prototype Evaluation Build',
      linksHeading: 'Navigate',
      portalsHeading: 'Official Portals',
    },
  },
  kn: {
    brandName: 'ಕೃಷಿ ಮಿತ್ರ',
    nav: {
      home: 'ಮುಖಪುಟ',
      chat: 'ಸಹಾಯಕ ಚಾಟ್',
      schemes: 'ಯೋಜನೆಗಳು',
      grievance: 'ದೂರು',
      resources: 'ಸಂಪನ್ಮೂಲಗಳು',
      profile: 'ಪ್ರೊಫೈಲ್',
    },
    hero: {
      kicker: 'ಬಹುಭಾಷಾ ಸಹಕಾರ ಮಾರ್ಗದರ್ಶನ · ಕನ್ನಡ · English · हिन्दी',
      heading: 'ನಿಮ್ಮ ಸಹಕಾರ ಸಂಘ. ನಿಮ್ಮ ಹಕ್ಕುಗಳು. ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸಹಾಯಕ.',
      subtitle:
        'ರೈತರು, ಪ್ಯಾಕ್ಸ್ (PACS) ಸದಸ್ಯರು ಮತ್ತು ಗ್ರಾಮೀಣ ನಾಗರಿಕರಿಗಾಗಿ ಸಹಕಾರ ಕಾನೂನುಗಳು, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, PMFBY ಬೆಳೆ ವಿಮೆ, ಕೃಷಿ ಸಾಲ ಮತ್ತು ದೂರು ಪರಿಹಾರ ಪ್ರಕ್ರಿಯೆಗಳ ಕುರಿತು ಸರಳ ಮಾರ್ಗದರ್ಶನ.',
      startChat: 'ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ',
      fileGrievance: 'ದೂರು ಸಲ್ಲಿಸಿ',
      photoCaption: 'ಗ್ರಾಮೀಣ ಸಹಕಾರ ಸಂಘದ ಆವರಣದಲ್ಲಿ ಸದಸ್ಯರು ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಸಾಲ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರುವುದು.',
      trustLine: 'ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಮತ್ತು ಧ್ವನಿ ಉತ್ತರ ಲಭ್ಯವಿದೆ.',
    },
    dashboard: {
      heading: 'ತ್ವರಿತ ಸಹಾಯ',
      subtitle: 'ಕೃಷಿ ಮಿತ್ರದೊಂದಿಗೆ ಮಾರ್ಗದರ್ಶಿತ ಪ್ರಶ್ನೆಗಳನ್ನು ತೆರೆಯಲು ಅಥವಾ ನೇರವಾಗಿ ದೂರು ಸಲ್ಲಿಸಲು ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      openTopic: 'ತೆರೆಯಿರಿ',
    },
    schemes: {
      heading: 'ಪ್ರಮುಖ ಸಹಕಾರ ಮತ್ತು ರೈತ ಯೋಜನೆಗಳು',
      subtitle: 'PACS ಸದಸ್ಯರು ಮತ್ತು ರೈತರಿಗಾಗಿ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಯೋಜನೆಗಳ ಪರಿಚಯ. ನಿಖರವಾದ ದಿನಾಂಕಗಳಿಗೆ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
      viewAll: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು',
      eligibilityLabel: 'ಯಾರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು',
      howToApplyLabel: 'ಅರ್ಜಿ ವಿಧಾನ',
      askAssistant: 'ಈ ಯೋಜನೆ ಬಗ್ಗೆ ಕೇಳಿ',
      officialPortal: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
    },
    grievanceTeaser: {
      heading: 'ದೂರು ಪರಿಹಾರ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ',
      subtitle: 'ಮಾದರಿ ದೂರು ದಾಖಲಿಸಿ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯನ್ನು (Reference ID) ಪಡೆಯಿರಿ ಮತ್ತು ಅಧಿಕೃತ ದೂರು ಹಂತಗಳನ್ನು ತಿಳಿಯಿರಿ.',
      cta: 'ದೂರು ಫಾರ್ಮ್ ತೆರೆಯಿರಿ',
      loggedCount: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ ಮಾದರಿ ದೂರುಗಳು',
      demoNotice: 'ಮಾದರಿ ದೂರುಗಳು ಸ್ಥಳೀಯ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ; ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳಿಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
    },
    resources: {
      heading: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು',
      subtitle: 'ಕಾನೂನುಗಳು, ಬೆಳೆ ವಿಮೆ ಅಂತಿಮ ದಿನಾಂಕಗಳು ಮತ್ತು ಯೋಜನೆ ಫಾರ್ಮ್‌ಗಳನ್ನು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
      visitPortal: 'ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ',
      viewAll: 'ಎಲ್ಲಾ ಸಂಪನ್ಮೂಲಗಳು',
    },
    chat: {
      assistantName: 'ಕೃಷಿ ಮಿತ್ರ',
      assistantRole: 'ಸಹಕಾರ ಮತ್ತು ಕಾನೂನು ಮಾರ್ಗದರ್ಶಕ',
      greeting:
        'ನಮಸ್ಕಾರ! ಕೃಷಿ ಮಿತ್ರಕ್ಕೆ ಸ್ವಾಗತ. ಸಹಕಾರ ಸೇವೆಗಳು, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಬೆಳೆ ವಿಮೆ, ಹಣಕಾಸು ವಿಷಯಗಳು ಮತ್ತು ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
      suggestedHeading: 'ಸೂಚಿಸಲಾದ ಪ್ರಶ್ನೆಗಳು',
      samplesHeading: 'ಮಾದರಿ ಸಂವಾದಗಳು',
      samplesSubtitle: 'ಮುಖ್ಯ ಪ್ರಕ್ರಿಯೆಗಳ ವಿವರಣೆಯನ್ನು ನೋಡಲು ಮಾದರಿ ಸಂವಾದವನ್ನು ತೆರೆಯಿರಿ.',
      loadSample: 'ತೆರೆಯಿರಿ',
      allCategories: 'ಎಲ್ಲಾ',
      catLaws: 'ಕಾನೂನು',
      catPacs: 'PACS',
      catPmfby: 'PMFBY',
      catLoans: 'ಸಾಲ',
      catSchemes: 'ಯೋಜನೆಗಳು',
      catGrievance: 'ದೂರು',
      inputPlaceholder: 'PACS, ಬೆಳೆ ವಿಮೆ, ಸದಸ್ಯರ ಹಕ್ಕುಗಳು ಅಥವಾ ಸಾಲದ ಬಗ್ಗೆ ಕೇಳಿ...',
      send: 'ಕಳುಹಿಸಿ',
      clearChat: 'ಚಾಟ್ ಅಳಿಸಿ',
      clearConfirm: 'ಹೊಸ ಸಂವಾದ ಪ್ರಾರಂಭಿಸಬೇಕೆ? ಪ್ರಸ್ತುತ ಸಂದೇಶಗಳು ತೆರವಾಗುತ್ತವೆ.',
      voiceStart: 'ಧ್ವನಿ ಮೂಲಕ ಕೇಳಿ',
      voiceStop: 'ಆಲಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      voiceListening: 'ಆಲಿಸುತ್ತಿದೆ... ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.',
      voiceUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ Chrome / Edge ಬಳಸಿ.',
      voiceError: 'ಧ್ವನಿ ಗ್ರಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      listenResponse: 'ಕೇಳಿ',
      stopReading: 'ನಿಲ್ಲಿಸಿ',
      copyResponse: 'ನಕಲಿಸಿ',
      copied: 'ನಕಲಿಸಲಾಗಿದೆ',
      sourcesLabel: 'ಅಧಿಕೃತ ಕೊಂಡಿಗಳು',
      retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      showPrompts: 'ಪ್ರಶ್ನೆಗಳು',
      hidePrompts: 'ಮರೆಮಾಡಿ',
      sampleTag: 'ಮಾದರಿ ಸಂವಾದ',
      disclaimer: 'ಇದು ಸಾಮಾನ್ಯ ಜಾಗೃತಿಗಾಗಿ AI ಮಾರ್ಗದರ್ಶನ. ನಿಖರ ನಿಯಮಗಳು ಮತ್ತು ದಿನಾಂಕಗಳಿಗೆ PACS ಕಾರ್ಯದರ್ಶಿ ಅಥವಾ ಸಹಕಾರ ನಿಬಂಧಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      loadingText: 'ಉತ್ತರ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
      emptySuggestions: 'ಈ ವಿಭಾಗದಲ್ಲಿ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ.',
      voiceLanguageHint: 'ಧ್ವನಿ ಭಾಷೆ',
      errorNetwork: 'ಸದ್ಯಕ್ಕೆ ಸಹಾಯಕರನ್ನು ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    },
    grievance: {
      heading: 'ಸಹಕಾರ ದೂರು ಪರಿಹಾರ',
      subtitle: 'ಸಹಕಾರ ಸಂಘ, ಸಾಲ, ಸದಸ್ಯತ್ವ ಅಥವಾ ಬೆಳೆ ವಿಮೆ ಸಮಸ್ಯೆಯನ್ನು ದಾಖಲಿಸಿ ಮಾದರಿ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯನ್ನು ಪಡೆಯಿರಿ.',
      demoBannerTitle: 'ಮಾದರಿ ಪ್ರದರ್ಶನ ಸೂಚನೆ',
      demoBannerBody:
        'ಇಲ್ಲಿ ಸಲ್ಲಿಸಿದ ದೂರುಗಳು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ. ಇವು ಯಾವುದೇ ಸರ್ಕಾರಿ ಕಚೇರಿ, PACS, ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಹಕಾರ ನಿಬಂಧಕರಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಳುಹಿಸಲ್ಪಡುವುದಿಲ್ಲ.',
      formTitle: 'ಮಾದರಿ ದೂರು ಸಲ್ಲಿಸಿ',
      fullName: 'ಪೂರ್ಣ ಹೆಸರು',
      fullNamePlaceholder: 'ಉದಾ: ರಮೇಶ್ ಗೌಡ',
      mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (10 ಅಂಕಿಗಳು)',
      mobilePlaceholder: 'ಉದಾ: 9845012345',
      state: 'ರಾಜ್ಯ',
      district: 'ಜಿಲ್ಲೆ',
      selectState: 'ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ',
      selectDistrict: 'ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ',
      societyName: 'ಸಹಕಾರ ಸಂಘ / PACS ಹೆಸರು',
      societyPlaceholder: 'ಉದಾ: ದೊಡ್ಡಬಳ್ಳಾಪುರ PACS ಲಿ.',
      category: 'ದೂರು ವಿಭಾಗ',
      description: 'ಸಮಸ್ಯೆಯ ವಿವರವಾದ ಮಾಹಿತಿ',
      descriptionPlaceholder: 'ಘಟನೆಯ ವಿವರ, ದಿನಾಂಕಗಳು ಮತ್ತು ನಿಮಗೆ ಬೇಕಾದ ಪರಿಹಾರವನ್ನು ಬರೆಯಿರಿ (ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ PIN ಬರೆಯಬೇಡಿ).',
      attachment: 'ಸಹಾಯಕ ದಾಖಲೆ (ಐಚ್ಛಿಕ)',
      attachmentHint: 'ರಸೀದಿ, ಪಾಸ್‌ಬುಕ್ ಪ್ರತಿ ಅಥವಾ ನೋಟಿಸ್ (PDF, JPG, PNG 5 MB ವರೆಗೆ).',
      removeFile: 'ತೆಗೆದುಹಾಕಿ',
      submit: 'ದೂರು ಸಲ್ಲಿಸಿ',
      validationName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      validationMobile: 'ದಯವಿಟ್ಟು ಮಾನ್ಯ 10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      validationState: 'ದಯವಿಟ್ಟು ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ.',
      validationDistrict: 'ದಯವಿಟ್ಟು ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ.',
      validationSociety: 'ದಯವಿಟ್ಟು ಸಹಕಾರ ಸಂಘ ಅಥವಾ PACS ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      validationDescription: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 20 ಅಕ್ಷರಗಳಲ್ಲಿ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ.',
      successTitle: 'ಮಾದರಿ ದೂರು ದಾಖಲಾಗಿದೆ',
      successBody:
        'ನಿಮ್ಮ ಮಾದರಿ ದೂರನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಅಧಿಕೃತ ದೂರು ಸಲ್ಲಿಸಲು ಕೆಳಗಿನ ಅಧಿಕೃತ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.',
      referenceLabel: 'ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ',
      submittedOnLabel: 'ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ',
      submitAnother: 'ಮತ್ತೊಂದು ದೂರು ಸಲ್ಲಿಸಿ',
      copyRef: 'ಸಂಖ್ಯೆ ನಕಲಿಸಿ',
      historyTitle: 'ಉಳಿಸಿದ ಮಾದರಿ ದೂರುಗಳು',
      historyEmpty: 'ಇನ್ನೂ ಯಾವುದೇ ಮಾದರಿ ದೂರುಗಳನ್ನು ಸಲ್ಲಿಸಿಲ್ಲ.',
      deleteRecord: 'ಅಳಿಸಿ',
      categories: {
        loan: 'ಸಾಲ ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗಳು',
        membership: 'ಸದಸ್ಯತ್ವ ವಿವಾದಗಳು',
        management: 'ಸಹಕಾರ ಸಂಘದ ಆಡಳಿತ ಸಮಸ್ಯೆಗಳು',
        insurance: 'ಬೆಳೆ ವಿಮೆ ಹಕ್ಕುಗಳು',
        schemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆ ಸೌಲಭ್ಯಗಳು',
        irregularities: 'ಹಣಕಾಸು ಅವ್ಯವಹಾರಗಳು',
        other: 'ಇತರ ದೂರುಗಳು',
      },
      escalationTitle: 'ಅಧಿಕೃತ ದೂರು ಹಂತಗಳು',
      escalationSteps: [
        '1. ನಿಮ್ಮ PACS ಕಾರ್ಯದರ್ಶಿ ಅಥವಾ ಆಡಳಿತ ಮಂಡಳಿಗೆ ಲಿಖಿತ ಅರ್ಜಿ ನೀಡಿ, ಸ್ವೀಕೃತಿ ಪ್ರತಿ ಪಡೆಯಿರಿ.',
        '2. ಪರಿಹಾರ ದೊರೆಯದಿದ್ದರೆ ಜಿಲ್ಲೆಯ ಸಹಾಯಕ / ಉಪ ನಿಬಂಧಕರು (RCS) ಅವರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        '3. PMFBY ಬೆಳೆ ವಿಮೆ ದೂರುಗಳಿಗೆ ಸಹಾಯವಾಣಿ 14447 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ pmfby.gov.in ನಲ್ಲಿ ದಾಖಲಿಸಿ.',
        '4. ಬ್ಯಾಂಕ್ ಅಥವಾ KCC ಸಮಸ್ಯೆಗಳಿಗೆ DCCB ನೋಡಲ್ ಅಧಿಕಾರಿ ಅಥವಾ NABARD ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      ],
    },
    profile: {
      title: 'ಸ್ಥಳೀಯ ಪ್ರೊಫೈಲ್',
      subtitle: 'ದೂರು ಫಾರ್ಮ್ ಸ್ವಯಂ-ಭರ್ತಿಗಾಗಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುವ ಮಾಹಿತಿ.',
      fullName: 'ಪೂರ್ಣ ಹೆಸರು',
      state: 'ರಾಜ್ಯ',
      district: 'ಜಿಲ್ಲೆ',
      society: 'ಸಹಕಾರ ಸಂಘ / PACS',
      preferredLanguage: 'ಆದ್ಯತೆಯ ಭಾಷೆ',
      saveProfile: 'ಉಳಿಸಿ',
      savedMessage: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ.',
      recentGrievances: 'ನಿಮ್ಮ ಮಾದರಿ ದೂರುಗಳು',
      noGrievances: 'ಇನ್ನೂ ಯಾವುದೇ ದೂರುಗಳಿಲ್ಲ.',
      localNote: 'ಎಲ್ಲಾ ವಿವರಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ localStorage ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ.',
      close: 'ಮುಚ್ಚಿ',
    },
    footer: {
      tagline: 'ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ಸರಳ ಸಹಕಾರ, ಬೆಳೆ ವಿಮೆ ಮತ್ತು ಹಣಕಾಸು ಮಾರ್ಗದರ್ಶನ.',
      disclaimerTitle: 'ಮುಖ್ಯ ಸೂಚನೆ',
      disclaimerBody:
        'ಕೃಷಿ ಮಿತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾದರಿ ಪ್ರದರ್ಶನ ಅಪ್ಲಿಕೇಶನ್ ಆಗಿದೆ. ಇಲ್ಲಿ ನೀಡುವ ಉತ್ತರಗಳು ಸಾಮಾನ್ಯ ಜಾಗೃತಿಗಾಗಿ ಮಾತ್ರ, ಅಧಿಕೃತ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ. ಮಾದರಿ ದೂರುಗಳು ಸ್ಥಳೀಯವಾಗಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ.',
      helplineLabel: 'ಅಧಿಕೃತ PMFBY ಸಹಾಯವಾಣಿ',
      helplineValue: '14447 (pmfby.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ)',
      copyright: 'ಕೃಷಿ ಮಿತ್ರ · ಮಾದರಿ ಮೌಲ್ಯಮಾಪನ ಆವೃತ್ತಿ',
      linksHeading: 'ಸಂಚರಣೆ',
      portalsHeading: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು',
    },
  },
  hi: {
    brandName: 'कृषि मित्र',
    nav: {
      home: 'होम',
      chat: 'सहायक चैट',
      schemes: 'योजनाएं',
      grievance: 'शिकायत',
      resources: 'संसाधन',
      profile: 'प्रोफाइल',
    },
    hero: {
      kicker: 'बहुभाषी सहकारी मार्गदर्शन · हिन्दी · ಕನ್ನಡ · English',
      heading: 'आपकी सहकारी समिति। आपके अधिकार। आपका डिजिटल सहायक।',
      subtitle:
        'किसानों, पैक्स (PACS) सदस्यों और ग्रामीण नागरिकों के लिए सहकारी कानून, सरकारी योजनाओं, PMFBY फसल बीमा, कृषि ऋण और शिकायत निवारण पर सरल भाषा में जानकारी।',
      startChat: 'चैट शुरू करें',
      fileGrievance: 'शिकायत दर्ज करें',
      photoCaption: 'गांव की सहकारी समिति के बरामदे में पासबुक और ऋण रिकॉर्ड की जांच करते किसान सदस्य।',
      trustLine: 'हिन्दी, कन्नड़ और अंग्रेज़ी में बोलकर प्रश्न पूछने और उत्तर सुनने की सुविधा।',
    },
    dashboard: {
      heading: 'त्वरित सहायता',
      subtitle: 'कृषि मित्र से मार्गदर्शित प्रश्न शुरू करने या सीधे शिकायत दर्ज करने के लिए विषय चुनें।',
      openTopic: 'खोलें',
    },
    schemes: {
      heading: 'प्रमुख सहकारी और किसान योजनाएं',
      subtitle: 'PACS सदस्यों और किसानों के लिए केंद्रीय योजनाओं का सरल विवरण। अंतिम तिथियों की पुष्टि आधिकारिक पोर्टल पर करें।',
      viewAll: 'सभी योजनाएं देखें',
      eligibilityLabel: 'कौन आवेदन कर सकता है',
      howToApplyLabel: 'आवेदन प्रक्रिया',
      askAssistant: 'योजना के बारे में पूछें',
      officialPortal: 'आधिकारिक पोर्टल',
    },
    grievanceTeaser: {
      heading: 'शिकायत निवारण और मार्गदर्शन',
      subtitle: 'डेमो शिकायत दर्ज कर संदर्भ संख्या (Reference ID) प्राप्त करें और आधिकारिक शिकायत प्रक्रिया समझें।',
      cta: 'शिकायत फॉर्म खोलें',
      loggedCount: 'इस डिवाइस पर सहेजे गए डेमो मामले',
      demoNotice: 'डेमो शिकायतें केवल आपके ब्राउज़र में सहेजी जाती हैं; सरकारी विभागों को नहीं भेजी जातीं।',
    },
    resources: {
      heading: 'आधिकारिक सरकारी पोर्टल',
      subtitle: 'अधिनियम, बीमा समय-सीमा और आवेदन पत्र सीधे भारत सरकार की आधिकारिक वेबसाइटों पर देखें।',
      visitPortal: 'पोर्टल खोलें',
      viewAll: 'सभी संसाधन',
    },
    chat: {
      assistantName: 'कृषि मित्र',
      assistantRole: 'सहकारी एवं विधिक मार्गदर्शक',
      greeting:
        'नमस्ते! कृषि मित्र में आपका स्वागत है। मैं सहकारी सेवाओं, सरकारी योजनाओं, फसल बीमा, वित्तीय जानकारी और आपके अधिकारों को समझने में आपकी सहायता कर सकता हूँ। आज मैं आपकी क्या सहायता करूँ?',
      suggestedHeading: 'सुझाए गए प्रश्न',
      samplesHeading: 'नमूना बातचीत',
      samplesSubtitle: 'प्रमुख प्रक्रियाओं का उदाहरण देखने के लिए नमूना बातचीत खोलें।',
      loadSample: 'खोलें',
      allCategories: 'सभी',
      catLaws: 'कानून',
      catPacs: 'PACS',
      catPmfby: 'PMFBY',
      catLoans: 'ऋण',
      catSchemes: 'योजनाएं',
      catGrievance: 'शिकायत',
      inputPlaceholder: 'PACS, फसल बीमा, सदस्य अधिकार या ऋण के बारे में पूछें...',
      send: 'भेजें',
      clearChat: 'चैट साफ करें',
      clearConfirm: 'नई बातचीत शुरू करें? वर्तमान संदेश हटा दिए जाएंगे।',
      voiceStart: 'बोलकर पूछें',
      voiceStop: 'सुनना बंद करें',
      voiceListening: 'सुन रहे हैं... कृपया स्पष्ट बोलें।',
      voiceUnsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया टाइप करें या Chrome / Edge उपयोग करें।',
      voiceError: 'आवाज़ रिकॉर्ड नहीं हो सकी। माइक्रोफ़ोन अनुमति जांचें।',
      listenResponse: 'सुनें',
      stopReading: 'बंद करें',
      copyResponse: 'कॉपी करें',
      copied: 'कॉपी हो गया',
      sourcesLabel: 'संदर्भ लिंक',
      retry: 'पुनः प्रयास करें',
      showPrompts: 'प्रश्न',
      hidePrompts: 'छुपाएं',
      sampleTag: 'नमूना बातचीत',
      disclaimer: 'यह जानकारी सामान्य जागरूकता के लिए है। सटीक नियमों व तिथियों की पुष्टि PACS सचिव, सहकारी रजिस्ट्रार या आधिकारिक पोर्टल से करें।',
      loadingText: 'सत्यापित उत्तर तैयार किया जा रहा है...',
      emptySuggestions: 'इस श्रेणी में कोई प्रश्न नहीं है।',
      voiceLanguageHint: 'वॉइस भाषा',
      errorNetwork: 'अभी सहायक से संपर्क नहीं हो पाया। कृपया कुछ देर बाद पुनः प्रयास करें।',
    },
    grievance: {
      heading: 'सहकारी शिकायत निवारण',
      subtitle: 'समिति, ऋण, सदस्यता या फसल बीमा संबंधी शिकायत दर्ज कर डेमो संदर्भ संख्या प्राप्त करें।',
      demoBannerTitle: 'प्रोटोटाइप डेमो सूचना',
      demoBannerBody:
        'यहाँ दर्ज शिकायतें केवल प्रदर्शन और मूल्यांकन के लिए आपके ब्राउज़र में स्थानीय रूप से सहेजी जाती हैं। इन्हें किसी सरकारी विभाग, PACS, बैंक या रजिस्ट्रार को स्वतः नहीं भेजा जाता।',
      formTitle: 'डेमो शिकायत दर्ज करें',
      fullName: 'पूरा नाम',
      fullNamePlaceholder: 'उदा: रमेश गौड़ा',
      mobile: 'मोबाइल नंबर (10 अंक)',
      mobilePlaceholder: 'उदा: 9845012345',
      state: 'राज्य',
      district: 'ज़िला',
      selectState: 'राज्य चुनें',
      selectDistrict: 'ज़िला चुनें',
      societyName: 'सहकारी समिति / PACS का नाम',
      societyPlaceholder: 'उदा: डोड्डाबल्लापुर PACS लि.',
      category: 'शिकायत की श्रेणी',
      description: 'समस्या का विस्तृत विवरण',
      descriptionPlaceholder: 'घटना, संबंधित तारीख और अपेक्षित समाधान लिखें (कृपया PIN या पासवर्ड न लिखें)।',
      attachment: 'सहायक दस्तावेज़ (वैकल्पिक)',
      attachmentHint: 'रसीद, पासबुक प्रति या नोटिस (PDF, JPG, PNG 5 MB तक)।',
      removeFile: 'फ़ाइल हटाएं',
      submit: 'शिकायत जमा करें',
      validationName: 'कृपया अपना पूरा नाम लिखें।',
      validationMobile: 'कृपया मान्य 10 अंकों का मोबाइल नंबर लिखें।',
      validationState: 'कृपया राज्य चुनें।',
      validationDistrict: 'कृपया ज़िला चुनें।',
      validationSociety: 'कृपया सहकारी समिति या PACS का नाम लिखें।',
      validationDescription: 'कृपया कम से कम 20 अक्षरों में समस्या लिखें।',
      successTitle: 'डेमो शिकायत दर्ज हो गई',
      successBody:
        'आपकी डेमो शिकायत इस ब्राउज़र में सहेज ली गई है। आधिकारिक शिकायत के लिए नीचे दिए गए चरणों का पालन करें।',
      referenceLabel: 'संदर्भ संख्या',
      submittedOnLabel: 'दर्ज तिथि',
      submitAnother: 'नई शिकायत दर्ज करें',
      copyRef: 'ID कॉपी करें',
      historyTitle: 'सहेजी गई डेमो शिकायतें',
      historyEmpty: 'इस डिवाइस पर अभी कोई डेमो शिकायत दर्ज नहीं हुई है।',
      deleteRecord: 'हटाएं',
      categories: {
        loan: 'ऋण संबंधी समस्याएं',
        membership: 'सदस्यता विवाद',
        management: 'समिति प्रबंधन संबंधी समस्याएं',
        insurance: 'फसल बीमा दावे',
        schemes: 'सरकारी योजना लाभ',
        irregularities: 'वित्तीय अनियमितताएं',
        other: 'अन्य शिकायतें',
      },
      escalationTitle: 'आधिकारिक शिकायत प्रक्रिया',
      escalationSteps: [
        '1. अपनी PACS सचिव या प्रबंध समिति को लिखित आवेदन दें और दिनांकित पावती रखें।',
        '2. समाधान न होने पर ज़िले के सहायक या उप रजिस्ट्रार (RCS) से संपर्क करें।',
        '3. PMFBY बीमा विवादों के लिए हेल्पलाइन 14447 पर कॉल करें या pmfby.gov.in पर शिकायत दर्ज करें।',
        '4. बैंकिंग या KCC समस्या के लिए DCCB नोडल अधिकारी या NABARD क्षेत्रीय कार्यालय से संपर्क करें।',
      ],
    },
    profile: {
      title: 'स्थानीय प्रोफाइल',
      subtitle: 'मूल्यांकन के दौरान फॉर्म भरने में सुविधा हेतु इस ब्राउज़र में सहेजा गया विवरण।',
      fullName: 'पूरा नाम',
      state: 'राज्य',
      district: 'ज़िला',
      society: 'सहकारी समिति / PACS',
      preferredLanguage: 'पसंदीदा भाषा',
      saveProfile: 'सहेजें',
      savedMessage: 'प्रोफाइल सहेजा गया।',
      recentGrievances: 'आपकी डेमो शिकायतें',
      noGrievances: 'अभी कोई शिकायत सहेजी नहीं गई।',
      localNote: 'सभी विवरण केवल आपके ब्राउज़र के localStorage में रहते हैं।',
      close: 'बंद करें',
    },
    footer: {
      tagline: 'हिन्दी, कन्नड़ और अंग्रेज़ी में सरल सहकारी कानून, फसल बीमा और ग्रामीण वित्तीय मार्गदर्शन।',
      disclaimerTitle: 'महत्वपूर्ण अस्वीकरण',
      disclaimerBody:
        'कृषि मित्र एक शैक्षिक प्रोटोटाइप है। इसके उत्तर सामान्य जानकारी के लिए हैं, औपचारिक कानूनी सलाह नहीं। डेमो शिकायतें केवल स्थानीय रूप से सहेजी जाती हैं।',
      helplineLabel: 'आधिकारिक PMFBY हेल्पलाइन',
      helplineValue: '14447 (pmfby.gov.in पर पुष्टि करें)',
      copyright: 'कृषि मित्र · प्रोटोटाइप मूल्यांकन संस्करण',
      linksHeading: 'नेविगेट करें',
      portalsHeading: 'आधिकारिक पोर्टल',
    },
  },
};

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en;
}
