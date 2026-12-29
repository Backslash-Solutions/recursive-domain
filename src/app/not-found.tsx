import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <article className="essay">
        <h1>There is no page here</h1>
        <p>The address may have changed. The homepage has links to everything on this site.</p>
        <p className="actions"><Link className="button" href="/">Go to the homepage</Link></p>
      </article>
    </main>
  );
}
