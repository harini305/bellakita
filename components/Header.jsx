'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CloseIcon, WhatsAppIcon } from './Icons';
import { email, phoneDisplay, phoneInternational, whatsappNumber } from '@/data/content';

const navigation = [
  { href: '#story', label: 'Our story', id: 'story' },
  { href: '#villas', label: 'Villas', id: 'villas' },
  { href: '#retreat', label: 'Dining & wellness', id: 'retreat' },
  { href: '#gallery', label: 'Gallery', id: 'gallery' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [atClosing, setAtClosing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const closing = document.getElementById('enquiry');
      setScrolled(y > 24);
      setAtClosing(closing ? closing.getBoundingClientRect().top < window.innerHeight * 0.38 : false);
      let current = '';
      navigation.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 180) current = id;
      });
      setActive(current);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      history.scrollRestoration = previousRestoration;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    dialogRef.current?.close();
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${atClosing ? 'is-hidden' : ''}`}>
        <Link href="#top" prefetch={false} className="brand" aria-label="Bella Kita home">
          <Image src="/images/logo.png" width={440} height={329} priority alt="Bella Kita Mountain Retreat and Spa" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.id} href={item.href} prefetch={false} className={active === item.id ? 'active' : ''}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="#enquiry" prefetch={false} className="button button-small header-cta">Plan your stay</Link>
        <button className="menu-toggle" type="button" onClick={openMenu} aria-label="Open menu" aria-expanded={menuOpen}>
          <span />
          <span />
        </button>
      </header>

      <dialog
        ref={dialogRef}
        className="menu-dialog"
        aria-label="Site menu"
        onClose={() => setMenuOpen(false)}
        onClick={(event) => { if (event.target === dialogRef.current) closeMenu(); }}
      >
        <div className="menu-panel">
          <div className="menu-top">
            <Image src="/images/logo.png" width={440} height={329} alt="Bella Kita" />
            <button type="button" className="icon-button" onClick={closeMenu} aria-label="Close menu"><CloseIcon /></button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link key={item.id} href={item.href} prefetch={false} onClick={closeMenu}>{item.label}</Link>
            ))}
            <Link href="#enquiry" prefetch={false} onClick={closeMenu}>Plan your stay</Link>
          </nav>
          <div className="menu-contact">
            <a href={`tel:${phoneInternational}`}>{phoneDisplay}</a>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
      </dialog>

      <a
        className={`whatsapp-float ${atClosing ? 'is-hidden' : ''}`}
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Bella Kita, I would like to enquire about a stay.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Enquire with Bella Kita on WhatsApp"
      >
        <WhatsAppIcon size={25} />
      </a>
    </>
  );
}
