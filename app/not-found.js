import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>This path has wandered into the jungle.</h1>
      <p>The page you are looking for is not here.</p>
      <Link href="/" prefetch={false} className="button button-dark">Return to Bella Kita</Link>
    </main>
  );
}
