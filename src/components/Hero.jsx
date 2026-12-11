import { useState, useEffect, useRef } from 'react';
import { FaStar, FaPlay, FaArrowRight, FaUsers } from 'react-icons/fa6';
import { HiSparkles } from 'react-icons/hi';
import { HERO_SLIDES } from '../data/gallery';
import { useGsapContext } from '../hooks/useAnimations';

export default function Hero({ onOpenEnquiry, onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  useGsapContext(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-stagger', {
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1,
    })
      .from(
        '.hero-visual',
        {
          scale: 0.94,
          opacity: 0,
          duration: 0.9,
        },
        '-=0.55'
      );

    gsap.to('.hero-float-1', {
      y: -10,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    gsap.to('.hero-float-2', {
      y: 10,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-brand-ivory via-brand-ivory to-brand-cream/40 pt-24 sm:pt-28 lg:pt-28 pb-16 lg:pb-24"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-brand-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 w-[28rem] h-[28rem] rounded-full bg-brand-orange/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-5 xl:col-span-5 relative z-10 text-center lg:text-left">
            <p className="hero-stagger inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-brand-text/75 mb-4">
              <span className="w-6 h-px bg-brand-orange hidden sm:inline-block" />
              DREAM • PLAN • CELEBRATE
              <span className="w-6 h-px bg-brand-orange hidden sm:inline-block" />
            </p>

            <h1 className="hero-stagger font-serif text-4xl sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem] font-bold text-brand-charcoal leading-[1.06] tracking-tight">
              Creating <br />
              Everlasting <br />
              <span className="font-script font-normal text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5rem] text-brand-orange inline-block mt-1 pr-2">
                Memories
              </span>
            </h1>

            <p className="hero-stagger mt-5 text-base sm:text-lg text-brand-text/80 max-w-md mx-auto lg:mx-0 leading-relaxed">
              13+ years of crafting unforgettable weddings, themed birthdays &amp; corporate events.
            </p>

            {/* Trust Indicators */}
            <div className="hero-stagger mt-6 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-brand-text">
              <span className="inline-flex items-center gap-1.5">
                <FaStar className="w-4 h-4 text-brand-orange" />
                <strong className="font-semibold">5.0</strong> Google-rated
              </span>
              <span className="text-brand-text/30 hidden sm:inline">|</span>
              <span className="inline-flex items-center gap-1.5">
                <FaUsers className="w-4 h-4 text-brand-orange" />
                Trusted by <strong className="font-semibold">1000+</strong> Happy Clients
              </span>
            </div>

            {/* CTAs */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-gold text-white text-sm sm:text-base font-semibold shadow-glow hover:shadow-luxury hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Plan Your Dream Event</span>
                <FaArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#gallery')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/90 border border-brand-text/15 text-brand-charcoal text-sm sm:text-base font-semibold shadow-soft hover:border-brand-orange hover:text-brand-orange transition-all duration-200"
              >
                <span className="w-6 h-6 rounded-full bg-brand-cream flex items-center justify-center text-brand-orange">
                  <FaPlay className="w-2.5 h-2.5 ml-0.5" />
                </span>
                <span>Watch Our Work</span>
              </button>
            </div>
          </div>

          {/* Right Visual Container */}
          <div className="lg:col-span-7 xl:col-span-7 relative">
            <div className="hero-visual relative">
              {/* Decorative golden border ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 sm:-inset-3 rounded-tl-[110px] sm:rounded-tl-[180px] rounded-tr-3xl rounded-bl-[44px] sm:rounded-bl-[72px] rounded-br-[90px] sm:rounded-br-[140px] border-2 border-brand-gold/30 pointer-events-none"
              />

              {/* Asymmetric Curved Carousel Frame */}
              <div className="relative overflow-hidden rounded-tl-[100px] sm:rounded-tl-[170px] rounded-tr-3xl rounded-bl-[40px] sm:rounded-bl-[68px] rounded-br-[84px] sm:rounded-br-[132px] shadow-luxury bg-brand-cream aspect-[16/11] sm:aspect-[16/10]">
                {HERO_SLIDES.map((slide, index) => (
                  <img
                    key={slide.id}
                    src={slide.src}
                    alt={slide.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ${
                      index === activeSlide
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                  />
                ))}

                {/* Subtle bottom gradient for caption legibility */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-charcoal/55 via-brand-charcoal/15 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-6 sm:bottom-6 sm:left-8 right-6 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-charcoal/65 backdrop-blur-md text-white text-xs font-medium">
                    <HiSparkles className="w-3 h-3 text-brand-gold" />
                    {HERO_SLIDES[activeSlide].caption}
                  </span>
                </div>
              </div>

              {/* Floating decorative badge 1 */}
              <div className="hero-float-1 hidden sm:flex items-center gap-2.5 absolute -top-4 right-6 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-luxury border border-brand-cream">
                <span className="w-8 h-8 rounded-xl bg-brand-orange/15 text-brand-orange flex items-center justify-center">
                  <HiSparkles className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-brand-charcoal leading-tight">13+ Years</p>
                  <p className="text-[11px] text-brand-text/70 leading-tight">Bespoke Styling</p>
                </div>
              </div>

              {/* Floating decorative badge 2 */}
              <div className="hero-float-2 hidden md:flex items-center gap-2.5 absolute -bottom-5 right-6 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-luxury border border-brand-cream">
                <span className="w-8 h-8 rounded-xl bg-brand-gold/20 text-brand-orange flex items-center justify-center">
                  <FaStar className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-brand-charcoal leading-tight">1000+ Events</p>
                  <p className="text-[11px] text-brand-text/70 leading-tight">Crafted with Love</p>
                </div>
              </div>
            </div>

            {/* Carousel Dots */}
            <div className="mt-6 flex items-center justify-center gap-2.5" role="tablist" aria-label="Hero showcase slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Show ${slide.caption}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? 'w-7 bg-brand-orange'
                      : 'w-2.5 bg-brand-orange/30 hover:bg-brand-orange/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
