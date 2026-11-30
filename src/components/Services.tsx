import { ArrowUpLeft, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { Language, SiteCopy } from '../data/content';

interface ServicesProps {
  copy: SiteCopy;
  lang: Language;
  onInquireService: (serviceTitle: string) => void;
}

export function Services({ copy, lang, onInquireService }: ServicesProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F4EFE4] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8C6E34] tracking-wide">
            {copy.services.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1B1917] leading-[1.14] tracking-tight text-balance">
            {copy.services.title}
          </h2>
          <p className="mt-4 text-base text-[#575148] leading-relaxed">
            {copy.services.subtitle}
          </p>
        </div>

        {/* Asymmetric 12-Col Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6">
          {copy.services.items.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`${
                service.spanWide ? 'md:col-span-7' : 'md:col-span-5'
              } group flex flex-col justify-between bg-[#FAF8F4] border border-[#E5DEC9] hover:border-[#B89B5E] rounded-sm p-7 sm:p-9 transition-all duration-200 hover:-translate-y-0.5`}
            >
              <div>
                {/* Editorial Number + Quiet Subtitle (Zero pills, no comment slashes) */}
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#EFE9DC]">
                  <span className="font-display text-2xl font-medium text-[#8C6E34] tabular-nums">
                    {service.number}
                  </span>
                  <span className="text-xs sm:text-sm text-[#6B6358] text-end">
                    {service.subtitle}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl sm:text-[1.75rem] font-medium text-[#1B1917] leading-snug">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#575148] leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#3A352F]"
                    >
                      <Check
                        className="w-4 h-4 text-[#8C6E34] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#EFE9DC]">
                <button
                  type="button"
                  onClick={() => onInquireService(service.id)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1B1917] group-hover:text-[#8C6E34] transition-colors duration-150 whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] rounded-sm"
                >
                  <span>{copy.services.inquireLabel}</span>
                  <ArrowIcon
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
