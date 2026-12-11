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

/**
 * Bulletproof scroll reveal:
 * - Elements already in or above the viewport animate in immediately.
 * - Elements below the fold reveal smoothly when entering the viewport,
 *   and clear inline props on completion so nothing ever stays stuck at opacity 0.
 */
export function revealElements(gsapInstance, ScrollTriggerInstance, selectorOrEls, options = {}) {
  const {
    y = 24,
    x = 0,
    scale = 1,
    duration = 0.65,
    stagger = 0.08,
    start = 'top 96%',
    triggerEl = null,
  } = options;

  const targets = gsapInstance.utils.toArray(selectorOrEls);
  if (!targets.length) return;

  const triggerTarget = triggerEl || targets[0];
  const rect = triggerTarget.getBoundingClientRect();
  const alreadyVisible = rect.top <= window.innerHeight * 0.96;

  if (alreadyVisible) {
    gsapInstance.fromTo(
      targets,
      { y, x, scale, opacity: 0 },
      {
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        duration,
        stagger,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      }
    );
    return;
  }

  gsapInstance.set(targets, { y, x, scale, opacity: 0 });

  ScrollTriggerInstance.create({
    trigger: triggerTarget,
    start,
    once: true,
    onEnter: () => {
      gsapInstance.to(targets, {
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        duration,
        stagger,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });
    },
  });
}
