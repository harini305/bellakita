'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const slides = [
  { image: 'hero-1', alt: 'Bella Kita infinity pool overlooking the jungle and distant ocean' },
  { image: 'hero-4', alt: 'A light-filled Joglo villa bedroom at Bella Kita' },
  { image: 'hero-5', alt: 'A covered timber terrace looking across the green valley' },
];

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!media.matches) return;
    const frames = gsap.utils.toArray('.hero-slide');
    gsap.set(frames, { opacity: 0, zIndex: 0, scale: 1, force3D: true });
    gsap.set(frames[0], { opacity: 1, zIndex: 1 });
    const timeline = gsap.timeline({ repeat: -1 });
    frames.forEach((frame, index) => {
      const next = (index + 1) % frames.length;
      const at = index * 7;
      timeline.fromTo(frame, { scale: 1 }, { scale: 1.025, duration: 7, ease: 'sine.inOut', force3D: true }, at);
      timeline.set(frames[next], { zIndex: 2, opacity: 0, scale: 1 }, at + 5.5);
      timeline.to(frames[next], { opacity: 1, duration: 1.5, ease: 'sine.inOut' }, at + 5.5);
      timeline.set(frame, { opacity: 0, zIndex: 0 }, at + 7);
      timeline.set(frames[next], { zIndex: 1 }, at + 7);
    });

    let inView = true;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) timeline.resume();
      else timeline.pause();
    }, { threshold: 0.08 });
    observer.observe(root.current);
    const onVisibility = () => {
      if (!document.hidden && inView) timeline.resume();
      else timeline.pause();
    };
    document.addEventListener('visibilitychange', onVisibility);

    gsap.to('.hero-media', {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
    });

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      timeline.kill();
    };
  }, { scope: root });

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={root}>
      <div className="hero-media">
        {slides.map((slide, index) => (
          <div className="hero-slide" key={slide.image}>
            <Image
              src={`/images/${slide.image}.webp`}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="hero-image"
            />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-content container">
        <h1 id="hero-title">Where every day<br />is beautiful.</h1>
        <p>Six unique Joglo-style villas, an infinity pool and warm Balinese hospitality in the peaceful hills of Besan, Klungkung.</p>
        <div className="hero-actions">
          <Link href="#villas" prefetch={false} className="button button-light">Explore the villas <ArrowIcon /></Link>
          <Link href="#enquiry" prefetch={false} className="button button-outline-light">Plan your stay</Link>
        </div>
      </div>
      <div className="hero-facts container" aria-label="Retreat highlights">
        <span>Six private villas</span>
        <span>Infinity pool</span>
        <span>Klungkung, Bali</span>
      </div>
    </section>
  );
}
