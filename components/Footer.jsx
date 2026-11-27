import Link from 'next/link';
import { address, email } from '@/data/content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Link href="#top" prefetch={false} className="footer-brand">Bella Kita</Link>
        <p>{address}</p>
        <nav aria-label="Footer navigation">
          <Link href="#villas" prefetch={false}>Villas</Link>
          <Link href="#retreat" prefetch={false}>Dining & wellness</Link>
          <Link href="#gallery" prefetch={false}>Gallery</Link>
          <Link href="#enquiry" prefetch={false}>Contact</Link>
        </nav>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} Bella Kita Mountain Retreat & Spa</span>
        <div>
          <a href={`mailto:${email}`}>Email</a>
          <a href="https://www.instagram.com/bellakitabali/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.tripadvisor.in/Hotel_Review-g1953908-d12357420-Reviews-Bella_Kita_Mountain_Retreat_Spa-Klungkung_Bali.html" target="_blank" rel="noreferrer">Tripadvisor</a>
        </div>
      </div>
    </footer>
  );
}
