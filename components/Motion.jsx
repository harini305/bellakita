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
      const reveal = (target, vars = {}) => {
        const element = typeof target === 'string' ? document.querySelector(target) : target;
        if (!element || element.getBoundingClientRect().top < window.innerHeight) return;
        ScrollTrigger.create({
          trigger: element,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            const tween = gsap.from(element, { y: 52, opacity: 0, duration: 1, ease: 'power3.out', ...vars });
            window.setTimeout(() => tween.progress(1), 2200);
          },
        });
      };

      gsap.utils.toArray('[data-reveal]').forEach((element) => reveal(element));

      media.add('(min-width: 901px)', () => {
        gsap.utils.toArray('[data-parallax]').forEach((element) => {
          const distance = Number(element.dataset.parallax) || 6;
          gsap.fromTo(element, { yPercent: -distance }, {
            yPercent: distance,
            ease: 'none',
            scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
          });
        });

        gsap.fromTo('.story-photo-main', { clipPath: 'inset(10% 8% 68% 8%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: '.story-collage', start: 'top 94%', end: 'top 38%', scrub: 0.8 },
        });
        gsap.fromTo('.story-photo-secondary', { x: 130, y: 70, rotation: 7 }, {
          x: 0,
          y: 0,
          rotation: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.story-collage', start: 'top 92%', end: 'top 30%', scrub: 0.8 },
        });
        gsap.fromTo('.story-seal', { scale: 0.35, rotation: -22 }, {
          scale: 1,
          rotation: 5,
          ease: 'none',
          scrollTrigger: { trigger: '.story-collage', start: 'top 80%', end: 'top 35%', scrub: 0.7 },
        });

        ScrollTrigger.create({
          trigger: '.villa-explorer',
          start: 'top 84%',
          once: true,
          onEnter: () => {
            const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
            timeline
              .from('.villa-tabs button', { x: -55, opacity: 0, duration: 0.8, stagger: 0.07 })
              .fromTo('.villa-main-frame', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.25 }, 0.1)
              .from('.villa-details', { x: 70, opacity: 0, duration: 1 }, 0.2)
              .from('.villa-thumbnails button', { y: 24, opacity: 0, duration: 0.55, stagger: 0.07 }, 0.65);
            window.setTimeout(() => timeline.progress(1), 2600);
          },
        });

        ScrollTrigger.create({
          trigger: '.gallery-grid',
          start: 'top 86%',
          once: true,
          onEnter: () => {
            const timeline = gsap.timeline();
            timeline
              .fromTo('.gallery-tile', { y: 70, opacity: 0, clipPath: 'inset(0 0 100% 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.05, stagger: 0.09, ease: 'power3.out' })
              .from('.gallery-tile img', { scale: 1.14, duration: 1.3, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' }, 0);
            window.setTimeout(() => timeline.progress(1), 2800);
          },
        });

        ScrollTrigger.create({
          trigger: '.enquiry-inner',
          start: 'top 88%',
          once: true,
          onEnter: () => {
            const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
            timeline
              .from('.enquiry-details', { x: -70, opacity: 0, duration: 1.1 })
              .from('.enquiry-form', { x: 70, opacity: 0, duration: 1.1 }, 0.08)
              .from('.enquiry-photo', { clipPath: 'inset(0 0 100% 0)', duration: 1.1 }, 0.35);
            window.setTimeout(() => timeline.progress(1), 2600);
          },
        });
      });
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
