'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { galleryItems, imagePath } from '@/data/content';
import { CloseIcon } from './Icons';

const categories = ['All', 'Villas', 'Dining', 'Wellness', 'Views'];

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const filtered = useMemo(() => category === 'All' ? galleryItems : galleryItems.filter((item) => item.category === category), [category]);
  const selectedIndex = selected ? filtered.findIndex((item) => item.image === selected.image) : -1;

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  const open = (item) => {
    setSelected(item);
    dialogRef.current?.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
    setSelected(null);
  };

  const move = (direction) => {
    const next = (selectedIndex + direction + filtered.length) % filtered.length;
    setSelected(filtered[next]);
  };

  const chooseCategory = (value) => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelected(null);
    setCategory(value);
  };

  return (
    <section className="screen gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="container gallery-inner" data-reveal>
        <div className="gallery-heading">
          <h2 id="gallery-title">A closer look at Bella Kita</h2>
          <div className="gallery-filters" aria-label="Filter gallery">
            {categories.map((item) => (
              <button key={item} type="button" className={category === item ? 'active' : ''} onClick={() => chooseCategory(item)} aria-pressed={category === item}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className={`gallery-grid ${filtered.length < 4 ? 'is-short' : ''}`}>
          {filtered.map((item) => (
            <button className="gallery-tile" type="button" key={item.image} onClick={() => open(item)} aria-label={`Open photo: ${item.caption}`}>
              <Image src={imagePath(item.image)} alt={item.caption} fill sizes="(max-width: 600px) 50vw, 25vw" />
              <span>{item.caption}</span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={selected ? selected.caption : 'Gallery photo'}
        onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === dialogRef.current) close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
      >
        {selected && (
          <div className="lightbox-panel">
            <button autoFocus className="icon-button lightbox-close" type="button" onClick={close} aria-label="Close photo"><CloseIcon /></button>
            <div className="lightbox-image">
              <Image key={selected.image} src={imagePath(selected.image)} alt={selected.caption} fill sizes="90vw" />
            </div>
            <div className="lightbox-caption">
              <p>{selected.caption}</p>
              <div>
                <button type="button" className="text-button" onClick={() => move(-1)}>Previous</button>
                <button type="button" className="text-button" onClick={() => move(1)}>Next</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
