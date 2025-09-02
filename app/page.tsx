'use client';

import { useLanguage } from '@/components/LanguageProvider';
import Navbar from '@/components/Navbar';
import HeroSlider from '@/components/HeroSlider';
import ServicesSection from '@/components/ServicesSection';
import Footer from '@/components/Footer';
import WhatsAppWidget from '@/components/WhatsAppWidget';

export default function Home() {
  const { language } = useLanguage();

  return (
    <div className={`min-h-screen ${language === 'ar' ? 'rtl' : 'ltr'}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar />
      <main>
        <HeroSlider />
        <ServicesSection />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}