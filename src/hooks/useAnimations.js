import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  return false;
}

/**
 * Runs a GSAP animation setup inside gsap.context() scoped to containerRef,
 * automatically cleaning up on unmount.
 */
export function useGsapContext(containerRef, setupFn, deps = []) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      setupFn(gsap, ScrollTrigger);
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
