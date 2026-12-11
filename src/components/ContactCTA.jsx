import { useRef } from 'react';
import { FaPaperPlane, FaWhatsapp } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { useGsapContext } from '../hooks/useAnimations';

export default function ContactCTA({ onOpenEnquiry }) {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (gsap) => {
    gsap.from('.cta-banner', {
      y: 30,
      scale: 0.98,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.cta-banner',
        start: 'top 86%',
        once: true,
      },
    });
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-12 sm:py-16 bg-[#FFF9F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="cta-banner relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-gradient-to-r from-[#F59A00] via-[#F59A00] to-[#FBBF24] px-6 py-9 sm:px-12 sm:py-12 shadow-luxury">
          {/* Subtle decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 left-1/4 w-56 h-56 rounded-full bg-[#171717]/10 blur-2xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
              <span className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm text-white flex items-center justify-center shrink-0">
                <FaPaperPlane className="w-6 h-6" />
              </span>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#171717]">
                  Ready to Plan Your Next Event?
                </h2>
                <p className="text-sm sm:text-base text-[#171717]/80 mt-1 font-medium">
                  Get in touch with us today for a personalized consultation.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#171717] font-semibold text-sm sm:text-base shadow-md hover:bg-[#171717] hover:text-white hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Contact Us</span>
                <HiArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry({ mode: 'whatsapp' })}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#171717]/15 hover:bg-[#171717] text-[#171717] hover:text-white font-semibold text-sm transition-all duration-300"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
