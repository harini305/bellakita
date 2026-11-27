'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { retreatExperiences, imagePath } from '@/data/content';
import { ArrowIcon, PlusIcon } from './Icons';

export default function RetreatExplorer() {
  const [active, setActive] = useState(0);
  const mediaRef = useRef(null);
  const experience = retreatExperiences[active];

  useGSAP(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    gsap.fromTo('.retreat-photo', { opacity: 0.25 }, { opacity: 1, duration: 0.55, ease: 'sine.inOut', stagger: 0.06 });
  }, { scope: mediaRef, dependencies: [active] });

  return (
    <section className="screen retreat-section" id="retreat" aria-labelledby="retreat-title">
      <div className="container retreat-inner" data-reveal>
        <div className="section-heading retreat-heading">
          <h2 id="retreat-title">A slower rhythm, from morning coffee to sunset</h2>
          <p>Everything for unhurried days is here, with the village and east Bali waiting beyond.</p>
        </div>
        <div className="retreat-explorer">
          <div className="retreat-media" ref={mediaRef}>
            <div className="retreat-main-photo">
              <Image
                key={experience.image}
                className="retreat-photo"
                src={imagePath(experience.image)}
                alt={experience.alt}
                fill
                sizes="(max-width: 900px) 100vw, 52vw"
              />
            </div>
            <div className="retreat-inset-photo">
              <Image
                key={experience.inset}
                className="retreat-photo"
                src={imagePath(experience.inset)}
                alt=""
                fill
                sizes="180px"
              />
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
                      onClick={() => setActive(index)}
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
