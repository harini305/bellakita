'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { retreatExperiences, imagePath } from '@/data/content';
import { ArrowIcon, PlusIcon } from './Icons';
import { scrollToPosition } from '@/lib/smooth-scroll';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function RetreatExplorer() {
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const mediaRef = useRef(null);
  const activeRef = useRef(0);
  const scrollTriggerRef = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3.2}`,
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const next = Math.min(retreatExperiences.length - 1, Math.floor(self.progress * retreatExperiences.length));
          if (next !== activeRef.current) {
            activeRef.current = next;
            setActive(next);
          }
        },
      });
      scrollTriggerRef.current = trigger;
      return () => {
        scrollTriggerRef.current = null;
        trigger.kill();
      };
    });
    return () => media.revert();
  }, { scope: rootRef });

  useGSAP(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const layers = gsap.utils.toArray('.retreat-photo-layer');
    gsap.to(layers, { opacity: 0, duration: 0.35, ease: 'sine.inOut', overwrite: true });
    const current = gsap.utils.toArray('.retreat-photo-layer.active');
    gsap.fromTo(current, { opacity: 0, scale: 1.035 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'sine.inOut', overwrite: true, force3D: true });
  }, { scope: mediaRef, dependencies: [active] });

  const selectExperience = (index) => {
    const trigger = scrollTriggerRef.current;
    if (trigger?.isActive || (trigger && window.scrollY >= trigger.start && window.scrollY <= trigger.end)) {
      const position = trigger.start + ((index + 0.5) / retreatExperiences.length) * (trigger.end - trigger.start);
      scrollToPosition(position);
    }
    activeRef.current = index;
    setActive(index);
  };

  return (
    <section className="screen retreat-section" id="retreat" aria-labelledby="retreat-title" ref={rootRef}>
      <div className="container retreat-inner" data-reveal>
        <div className="section-heading retreat-heading">
          <h2 id="retreat-title">A slower rhythm, from morning coffee to sunset</h2>
          <p>Scroll through the day, or choose a moment. Everything for unhurried days is here, with the village and east Bali waiting beyond.</p>
        </div>
        <div className="retreat-explorer">
          <div className="retreat-media" ref={mediaRef}>
            <div className="retreat-main-photo">
              {retreatExperiences.map((item, index) => (
                <div className={`retreat-photo-layer ${active === index ? 'active' : ''}`} key={item.id} aria-hidden={active !== index}>
                  <Image src={imagePath(item.image)} alt={item.alt} fill sizes="(max-width: 900px) 100vw, 52vw" />
                </div>
              ))}
            </div>
            <div className="retreat-inset-photo">
              {retreatExperiences.map((item, index) => (
                <div className={`retreat-photo-layer ${active === index ? 'active' : ''}`} key={item.id} aria-hidden="true">
                  <Image src={imagePath(item.inset)} alt="" fill sizes="180px" />
                </div>
              ))}
            </div>
          </div>
          <div className="retreat-accordion">
            {retreatExperiences.map((item, index) => {
              const open = active === index;
              return (
                <div className={`retreat-item ${open ? 'open' : ''}`} key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`retreat-${item.id}`}
                      onClick={() => selectExperience(index)}
                    >
                      <span>{item.title}</span>
                      <PlusIcon />
                    </button>
                  </h3>
                  <div className="retreat-answer" id={`retreat-${item.id}`} role="region" aria-hidden={!open}>
                    <div>
                      <p className="retreat-short">{item.short}</p>
                      <p>{item.description}</p>
                      <p className="retreat-detail">{item.detail}</p>
                      {open && <Link href="#enquiry" prefetch={false} className="text-button">Ask about {item.title} <ArrowIcon size={16} /></Link>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
