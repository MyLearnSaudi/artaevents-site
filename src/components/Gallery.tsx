import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { GalleryCategory, GalleryItem, Language, SiteCopy } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface GalleryProps {
  copy: SiteCopy;
  lang: Language;
}

export function Gallery({ copy, lang }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? copy.gallery.items
      : copy.gallery.items.filter((item) => item.category === activeCategory);

  const selectedIndex = filteredItems.findIndex((item) => item.id === selectedItemId);
  const selectedItem: GalleryItem | null =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  const closeLightbox = useCallback(() => {
    setSelectedItemId(null);
  }, []);

  const showPrevious = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItemId(filteredItems[prevIdx].id);
  }, [filteredItems, selectedIndex]);

  const showNext = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedItemId(filteredItems[nextIdx].id);
  }, [filteredItems, selectedIndex]);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        if (lang === 'ar') {
          showPrevious();
        } else {
          showNext();
        }
      } else if (event.key === 'ArrowLeft') {
        if (lang === 'ar') {
          showNext();
        } else {
          showPrevious();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, lang, closeLightbox, showPrevious, showNext]);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8C6E34] tracking-wide">
              {copy.gallery.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1B1917] leading-[1.14] tracking-tight text-balance">
              {copy.gallery.title}
            </h2>
            <p className="mt-4 text-base text-[#575148] leading-relaxed">
              {copy.gallery.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label={copy.gallery.eyebrow}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE6] border border-[#E5DEC9] rounded-sm self-start lg:self-auto"
          >
            {copy.gallery.filters.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] ${
                    isActive
                      ? 'bg-[#1B1917] text-[#FAF8F4]'
                      : 'text-[#575148] hover:text-[#1B1917] hover:bg-[#FAF8F4]/70'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isWideFeatured =
              activeCategory === 'all' && item.featured && idx === 0;

            return (
              <motion.figure
                key={`${activeCategory}-${item.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col bg-[#F4EFE4] border border-[#E5DEC9] hover:border-[#B89B5E] rounded-sm overflow-hidden transition-colors duration-200 ${
                  isWideFeatured ? 'sm:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItemId(item.id)}
                  className="relative w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] focus-visible:ring-inset"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#E5DEC9] ${
                      isWideFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={`${item.title} — ${item.location}`}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#14120F]/0 group-hover:bg-[#14120F]/25 transition-colors duration-200"
                    />
                    <span className="absolute top-3 end-3 inline-flex items-center justify-center w-9 h-9 bg-[#1B1917]/75 text-[#FAF8F4] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-sm">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <figcaption className="p-5 sm:p-6">
                    <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#6B6358]">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.scale}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-medium text-[#1B1917] group-hover:text-[#8C6E34] transition-colors">
                      {item.title}
                    </h3>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100D]/90 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-[#1B1917] border border-[#C8AD72]/30 rounded-sm overflow-hidden shadow-2xl"
          >
            {/* Top Bar inside Lightbox */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-[#FAF8F4]">
              <div className="min-w-0">
                <p className="text-xs text-[#C8AD72] truncate">
                  {selectedItem.categoryLabel} · {selectedItem.location} · {selectedItem.scale}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-medium truncate">
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label={copy.gallery.lightbox.close}
                className="inline-flex items-center justify-center w-10 h-10 text-[#EAE3D5] hover:text-white hover:bg-white/10 rounded-sm transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Viewport */}
            <div className="relative bg-[#12100D] flex items-center justify-center max-h-[68vh]">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.title}
                fallbackTitle={selectedItem.title}
                loading="eager"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={lang === 'ar' ? showNext : showPrevious}
                    aria-label={
                      lang === 'ar'
                        ? copy.gallery.lightbox.next
                        : copy.gallery.lightbox.previous
                    }
                    className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#1B1917]/80 hover:bg-[#1B1917] text-[#FAF8F4] border border-white/15 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={lang === 'ar' ? showPrevious : showNext}
                    aria-label={
                      lang === 'ar'
                        ? copy.gallery.lightbox.previous
                        : copy.gallery.lightbox.next
                    }
                    className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#1B1917]/80 hover:bg-[#1B1917] text-[#FAF8F4] border border-white/15 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="px-5 py-4 bg-[#1B1917] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[#D7CFC0]">
              <p className="max-w-3xl leading-relaxed">{selectedItem.caption}</p>
              <span className="text-xs text-[#C8AD72] tabular-nums shrink-0">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
