import { useRef } from 'react';
import { GiPartyPopper } from 'react-icons/gi';
import { FaBirthdayCake, FaUsers, FaRing } from 'react-icons/fa';
import { MdOutlineChair } from 'react-icons/md';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';
import { SERVICES } from '../data/services';
import { useGsapContext } from '../hooks/useAnimations';

const ICON_MAP = {
  weddings: FaRing,
  'themed-birthdays': FaBirthdayCake,
  'corporate-events': FaUsers,
  'event-decor': MdOutlineChair,
  'private-parties': GiPartyPopper,
  'and-much-more': HiOutlineDotsHorizontal,
};

export default function Services({ onSelectService }) {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (gsap) => {
    gsap.from('.services-header', {
      y: 28,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-header',
        start: 'top 86%',
        once: true,
      },
    });

    gsap.from('.service-card', {
      y: 30,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 84%',
        once: true,
      },
    });
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-16 sm:py-20 bg-[#FFF9F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="services-header text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 sm:w-12 h-px bg-[#F59A00]/45" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F59A00]">
              OUR SERVICES
            </span>
            <span className="w-8 sm:w-12 h-px bg-[#F59A00]/45" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#24201D]">
            Events We Specialize In
          </h2>
        </div>

        {/* 6 Service Cards (horizontally scrollable on small mobile, grid on sm+) */}
        <div className="services-grid flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 sm:overflow-visible">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.id] || HiOutlineDotsHorizontal;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="service-card snap-start shrink-0 w-[180px] sm:w-auto group text-center bg-[#F8EBDD]/65 hover:bg-white border border-[#F59A00]/10 hover:border-[#F59A00]/35 rounded-2xl px-4 py-7 flex flex-col items-center justify-center gap-4 shadow-sm hover:shadow-luxury-hover hover:-translate-y-1.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#F59A00]/50"
              >
                <span className="w-14 h-14 rounded-2xl bg-white group-hover:bg-gradient-to-br group-hover:from-[#F59A00] group-hover:to-[#FBBF24] text-[#F59A00] group-hover:text-white flex items-center justify-center shadow-sm transition-all duration-300">
                  <Icon className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" />
                </span>
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#24201D] group-hover:text-[#F59A00] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#24201D]/65 line-clamp-2 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
