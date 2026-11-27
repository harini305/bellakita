'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { villas, whatsappNumber, email, phoneDisplay, phoneInternational, address } from '@/data/content';
import { ArrowIcon, WhatsAppIcon } from './Icons';

const initialForm = {
  name: '',
  email: '',
  arrival: '',
  departure: '',
  adults: '2',
  children: '0',
  villa: 'No preference',
  message: '',
};

export default function Enquiry() {
  const [form, setForm] = useState(initialForm);
  const [today, setToday] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split('T')[0];
    setToday(localDate);
    const chooseVilla = (event) => setForm((current) => ({ ...current, villa: event.detail }));
    window.addEventListener('bella:villa', chooseVilla);
    return () => window.removeEventListener('bella:villa', chooseVilla);
  }, []);

  const update = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
    setStatus('');
  };

  const submit = (event) => {
    event.preventDefault();
    setStatus('');
    if (form.arrival && form.arrival < today) {
      setError('Please choose an arrival date that is today or later.');
      return;
    }
    if (form.departure <= form.arrival) {
      setError('Departure must be after your arrival date.');
      return;
    }
    const message = [
      'Hello Bella Kita, I would like to enquire about a stay.',
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Arrival: ${form.arrival}`,
      `Departure: ${form.departure}`,
      `Adults: ${form.adults}`,
      `Children: ${form.children}`,
      `Villa: ${form.villa}`,
      form.message ? `Notes: ${form.message}` : '',
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(url, '_blank');
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setStatus('Your enquiry is ready in WhatsApp. Review it there and press send.');
    } else {
      window.location.assign(url);
    }
  };

  return (
    <section className="enquiry-section" id="enquiry" aria-labelledby="enquiry-title">
      <div className="container enquiry-inner" data-reveal>
        <div className="enquiry-details">
          <div>
            <h2 id="enquiry-title">Let’s plan your time in the hills</h2>
            <p>Tell us when you would like to come and which villa caught your eye. The Bella Kita team will respond to your enquiry directly.</p>
          </div>
          <div className="contact-list">
            <a href={`tel:${phoneInternational}`}>{phoneDisplay}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <address>{address}</address>
          </div>
          <div className="arrival-note">
            <span>Check-in <strong>14:00</strong></span>
            <span>Check-out <strong>12:00</strong></span>
          </div>
          <div className="enquiry-photo">
            <Image src="/images/hero-5.webp" alt="Timber terrace overlooking the green Bella Kita valley" fill sizes="(max-width: 900px) 100vw, 36vw" />
          </div>
        </div>

        <form className="enquiry-form" onSubmit={submit}>
          <div className="form-heading">
            <h3>Stay enquiry</h3>
            <p>No payment is taken here.</p>
          </div>
          <div className="form-grid">
            <label>
              <span>Full name</span>
              <input name="name" value={form.name} onChange={update} autoComplete="name" required placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" value={form.email} onChange={update} autoComplete="email" required placeholder="you@example.com" />
            </label>
            <label>
              <span>Arrival</span>
              <input type="date" name="arrival" value={form.arrival} onChange={update} min={today} required />
            </label>
            <label>
              <span>Departure</span>
              <input type="date" name="departure" value={form.departure} onChange={update} min={form.arrival || today} required />
            </label>
            <label>
              <span>Adults</span>
              <input type="number" name="adults" value={form.adults} onChange={update} min="1" required />
            </label>
            <label>
              <span>Children</span>
              <input type="number" name="children" value={form.children} onChange={update} min="0" required />
            </label>
            <label className="form-wide">
              <span>Villa preference</span>
              <select name="villa" value={form.villa} onChange={update}>
                <option>No preference</option>
                {villas.map((villa) => <option key={villa.id}>{villa.name}</option>)}
              </select>
            </label>
            <label className="form-wide">
              <span>Anything else we should know?</span>
              <textarea name="message" value={form.message} onChange={update} rows="2" placeholder="Transfers, children’s ages, experiences or other questions" />
            </label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="button button-dark form-submit">Compose WhatsApp enquiry <WhatsAppIcon size={19} /></button>
          <p className="form-note">This opens WhatsApp with your details. Nothing is sent until you review it and press send.</p>
          {status && <p className="form-status" role="status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
