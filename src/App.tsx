import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutService } from './components/AboutService';
import { DiscoverMexico } from './components/DiscoverMexico';
import { MiniTravelGuide } from './components/MiniTravelGuide';
import { PersonalizedPlanning } from './components/PersonalizedPlanning';
import { Services } from './components/Services';
import { Partnerships } from './components/Partnerships';
import { PrivateAssistance } from './components/PrivateAssistance';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { Founder } from './components/Founder';
import { ArabicSection } from './components/ArabicSection';
import { ContactCta } from './components/ContactCta';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const SEO_META_BY_LANG = {
  en: {
    title: 'Arab Mexico Guide – Arabic Travel & Concierge in Mexico',
    description:
      'Arabic travel assistance in Mexico: hotel & restaurant reservations, halal dining, business dinners, and local concierge support.',
  },
  ar: {
    title: 'دليل المكسيك للعرب – مساعدة سفر وحجوزات وكونسيرج',
    description:
      'مساعدة سفر مستقلة للعرب في المكسيك: حجز الفنادق والمطاعم الحلال، عشاءات واجتماعات الأعمال، وإرشاد محلي شخصي.',
  },
  es: {
    title: 'Arab Mexico Guide – Asistencia de Viaje y Concierge',
    description:
      'Asistencia de viaje para visitantes árabes en México: reservas de hotel y restaurantes halal, cenas de negocios y apoyo local.',
  },
};

const AppContent: React.FC = () => {
  const { language, dir, isRtl } = useLanguage();
  const [selectedContactTopic, setSelectedContactTopic] = useState<string>('hotel');

  useEffect(() => {
    try {
      const seo = SEO_META_BY_LANG[language] || SEO_META_BY_LANG.en;
      document.title = seo.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', seo.description);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', seo.title);

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', seo.description);

      const currentUrl = window.location.origin + window.location.pathname;
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', currentUrl);

      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', currentUrl);
    } catch {
      // Ignore DOM restrictions
    }
  }, [language]);

  return (
    <div
      dir={dir}
      className={`min-h-screen bg-stone-50 text-stone-900 flex flex-col selection:bg-amber-800 selection:text-white overflow-x-hidden ${
        isRtl ? 'font-arabic' : 'font-sans'
      }`}
    >
      {/* Sticky Header with Navigation and Language Toggle */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <AboutService />
        <DiscoverMexico />
        <MiniTravelGuide />
        <PersonalizedPlanning />
        <Services onSelectContactTopic={setSelectedContactTopic} />
        <Partnerships onSelectContactTopic={setSelectedContactTopic} />
        <PrivateAssistance />
        <WhyChooseUs />
        <HowItWorks />
        <Founder />
        <ArabicSection />
        <ContactCta
          selectedTopic={selectedContactTopic}
          onTopicChange={setSelectedContactTopic}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Floating WhatsApp Quick-Contact */}
      <FloatingWhatsApp />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

