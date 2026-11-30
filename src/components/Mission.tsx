import { motion } from 'motion/react';
import { SITE_IMAGES, type SiteCopy } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface MissionProps {
  copy: SiteCopy;
}

export function Mission({ copy }: MissionProps) {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#8C6E34] tracking-wide">
                {copy.mission.eyebrow}
              </p>

              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1B1917] leading-[1.14] tracking-tight text-balance">
                {copy.mission.title}
              </h2>

              <p className="mt-7 text-lg sm:text-xl text-[#2C2824] leading-relaxed font-normal max-w-[65ch]">
                {copy.mission.leadParagraph}
              </p>

              <p className="mt-5 text-base text-[#575148] leading-relaxed max-w-[65ch]">
                {copy.mission.bodyParagraph}
              </p>
            </div>

            {/* Unboxed Editorial Proof Strip (claim-to-proof adjacency) */}
            <div className="mt-12 pt-8 border-t border-[#E5DEC9] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {copy.mission.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="font-display text-3xl font-semibold text-[#1B1917] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-sm text-[#575148]">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Editorial Photo Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-0 overflow-hidden rounded-sm border border-[#E5DEC9] bg-[#F3EFE6]">
              <ResilientImage
                src={SITE_IMAGES.mission}
                alt={copy.mission.imageAlt}
                fallbackTitle={copy.mission.eyebrow}
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </div>
            <p className="mt-3 text-xs text-[#6B6358] tracking-wide">
              {copy.mission.imageCaption}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
