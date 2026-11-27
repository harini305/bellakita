import localFont from 'next/font/local';
import './globals.css';

const openSans = localFont({
  src: [
    { path: './fonts/open-sans-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/open-sans-semibold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-open-sans',
  display: 'swap',
});

const specialElite = localFont({
  src: './fonts/special-elite.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-special-elite',
  display: 'swap',
});

export const metadata = {
  title: 'Bella Kita Mountain Retreat & Spa | Klungkung, Bali',
  description: 'Six unique Joglo-style villas, an infinity pool, dining, yoga and spa in the peaceful hills of Besan, Klungkung, Bali.',
  metadataBase: new URL('https://bellakita-six.vercel.app'),
  openGraph: {
    title: 'Bella Kita Mountain Retreat & Spa',
    description: 'Where every day is beautiful in the hills of Klungkung, Bali.',
    images: ['/images/hero-1.webp'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f3eddf',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${openSans.variable} ${specialElite.variable}`}>
      <body>{children}</body>
    </html>
  );
}
