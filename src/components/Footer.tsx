import { Instagram, MessageCircle, Share2, X } from 'lucide-react';
import { getWhatsAppUrl, type Language, type SiteCopy } from '../data/content';
import { BrandLogo } from './BrandLogo';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

interface FooterProps {
  copy: SiteCopy;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  cookieBannerVisible: boolean;
  onDismissCookie: () => void;
}

export function Footer({
  copy,
  lang,
  onLanguageChange,
  cookieBannerVisible,
  onDismissCookie,
}: FooterProps) {
  const navLinks = [
    { href: '#about', label: copy.nav.about },
    { href: '#services', label: copy.nav.services },
    { href: '#gallery', label: copy.nav.gallery },
    { href: '#contact', label: copy.nav.contact },
  ];

  const socialLinks = [
    {
      label: lang === 'ar' ? 'إنستغرام' : 'Instagram',
      href: 'https://www.instagram.com/arta.events?knvt=MXFpYTh3N2dhaDg0Mg==',
      icon: Instagram,
    },
    {
      label: lang === 'ar' ? 'تيك توك' : 'TikTok',
      href: 'https://www.tiktok.com/@arta.events?_r=1&_t=ZS-9BpuuP8p6g9',
      icon: TikTokIcon,
    },
    {
      label: 'WhatsApp',
      href: getWhatsAppUrl(lang),
      icon: MessageCircle,
    },
    {
      label: 'Share',
      href: '#contact',
      icon: Share2,
    },
  ];

  return (
    <>
      <footer className="bg-[#FAF8F4] text-[#1B1917] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5DEC9]">
            {/* Brand Summary */}
            <div className="md:col-span-5 space-y-3">
              <a
                href="#top"
                aria-label={copy.brandName}
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] rounded-sm"
              >
                <BrandLogo alt={copy.brandName} size="md" />
              </a>
              <p className="text-sm text-[#575148] max-w-sm leading-relaxed">
                {copy.footer.tagline}
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-sm font-medium text-[#1B1917]">
                {copy.footer.quickLinksTitle}
              </h3>
              <ul className="space-y-2 text-sm text-[#575148]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#8C6E34] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links & Language Switch */}
            <div className="md:col-span-4 flex flex-col md:items-end justify-between gap-6">
              <div className="space-y-3 md:text-end">
                <h3 className="text-sm font-medium text-[#1B1917]">
                  {copy.footer.followUsTitle}
                </h3>
                <div className="flex items-center md:justify-end gap-2.5">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    const isExternal = item.href.startsWith('http');
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={item.label}
                        title={item.label}
                        className="inline-flex items-center justify-center w-10 h-10 bg-[#F3EFE6] hover:bg-[#1B1917] text-[#1B1917] hover:text-[#C8AD72] border border-[#E5DEC9] hover:border-[#C8AD72] hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgba(200,173,114,0.28)] rounded-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34]"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="inline-flex items-center p-0.5 bg-[#F3EFE6] border border-[#E5DEC9] rounded-sm self-start md:self-end">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                    lang === 'en'
                      ? 'bg-[#1B1917] text-[#FAF8F4]'
                      : 'text-[#575148] hover:text-[#1B1917]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('ar')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                    lang === 'ar'
                      ? 'bg-[#1B1917] text-[#FAF8F4]'
                      : 'text-[#575148] hover:text-[#1B1917]'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6358]">
            <p>{copy.footer.copyright}</p>
            <p>{copy.contact.locationValue}</p>
          </div>
        </div>
      </footer>

      {/* Dismissible Cookie Consent Banner (Compact to stay well within sticky height budget) */}
      {cookieBannerVisible && (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-0 inset-x-0 z-40 bg-[#1B1917]/95 backdrop-blur-md text-[#FAF8F4] border-t border-[#C8AD72]/30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#E7DFCE] flex-1 min-w-[220px]">
              {copy.footer.cookieText}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onDismissCookie}
                className="px-4 py-1.5 text-xs font-medium text-[#161411] bg-[#C8AD72] hover:bg-[#D4BC86] rounded-sm transition-colors whitespace-nowrap min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F4]"
              >
                {copy.footer.cookieAccept}
              </button>
              <button
                type="button"
                onClick={onDismissCookie}
                aria-label={copy.footer.cookieDismiss}
                className="inline-flex items-center justify-center w-8 h-8 text-[#BFB6A5] hover:text-white rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
