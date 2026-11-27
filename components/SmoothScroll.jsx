'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { useGSAP } from '@gsap/react';
import { registerSmoother, scrollToElement } from '@/lib/smooth-scroll';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);

export default function SmoothScroll({ children }) {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current,
        content: contentRef.current,
        smooth: 1.05,
        smoothTouch: false,
        effects: false,
        normalizeScroll: false,
        ignoreMobileResize: true,
      });
      registerSmoother(smoother);

      const onAnchorClick = (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const anchor = event.target.closest('a[href^="#"]');
        if (!anchor || anchor.target === '_blank') return;
        const hash = anchor.getAttribute('href');
        if (!hash || hash === '#' || !document.querySelector(hash)) return;
        event.preventDefault();
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
        scrollToElement(hash);
      };
      document.addEventListener('click', onAnchorClick, true);
      ScrollTrigger.refresh();

      return () => {
        document.removeEventListener('click', onAnchorClick, true);
        registerSmoother(null);
        smoother.kill();
      };
    });
    return () => media.revert();
  }, { scope: wrapperRef });

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef}>{children}</div>
    </div>
  );
}
