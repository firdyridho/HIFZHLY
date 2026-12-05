import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let globalLenis: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let resizeObserver: ResizeObserver | null = null;

/**
 * Initializes the single authoritative Lenis smooth scroll engine synchronized
 * with GSAP ScrollTrigger and gsap.ticker (official zero-lag pattern).
 */
export function initGlobalLenis(): Lenis | null {
  if (typeof window === 'undefined') return null;

  // Respect user OS reduced-motion preference
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return null;
  }

  // Clean up any stale instance first
  destroyGlobalLenis();

  const lenis = new Lenis({
    duration: 1.25,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    syncTouch: false,
    prevent: (node) => {
      if (!(node instanceof Element)) return false;
      if (node.closest('[data-lenis-prevent]')) return true;
      // Allow native scrolling inside internal overflow modals, drawers, and dropdowns
      let current: Element | null = node;
      while (current && current !== document.body && current !== document.documentElement) {
        const style = window.getComputedStyle(current);
        const overflowY = style.overflowY;
        if (
          (overflowY === 'auto' || overflowY === 'scroll') &&
          current.scrollHeight > current.clientHeight + 2
        ) {
          return true;
        }
        current = current.parentElement;
      }
      return false;
    },
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  // Refresh ScrollTrigger whenever document height changes (e.g. FAQ accordion open/close)
  if (typeof ResizeObserver !== 'undefined' && document.body) {
    let rafRefresh: number | null = null;
    resizeObserver = new ResizeObserver(() => {
      if (rafRefresh !== null) cancelAnimationFrame(rafRefresh);
      rafRefresh = requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
    });
    resizeObserver.observe(document.body);
  }

  globalLenis = lenis;
  return lenis;
}

export function getGlobalLenis(): Lenis | null {
  return globalLenis;
}

export function destroyGlobalLenis(): void {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (globalLenis) {
    globalLenis.destroy();
    globalLenis = null;
  }
}

/**
 * Smoothly scrolls to a CSS selector, HTMLElement, or numeric scroll position
 * using the active Lenis instance when available, falling back to window.scrollTo.
 */
export function lenisScrollTo(
  target: string | number | HTMLElement,
  options?: { offset?: number; duration?: number; immediate?: boolean }
): void {
  const offset = options?.offset ?? 0;
  const duration = options?.duration ?? 1.15;

  if (globalLenis) {
    globalLenis.scrollTo(target, {
      offset,
      duration: options?.immediate ? 0 : duration,
      immediate: options?.immediate,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: Math.max(0, target + offset),
      behavior: options?.immediate ? 'auto' : 'smooth',
    });
    return;
  }

  const el =
    typeof target === 'string'
      ? document.querySelector<HTMLElement>(target)
      : target;

  if (el) {
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
    window.scrollTo({
      top,
      behavior: options?.immediate ? 'auto' : 'smooth',
    });
  }
}
