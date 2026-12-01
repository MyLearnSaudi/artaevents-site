import { useState, useEffect } from 'react';
import { CONTENT, type Language } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Mission } from './components/Mission';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const LANG_STORAGE_KEY = 'artaevents_lang';
const COOKIE_STORAGE_KEY = 'artaevents_cookie_dismissed';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [cookieBannerVisible, setCookieBannerVisible] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(COOKIE_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage access errors
    }
  }, [lang]);

  const handleDismissCookie = () => {
    setCookieBannerVisible(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, 'true');
    } catch {
      // ignore storage access errors
    }
  };

  const handleInquireService = (serviceId: string) => {
    setPreselectedService(serviceId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copy = CONTENT[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1B1917]">
      <Header copy={copy} lang={lang} onLanguageChange={setLang} />

      <main className="flex-1">
        <Hero copy={copy} lang={lang} onLanguageChange={setLang} />
        <Mission copy={copy} />
        <Services
          copy={copy}
          lang={lang}
          onInquireService={handleInquireService}
        />
        <Gallery copy={copy} lang={lang} />
        <Contact copy={copy} preselectedService={preselectedService} />
      </main>

      <Footer
        copy={copy}
        lang={lang}
        onLanguageChange={setLang}
        cookieBannerVisible={cookieBannerVisible}
        onDismissCookie={handleDismissCookie}
      />

      <FloatingWhatsApp
        lang={lang}
        label={copy.footer.whatsappLabel}
        cookieBannerVisible={cookieBannerVisible}
      />
    </div>
  );
}
