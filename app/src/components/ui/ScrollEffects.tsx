'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Scroll motion for the whole site, mounted once in the layout: reveals
 * `.reveal*` / `.stagger` elements and drifts `[data-drift]` shapes. One
 * observer here keeps the sections themselves server components.
 */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // Reduced motion is handled in globals.css: everything is simply visible.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );
    document
      .querySelectorAll('.reveal, .reveal-scale, .reveal-img, .stagger')
      .forEach((el) => io.observe(el));

    const drifters = document.querySelectorAll<SVGElement>('[data-drift]');
    if (!drifters.length) return () => io.disconnect();

    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const tops = Array.from(drifters, (el) => el.getBoundingClientRect());
      drifters.forEach((el, index) => {
        const { top, bottom } = tops[index];
        if (bottom <= -300 || top >= height + 300) return;
        const y = (height - top) * Number(el.dataset.drift);
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  return null;
}
