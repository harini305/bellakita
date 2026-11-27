'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const reveals = gsap.utils.toArray('[data-reveal]');
      const tweens = reveals.map((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return null;
        return gsap.from(element, {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      }).filter(Boolean);
      const failsafe = window.setTimeout(() => tweens.forEach((tween) => tween.progress(1)), 2400);

      media.add('(min-width: 900px)', () => {
        gsap.utils.toArray('[data-parallax]').forEach((element) => {
          gsap.fromTo(element, { yPercent: -4 }, {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          });
        });
      });
      return () => window.clearTimeout(failsafe);
    });

    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  });

  useEffect(() => {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    const update = () => document.documentElement.style.setProperty('--footer-actual', `${footer.offsetHeight}px`);
    const observer = new ResizeObserver(update);
    observer.observe(footer);
    update();
    return () => observer.disconnect();
  }, []);

  return null;
}
