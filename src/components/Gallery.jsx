import { useEffect, useMemo, useRef, useState } from 'react';
import {
  HiArrowRight,
  HiOutlineX,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineZoomIn,
} from 'react-icons/hi';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import { useGsapContext } from '../hooks/useAnimations';

export default function Gallery({ activeCategory, onCategoryChange }) {
  const sectionRef = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeCategory);
    if (!showAll && activeCategory === 'All') {
      return list.slice(0, 6);
    }
    return list;
  }, [activeCategory, showAll]);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.gallery-header', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-header',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.gallery-card', {
        scale: 0.95,
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    []
  );

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const currentLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-16 sm:py-22 bg-gradient-to-b from-[#FFF9F1] to-[#F8EBDD]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="gallery-header text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 sm:w-12 h-px bg-[#F59A00]/45" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F59A00]">
              OUR PORTFOLIO
            </span>
            <span className="w-8 sm:w-12 h-px bg-[#F59A00]/45" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#24201D] mb-3">
            Moments We&apos;ve Created
          </h2>
          <p className="text-sm sm:text-base text-[#24201D]/70">
            Explore our signature weddings, themed birthdays, corporate galas, and bespoke floral installations.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  onCategoryChange(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-[#F59A00] to-[#FBBF24] text-white shadow-md shadow-[#F59A00]/20'
                    : 'bg-white/80 text-[#24201D]/80 border border-[#24201D]/10 hover:border-[#F59A00]/40 hover:text-[#F59A00]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Masonry-Inspired Grid */}
        <div className="gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 auto-rows-[230px] sm:auto-rows-[240px]">
          {filteredItems.map((item, idx) => {
            // Dynamic asymmetric spans when showing All or filtered
            const spanClass =
              activeCategory === 'All'
                ? item.gridClass
                : 'sm:col-span-1 lg:col-span-4';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`gallery-card group relative overflow-hidden rounded-2xl bg-[#F8EBDD] shadow-sm hover:shadow-luxury transition-all duration-500 text-left focus:outline-none focus:ring-2 focus:ring-[#F59A00] ${spanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent opacity-75 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-5">
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-white/90 text-[#24201D] flex items-center justify-center shadow-sm transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <HiOutlineZoomIn className="w-5 h-5 text-[#F59A00]" />
                    </span>
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F59A00] text-white text-[11px] font-semibold tracking-wide uppercase mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/80 mt-0.5 line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explore More Gallery Button */}
        {activeCategory === 'All' && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-white border border-[#24201D]/15 text-[#24201D] font-semibold text-sm shadow-sm hover:border-[#F59A00] hover:text-[#F59A00] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>{showAll ? 'Show Featured Highlights' : 'Explore More Gallery'}</span>
              <HiArrowRight
                className={`w-4 h-4 transition-transform duration-300 ${
                  showAll ? '-rotate-90' : ''
                }`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {currentLightboxItem && (
        <div
          className="fixed inset-0 z-[70] bg-[#171717]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={currentLightboxItem.title}
        >
          <div
            className="relative max-w-5xl w-full bg-[#FFF9F1] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#171717]/75 text-white hover:bg-[#F59A00] transition-colors flex items-center justify-center"
            >
              <HiOutlineX className="w-5 h-5" />
            </button>

            <div className="relative bg-[#171717] aspect-[16/10] max-h-[72vh] w-full flex items-center justify-center">
              <img
                src={currentLightboxItem.image}
                alt={currentLightboxItem.alt}
                className="w-full h-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#24201D] hover:bg-[#F59A00] hover:text-white transition-colors flex items-center justify-center shadow-lg"
                  >
                    <HiOutlineChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev + 1) % filteredItems.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#24201D] hover:bg-[#F59A00] hover:text-white transition-colors flex items-center justify-center shadow-lg"
                  >
                    <HiOutlineChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-[#F8EBDD] text-[#F59A00] text-xs font-semibold uppercase tracking-wider mb-1">
                  {currentLightboxItem.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#24201D]">
                  {currentLightboxItem.title}
                </h3>
                <p className="text-sm text-[#24201D]/70 mt-0.5">
                  {currentLightboxItem.subtitle}
                </p>
              </div>
              <span className="text-xs font-medium text-[#24201D]/55 shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
