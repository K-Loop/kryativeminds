import { useRef } from 'react';
import { FaGem, FaHandshake, FaHeart } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import luxuryTable from '../assets/images/luxury-table-decor.webp';
import { useGsapContext } from '../hooks/useAnimations';

const STRENGTHS = [
  {
    icon: FaGem,
    label: 'Creative Concepts',
  },
  {
    icon: FaHandshake,
    label: 'Professional Execution',
  },
  {
    icon: FaHeart,
    label: 'Memorable Experiences',
  },
];

export default function About({ onKnowMore }) {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (gsap) => {
    gsap.from('.about-image', {
      x: -40,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    gsap.from('.about-content > *', {
      x: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-22 bg-[#FFF9F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F8EBDD]/70 border border-[#F59A00]/15 rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left: Luxury Table Decor Photo */}
            <div className="about-image lg:col-span-5 h-72 sm:h-96 lg:h-full min-h-[340px] relative overflow-hidden">
              <img
                src={luxuryTable}
                alt="Luxury banquet table decoration with white hydrangeas, gold taper candles, and fine crystal tableware"
                loading="lazy"
                className="w-full h-full object-cover object-center lg:rounded-r-[110px]"
              />
            </div>

            {/* Right: Copy + 3 Strengths */}
            <div className="about-content lg:col-span-7 p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
                <div className="xl:col-span-7">
                  <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#F59A00] mb-2">
                    ABOUT US
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#24201D] mb-4">
                    About Kriyative Mindz
                  </h2>
                  <p className="text-sm sm:text-base text-[#24201D]/80 leading-relaxed mb-4">
                    With over <strong className="font-semibold text-[#24201D]">13 years</strong> of
                    experience, Kriyative Mindz is your trusted partner in creating magical moments.
                    From grand weddings to lively birthdays and impactful corporate events, we bring
                    creativity, elegance and personalization to every celebration.
                  </p>
                  <p className="font-script text-3xl sm:text-[2.1rem] text-[#F59A00] mb-6 leading-tight">
                    Let&apos;s turn your vision into reality!
                  </p>
                  <button
                    type="button"
                    onClick={onKnowMore}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F59A00] to-[#FBBF24] text-white font-semibold text-sm shadow-md shadow-[#F59A00]/25 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span>Know More</span>
                    <HiArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 3 Strengths */}
                <div className="xl:col-span-5 grid grid-cols-3 xl:grid-cols-1 gap-4">
                  {STRENGTHS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col xl:flex-row items-center xl:items-center text-center xl:text-left gap-3 bg-white/75 border border-[#F59A00]/15 rounded-2xl p-3.5 shadow-sm"
                      >
                        <span className="w-11 h-11 shrink-0 rounded-full bg-[#FFF9F1] border border-[#F59A00]/25 text-[#F59A00] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#24201D] leading-snug">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
