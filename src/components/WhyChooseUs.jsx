import { useRef } from 'react';
import {
  FaAward,
  FaUsers,
  FaPalette,
  FaClipboardCheck,
  FaUserCheck,
  FaSearchPlus,
} from 'react-icons/fa';
import { useGsapContext } from '../hooks/useAnimations';

const STATS = [
  {
    value: 13,
    suffix: '+',
    label: 'Years of Experience',
    desc: 'Over a decade of designing & delivering memorable celebrations.',
    icon: FaAward,
  },
  {
    value: 1000,
    suffix: '+',
    label: 'Happy Clients',
    desc: 'Trusted by families, couples, and leading corporate teams.',
    icon: FaUsers,
  },
];

const PILLARS = [
  {
    title: 'Creative Custom Designs',
    desc: 'Every theme, backdrop, and floral installation is tailored to your story.',
    icon: FaPalette,
  },
  {
    title: 'Professional Event Execution',
    desc: 'Dedicated on-site coordinators ensuring seamless timing and setup.',
    icon: FaClipboardCheck,
  },
  {
    title: 'Personalized Event Planning',
    desc: 'One-on-one consultations aligned with your vision, venue, and budget.',
    icon: FaUserCheck,
  },
  {
    title: 'Attention to Every Detail',
    desc: 'From candle placement to guest flow, nothing is ever overlooked.',
    icon: FaSearchPlus,
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (gsap) => {
    gsap.from('.why-header', {
      y: 24,
      opacity: 0,
      duration: 0.65,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.why-header',
        start: 'top 86%',
        once: true,
      },
    });

    gsap.from('.why-card', {
      y: 26,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.why-grid',
        start: 'top 84%',
        once: true,
      },
    });

    // Animated counters for verified stats
    sectionRef.current.querySelectorAll('.stat-counter').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };

      gsap.to(obj, {
        val: target,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(obj.val)}${suffix}`;
        },
      });
    });
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="py-16 sm:py-20 bg-[#F8EBDD]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="why-header text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 sm:w-12 h-px bg-[#F59A00]/45" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F59A00]">
              WHY CHOOSE US
            </span>
            <span className="w-8 sm:w-12 h-px bg-[#F59A00]/45" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#24201D]">
            Crafted with Passion &amp; Precision
          </h2>
        </div>

        <div className="why-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 2 Highlighted Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="why-card bg-[#171717] text-white rounded-3xl p-7 flex items-center gap-5 shadow-luxury"
                >
                  <span className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-[#F59A00] to-[#FBBF24] text-white flex items-center justify-center shadow-md">
                    <Icon className="w-6 h-6" />
                  </span>
                  <div>
                    <div
                      className="stat-counter font-serif text-3xl sm:text-4xl font-bold text-[#FBBF24]"
                      data-target={stat.value}
                      data-suffix={stat.suffix}
                    >
                      {stat.value}
                      {stat.suffix}
                    </div>
                    <h3 className="text-base font-semibold text-white mt-0.5">
                      {stat.label}
                    </h3>
                    <p className="text-xs text-white/70 mt-1 leading-relaxed">
                      {stat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: 4 Service Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="why-card bg-[#FFF9F1] border border-[#F59A00]/15 rounded-3xl p-6 shadow-sm hover:shadow-luxury-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#F8EBDD] text-[#F59A00] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#24201D] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#24201D]/75 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
