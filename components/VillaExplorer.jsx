'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { villas, imagePath } from '@/data/content';
import { ArrowIcon, CloseIcon } from './Icons';

export default function VillaExplorer() {
  const [villaIndex, setVillaIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const tabRefs = useRef([]);
  const mediaRef = useRef(null);
  const termsRef = useRef(null);
  const villa = villas[villaIndex];

  useEffect(() => setImageIndex(0), [villaIndex]);

  useGSAP(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    gsap.fromTo('.villa-main-image', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'sine.inOut' });
  }, { scope: mediaRef, dependencies: [villaIndex, imageIndex] });

  const onTabKeyDown = (event, index) => {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % villas.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + villas.length) % villas.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = villas.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setVillaIndex(next);
    tabRefs.current[next]?.focus();
  };

  const enquire = () => {
    window.dispatchEvent(new CustomEvent('bella:villa', { detail: villa.name }));
  };

  return (
    <section className="screen villas-section" id="villas" aria-labelledby="villas-title">
      <div className="container villas-inner" data-reveal>
        <div className="section-heading villas-heading">
          <h2 id="villas-title">Find your villa in the hills</h2>
          <div>
            <p>Each Joglo-style villa has its own character, a private deck, a kitchenette and a semi-outdoor bathroom.</p>
            <button type="button" className="text-button" onClick={() => termsRef.current?.showModal()}>Rates & stay information <ArrowIcon size={16} /></button>
          </div>
        </div>

        <div className="villa-explorer">
          <div className="villa-tabs" role="tablist" aria-label="Choose a villa" aria-orientation="vertical">
            {villas.map((item, index) => (
              <button
                key={item.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={villaIndex === index}
                aria-controls="villa-panel"
                tabIndex={villaIndex === index ? 0 : -1}
                className={villaIndex === index ? 'active' : ''}
                onClick={() => setVillaIndex(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <span>{item.name}</span>
                <span>{item.type}</span>
              </button>
            ))}
          </div>

          <div className="villa-media" ref={mediaRef}>
            <div className="villa-main-frame">
              <Image
                key={`${villa.id}-${imageIndex}`}
                className="villa-main-image"
                src={imagePath(villa.images[imageIndex])}
                alt={`${villa.alt} — view ${imageIndex + 1}`}
                fill
                sizes="(max-width: 900px) 100vw, 44vw"
              />
              <span className="villa-image-label">{villa.name}</span>
            </div>
            <div className="villa-thumbnails" aria-label={`${villa.name} photos`}>
              {villa.images.map((image, index) => (
                <button
                  type="button"
                  key={image}
                  className={imageIndex === index ? 'active' : ''}
                  onClick={() => setImageIndex(index)}
                  aria-label={`Show ${villa.name} photo ${index + 1}`}
                  aria-pressed={imageIndex === index}
                >
                  <Image src={imagePath(image)} alt="" width={150} height={100} sizes="100px" />
                </button>
              ))}
            </div>
          </div>

          <div className="villa-details" id="villa-panel" role="tabpanel" aria-labelledby={`tab-${villa.id}`}>
            <div>
              <h3>{villa.name}</h3>
              <p className="villa-type">{villa.type}</p>
            </div>
            <p className="villa-description">{villa.description}</p>
            <ul>
              {villa.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <div className="villa-rate"><strong>{villa.rate}</strong><span>per night</span></div>
            <Link href="#enquiry" prefetch={false} className="button button-dark" onClick={enquire}>Enquire about this villa <ArrowIcon /></Link>
          </div>
        </div>
        <p className="rate-note">Rates include a breakfast voucher and are subject to 15% government tax and service.</p>
      </div>

      <dialog ref={termsRef} className="terms-dialog" onClick={(event) => { if (event.target === termsRef.current) termsRef.current.close(); }}>
        <div className="terms-panel">
          <button className="icon-button dialog-close" type="button" onClick={() => termsRef.current?.close()} aria-label="Close stay information"><CloseIcon /></button>
          <h2>Rates & stay information</h2>
          <div className="terms-grid">
            <div>
              <h3>Your stay</h3>
              <p>Check-in is 14:00 and check-out is 12:00. Rates include one breakfast voucher per villa per night for The Monkey Bar at Bella Vista Restaurant.</p>
              <p>All rates are subject to 15% government tax and service. Twin beds are available.</p>
            </div>
            <div>
              <h3>Additional guests</h3>
              <p>Extra adult: IDR 500.000 per night. Child aged 2–15: IDR 200.000 per night. Cot hire: IDR 300.000 per stay.</p>
              <p>A two-bedroom Joglo villa is IDR 3.800.000 per night for four adults.</p>
            </div>
            <div>
              <h3>Reservations</h3>
              <p>A 20% deposit confirms a reservation, with the balance due on arrival. The deposit is non-refundable for no-shows or cancellation within 14 days of arrival.</p>
              <p>Earlier cancellations are refunded minus bank charges and a 20% administration fee.</p>
            </div>
            <div>
              <h3>Good to know</h3>
              <p>Reception accepts cash payments. There are no ATM facilities within the retreat or immediate village.</p>
              <p>The pool is unfenced; children must be supervised. Take care around wet areas, stairs and uneven surfaces.</p>
            </div>
          </div>
          <Link href="#enquiry" prefetch={false} className="button button-dark" onClick={() => termsRef.current?.close()}>Continue to enquiry <ArrowIcon /></Link>
        </div>
      </dialog>
    </section>
  );
}
