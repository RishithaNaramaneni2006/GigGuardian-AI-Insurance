import React, { useState, createContext, useContext } from 'react';

// Translations
const translations = {
  en: {
    welcome: 'Welcome',
    login: 'Login',
    signup: 'Sign Up',
    dashboard: 'Dashboard',
    workerOnboarding: 'Worker Onboarding',
    riskAssessment: 'Risk Assessment',
    policyManagement: 'Policy Management',
    claimTriggers: 'Claim Triggers',
    fraudDetection: 'Fraud Detection',
    analytics: 'Analytics',
    fullName: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    next: 'Next',
    back: 'Back',
    complete: 'Complete',
    logout: 'Logout'
  },
  hi: {
    welcome: 'स्वागत है',
    login: 'लॉगिन',
    signup: 'साइन अप',
    dashboard: 'डैशबोर्ड',
    workerOnboarding: 'कार्यकर्ता ऑनबोर्डिंग',
    riskAssessment: 'जोखिम मूल्यांकन',
    policyManagement: 'पॉलिसी प्रबंधन',
    claimTriggers: 'दावा ट्रिगर',
    fraudDetection: 'धोखाधड़ी का पता लगाना',
    analytics: 'एनालिटिक्स',
    fullName: 'पूरा नाम',
    email: 'ईमेल पता',
    phone: 'फ़ोन नंबर',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड पुष्टि करें',
    next: 'अगला',
    back: 'पीछे',
    complete: 'पूर्ण',
    logout: 'लॉगआउट'
  },
  mr: {
    welcome: 'स्वागत आहे',
    login: 'लॉगिन',
    signup: 'साइन अप',
    dashboard: 'डॅशबोर्ड',
    workerOnboarding: 'कामगार ऑनबोर्डिंग',
    riskAssessment: 'जोखीम मूल्यांकन',
    policyManagement: 'पॉलिसी व्यवस्थापन',
    claimTriggers: 'दावा ट्रिगर',
    fraudDetection: 'फसवणूक शोध',
    analytics: 'विश्लेषण',
    fullName: 'पूर्ण नाव',
    email: 'ईमेल पत्ता',
    phone: 'फोन नंबर',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड पुष्टी करा',
    next: 'पुढे',
    back: 'मागे',
    complete: 'पूर्ण',
    logout: 'लॉगआउट'
  },
  te: {
    welcome: 'స్వాగతం',
    login: 'లాగిన్',
    signup: 'సైన్ అప్',
    dashboard: 'డాష్‌బోర్డ్',
    workerOnboarding: 'కార్మికుల ఆన్‌బోర్డింగ్',
    riskAssessment: 'రిస్క్ అసెస్మెంట్',
    policyManagement: 'పాలసీ మేనేజ్‌మెంట్',
    claimTriggers: 'క్లెయిమ్ ట్రిగ్గర్స్',
    fraudDetection: 'మోసం గుర్తింపు',
    analytics: 'అనలిటిక్స్',
    fullName: 'పూర్తి పేరు',
    email: 'ఈమెయిల్ చిరునామా',
    phone: 'ఫోన్ నంబర్',
    password: 'పాస్వర్డ్',
    confirmPassword: 'పాస్వర్డ్ నిర్ధారించండి',
    next: 'తదుపరి',
    back: 'వెనుకకు',
    complete: 'పూర్తి',
    logout: 'లాగ్అవుట్'
  }
};

// Create Language Context
export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within LanguageProvider');
  }
  return context;
};

const LanguageSwitcher = () => {
  const { language, setLanguage } = useTranslation();

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' }
  ];

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{
          padding: '8px 12px',
          borderRadius: '20px',
          border: '2px solid #e0e0e0',
          background: 'white',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        {languages.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.flag} {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSwitcher;