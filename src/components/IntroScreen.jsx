import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HiSparkles, HiArrowRight } from 'react-icons/hi';
import logoImg from '../assets/logo/kriyative-mindz-logo.png';

export default function IntroScreen({ onComplete }) {
  const overlayRef = useRef(null);
  const barRef = useRef(null);
  const percentRef = useRef(null);
  const [exiting, setExiting] = useState(false);

  const dismiss = () => {
    if (exiting) return;
    setExiting(true);

    if (!overlayRef.current) {
      onComplete();
      return;
    }

    gsap.to(overlayRef.current, {
      yPercent: -100,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete,
    });
  };

  useEffect(() => {
    const progressObj = { val: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from('.intro-ring', {
        scale: 0.7,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
        .from(
          '.intro-logo',
          {
            scale: 0.85,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        .from(
          '.intro-text',
          {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power3.out',
          },
          '-=0.35'
        )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 2.2,
            ease: 'power2.inOut',
          },
          '-=0.25'
        );

      gsap.to('.intro-ring-spin', {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });

      gsap.to(progressObj, {
        val: 100,
        duration: 2.2,
        delay: 0.55,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (percentRef.current) {
            percentRef.current.textContent = `${Math.round(progressObj.val)}%`;
          }
        },
      });
    }, overlayRef);

    const autoTimer = setTimeout(() => {
      dismiss();
    }, 3200);

    return () => {
      clearTimeout(autoTimer);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-gradient-to-br from-[#FFF9F1] via-[#FFF9F1] to-[#F8EBDD] flex flex-col items-center justify-center px-6 text-center select-none"
      role="dialog"
      aria-label="Welcome to Kriyative Mindz"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FBBF24]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#F59A00]/20 blur-3xl"
      />

      <div className="relative z-10 max-w-md w-full flex flex-col items-center">
        {/* Logo Medallion with Rotating Golden Ring */}
        <div className="intro-ring relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center mb-6">
          <div
            aria-hidden="true"
            className="intro-ring-spin absolute inset-0 rounded-full border-2 border-dashed border-[#F59A00]/40"
          />
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white shadow-luxury border border-[#F59A00]/20 flex items-center justify-center p-4">
            <img
              src={logoImg}
              alt="Kriyative Mindz"
              className="intro-logo w-full h-full object-contain"
            />
          </div>
        </div>

        <p className="intro-text inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] uppercase text-[#F59A00] mb-2">
          <HiSparkles className="w-3.5 h-3.5" />
          <span>DREAM • PLAN • CELEBRATE</span>
        </p>

        <h2 className="intro-text font-script text-4xl sm:text-5xl text-[#24201D] mb-2">
          Creating Everlasting Memories
        </h2>

        <p className="intro-text text-xs sm:text-sm text-[#24201D]/65 mb-7">
          13+ Years of Luxury Weddings, Birthdays &amp; Corporate Events
        </p>

        {/* Progress Bar + Percentage */}
        <div className="w-60 sm:w-72 mb-6">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#24201D]/60 mb-1.5">
            <span>Preparing Luxury Experience</span>
            <span ref={percentRef} className="font-semibold text-[#F59A00]">
              0%
            </span>
          </div>
          <div className="w-full h-1.5 bg-[#F8EBDD] rounded-full overflow-hidden border border-[#F59A00]/20">
            <div
              ref={barRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#F59A00] to-[#FBBF24] rounded-full"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={dismiss}
          className="intro-text inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/80 border border-[#F59A00]/25 text-xs font-semibold text-[#24201D] hover:text-[#F59A00] hover:border-[#F59A00] shadow-sm transition-all duration-300"
        >
          <span>Enter Experience</span>
          <HiArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
