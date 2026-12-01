import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, type Language } from '../data/content';

interface FloatingWhatsAppProps {
  lang: Language;
  label: string;
  cookieBannerVisible: boolean;
}

export function FloatingWhatsApp({
  lang,
  label,
  cookieBannerVisible,
}: FloatingWhatsAppProps) {
  return (
    <a
      href={getWhatsAppUrl(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`fixed end-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-4.5 rounded-full bg-[#1B1917]/95 hover:bg-[#2A2622] text-[#FAF8F4] border border-[#C8AD72]/65 hover:border-[#D4BC86] shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4] ${
        cookieBannerVisible ? 'bottom-16 sm:bottom-16' : 'bottom-5 sm:bottom-6'
      }`}
    >
      <MessageCircle className="w-5 h-5 text-[#C8AD72] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide whitespace-nowrap">
        {label}
      </span>
    </a>
  );
}
