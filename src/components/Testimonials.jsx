import { useState, useRef } from 'react';
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa6';
import { TESTIMONIALS as SAMPLE_TESTIMONIALS } from '../data/testimonials';
import { useGsapContext } from '../hooks/useAnimations';

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const sectionRef = useRef(null);

  const total = SAMPLE_TESTIMONIALS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => SAMPLE_TESTIMONIALS[(startIndex + offset) % total]
  );

  useGsapContext(sectionRef, (gsap) => {
    gsap.from('.testimonials-heading', {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 82%',
        once: true,
      },
    });

    gsap.from('.testimonial-card', {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.testimonials-track',
        start: 'top 85%',
        once: true,
      },
    });
  });

  return (
    <section id="testimonials" ref={sectionRef} className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="testimonials-heading text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-orange mb-2.5">
            <span className="w-8 h-px bg-brand-gold/70" />
            <span>WHAT OUR CLIENTS SAY</span>
            <span className="w-8 h-px bg-brand-gold/70" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-brand-charcoal tracking-tight">
            Happy Clients
          </h2>
          <p className="mt-2 text-xs font-medium text-brand-text/55">
            Sample client reviews shown for preview — ready for verified company testimonials.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-brand-ivory border border-brand-cream text-brand-charcoal hover:bg-brand-orange hover:text-white hover:border-brand-orange shadow-soft transition-all flex items-center justify-center"
          >
            <FaChevronLeft className="w-4 h-4" />
          </button>

          <div className="testimonials-track grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 flex-1">
            {visibleTestimonials.map((item, idx) => (
              <article
                key={`${item.id}-${startIndex}`}
                className={`testimonial-card bg-brand-ivory/80 hover:bg-white rounded-2xl p-6 border border-brand-cream shadow-soft hover:shadow-luxury transition-all duration-300 flex flex-col justify-between ${
                  idx === 1 ? 'hidden md:flex' : ''
                } ${idx === 2 ? 'hidden lg:flex' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      {/* Neutral Avatar */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-orange to-brand-gold text-white font-serif font-bold text-base flex items-center justify-center shadow-sm shrink-0">
                        {item.initials}
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm text-brand-charcoal">
                          {item.name}
                        </h3>
                        <p className="text-xs text-brand-text/60">{item.eventType}</p>
                      </div>
                    </div>
                    <FaQuoteLeft className="w-5 h-5 text-brand-gold/50 shrink-0" />
                  </div>

                  {/* 5-star rating */}
                  <div className="flex items-center gap-1 mb-3" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <FaStar key={sIdx} className="w-3.5 h-3.5 text-brand-orange" />
                    ))}
                  </div>

                  <p className="text-sm text-brand-text/85 leading-relaxed italic">
                    &ldquo;{item.quote || item.review}&rdquo;
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-cream/80 flex items-center justify-between text-[11px] text-brand-text/50">
                  <span>Sample Review</span>
                  <span>5.0 / 5.0</span>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-brand-ivory border border-brand-cream text-brand-charcoal hover:bg-brand-orange hover:text-white hover:border-brand-orange shadow-soft transition-all flex items-center justify-center"
          >
            <FaChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {SAMPLE_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`View testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === startIndex
                  ? 'w-6 bg-brand-orange'
                  : 'w-2 bg-brand-orange/30 hover:bg-brand-orange/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
