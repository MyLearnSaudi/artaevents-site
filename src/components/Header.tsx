import { useState, useEffect } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { getWhatsAppUrl, type Language, type SiteCopy } from '../data/content';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  copy: SiteCopy;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Header({ copy, lang, onLanguageChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#about', label: copy.nav.about },
    { href: '#services', label: copy.nav.services },
    { href: '#gallery', label: copy.nav.gallery },
    { href: '#contact', label: copy.nav.contact },
  ];

  const whatsappUrl = getWhatsAppUrl(lang);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DEC9]'
          : 'bg-[#FAF8F4]/90 backdrop-blur-sm border-b border-[#E5DEC9]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Logo */}
        <a
          href="#top"
          aria-label={copy.brandName}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] rounded-sm py-1"
        >
          <BrandLogo alt={copy.brandName} size="sm" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A443B]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#1B1917] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#8C6E34] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy.nav.callNow} (WhatsApp)`}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF8F4] bg-[#1B1917] hover:bg-[#332E28] border border-[#1B1917] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#C8AD72]" aria-hidden="true" />
            <span>{copy.nav.callNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1B1917] hover:bg-[#EFE9DC] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5DEC9] bg-[#FAF8F4] px-4 py-4 space-y-3">
          <nav aria-label="Mobile Primary" className="flex flex-col divide-y divide-[#E5DEC9]/60">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#1B1917] hover:text-[#8C6E34] transition-colors min-h-[44px] flex items-center"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-[#E5DEC9] flex items-center justify-between">
            <span className="text-xs text-[#575148]">
              {lang === 'en' ? 'Language' : 'اللغة'}
            </span>
            <div className="inline-flex items-center p-0.5 bg-[#EFE9DC] rounded-sm border border-[#E5DEC9]">
              <button
                type="button"
                onClick={() => {
                  onLanguageChange('en');
                  setMobileOpen(false);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#1B1917] text-[#FAF8F4]'
                    : 'text-[#4A443B] hover:text-[#1B1917]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  onLanguageChange('ar');
                  setMobileOpen(false);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                  lang === 'ar'
                    ? 'bg-[#1B1917] text-[#FAF8F4]'
                    : 'text-[#4A443B] hover:text-[#1B1917]'
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
