import { ArrowDownRight, ArrowDownLeft, Globe, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { getWhatsAppUrl, SITE_IMAGES, type Language, type SiteCopy } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  copy: SiteCopy;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Hero({ copy, lang, onLanguageChange }: HeroProps) {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="top"
      className="relative min-h-[84vh] lg:min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#161411]"
    >
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src={SITE_IMAGES.hero}
          alt={copy.hero.headline}
          loading="eager"
          fallbackTitle={copy.brandName}
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim ensuring high contrast across all image frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#12100D]/90 via-[#12100D]/55 to-[#12100D]/45"
        />
      </div>

      {/* Top Hero Utility Strip: Location Kicker + Seamless Language Toggle */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs sm:text-sm tracking-wide text-[#E7DFCE] font-medium">
          {copy.hero.kicker}
        </p>

        {/* Seamless English / Arabic Switcher */}
        <div
          role="group"
          aria-label={lang === 'en' ? 'Language selector' : 'اختيار اللغة'}
          className="inline-flex items-center p-1 bg-[#1B1917]/75 backdrop-blur-md border border-[#C8AD72]/35 rounded-sm"
        >
          <Globe className="w-3.5 h-3.5 text-[#C8AD72] mx-2 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72] ${
              lang === 'en'
                ? 'bg-[#C8AD72] text-[#161411]'
                : 'text-[#EAE3D5] hover:text-white'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('ar')}
            className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72] ${
              lang === 'ar'
                ? 'bg-[#C8AD72] text-[#161411]'
                : 'text-[#EAE3D5] hover:text-white'
            }`}
          >
            العربية
          </button>
        </div>
      </div>

      {/* Main Focal Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-medium text-[#FAF8F4] leading-[1.08] tracking-tight text-balance">
            {copy.hero.headline}
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[#E7DFCE] max-w-2xl leading-relaxed tracking-wide">
            {copy.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#161411] bg-[#C8AD72] hover:bg-[#D4BC86] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161411]"
            >
              <span>{copy.hero.primaryCta}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={getWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              aria-label={`WhatsApp ${copy.hero.secondaryCta}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#FAF8F4] bg-[#161411]/55 hover:bg-[#161411]/80 backdrop-blur-sm border border-[#EAE3D5]/45 hover:border-[#C8AD72] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72]"
            >
              <MessageCircle className="w-4 h-4 text-[#C8AD72]" aria-hidden="true" />
              <span>{copy.hero.secondaryCta}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
