import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FaSun } from 'react-icons/fa';

export default function RouteLoader({ active, label }) {
  const barRef = useRef(null);
  const pillRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    if (barRef.current) {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.15, ease: 'power2.out' }
      );
    }

    if (pillRef.current) {
      gsap.fromTo(
        pillRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }
      );
    }
  }, [active, label]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[90]">
      {/* Animated Top Gradient Progress Bar */}
      <div className="h-[3px] w-full bg-[#F8EBDD]/70 overflow-hidden">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#F59A00] via-[#FBBF24] to-[#F59A00]"
        />
      </div>

      {/* Floating Route Indicator Pill */}
      {label && (
        <div
          ref={pillRef}
          className="fixed bottom-6 left-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#171717]/92 backdrop-blur-md text-white text-xs font-medium shadow-luxury border border-[#F59A00]/35"
        >
          <FaSun className="w-3.5 h-3.5 text-[#FBBF24] animate-spin" />
          <span>{label}</span>
        </div>
      )}
    </div>
  );
}
