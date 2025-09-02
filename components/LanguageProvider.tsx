'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    home: 'Home',
    services: 'Services',
    ecatalog: 'E-Catalog',
    contact: 'Contact Us',
    about: 'About Us',
    team: 'Our Team',
    
    // Hero Section
    heroTitle: 'Leading Industrial Solutions',
    heroSubtitle: 'Providing comprehensive industrial services and solutions across Saudi Arabia',
    heroButton: 'Explore Services',
    
    // Services
    servicesTitle: 'Our Services',
    servicesSubtitle: 'Comprehensive solutions for your industrial needs',
    enquireNow: 'Enquire Now',
    
    // Service Cards
    service1Title: 'Industrial Equipment',
    service1Desc: 'High-quality industrial machinery and equipment for various sectors',
    service2Title: 'Maintenance Services',
    service2Desc: 'Professional maintenance and repair services for industrial equipment',
    service3Title: 'Consulting',
    service3Desc: 'Expert consulting services for industrial process optimization',
    service4Title: 'Supply Chain',
    service4Desc: 'Comprehensive supply chain management and logistics solutions',
    service5Title: 'Technical Support',
    service5Desc: '24/7 technical support and troubleshooting services',
    service6Title: 'Installation',
    service6Desc: 'Professional installation services for industrial systems',
    service7Title: 'Training',
    service7Desc: 'Comprehensive training programs for industrial operations',
    service8Title: 'Quality Control',
    service8Desc: 'Quality assurance and control services for industrial processes',
    
    // Footer
    footerAbout: 'About MMCO',
    footerDesc: 'MMCO is a leading provider of industrial solutions in Saudi Arabia, committed to excellence and innovation.',
    quickLinks: 'Quick Links',
    contactInfo: 'Contact Information',
    followUs: 'Follow Us',
    address: 'Riyadh, Saudi Arabia',
    phone: '+966 11 123 4567',
    email: 'info@mmco.sa',
    
    // WhatsApp
    whatsappChat: 'Chat with us',
    whatsappCall: 'Call us',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    services: 'الخدمات',
    ecatalog: 'الكتالوج الإلكتروني',
    contact: 'اتصل بنا',
    about: 'من نحن',
    team: 'فريقنا',
    
    // Hero Section
    heroTitle: 'الحلول الصناعية الرائدة',
    heroSubtitle: 'نقدم خدمات وحلول صناعية شاملة في جميع أنحاء المملكة العربية السعودية',
    heroButton: 'استكشف الخدمات',
    
    // Services
    servicesTitle: 'خدماتنا',
    servicesSubtitle: 'حلول شاملة لاحتياجاتك الصناعية',
    enquireNow: 'استفسر الآن',
    
    // Service Cards
    service1Title: 'المعدات الصناعية',
    service1Desc: 'آلات ومعدات صناعية عالية الجودة لمختلف القطاعات',
    service2Title: 'خدمات الصيانة',
    service2Desc: 'خدمات صيانة وإصلاح احترافية للمعدات الصناعية',
    service3Title: 'الاستشارات',
    service3Desc: 'خدمات استشارية متخصصة لتحسين العمليات الصناعية',
    service4Title: 'سلسلة التوريد',
    service4Desc: 'حلول شاملة لإدارة سلسلة التوريد واللوجستيات',
    service5Title: 'الدعم الفني',
    service5Desc: 'خدمات دعم فني على مدار الساعة وحل المشاكل',
    service6Title: 'التركيب',
    service6Desc: 'خدمات تركيب احترافية للأنظمة الصناعية',
    service7Title: 'التدريب',
    service7Desc: 'برامج تدريبية شاملة للعمليات الصناعية',
    service8Title: 'مراقبة الجودة',
    service8Desc: 'خدمات ضمان ومراقبة الجودة للعمليات الصناعية',
    
    // Footer
    footerAbout: 'حول MMCO',
    footerDesc: 'شركة MMCO هي مزود رائد للحلول الصناعية في المملكة العربية السعودية، ملتزمة بالتميز والابتكار.',
    quickLinks: 'روابط سريعة',
    contactInfo: 'معلومات الاتصال',
    followUs: 'تابعنا',
    address: 'الرياض، المملكة العربية السعودية',
    phone: '+966 11 123 4567',
    email: 'info@mmco.sa',
    
    // WhatsApp
    whatsappChat: 'تحدث معنا',
    whatsappCall: 'اتصل بنا',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}