import type { Metadata } from 'next';

/* Hidden: see showPhilosophy in src/site.config.ts. Replace the placeholder text before publishing. */
export const metadata: Metadata = { title: 'Philosophy' };

export default function Philosophy() {
  return (
    <main id="main" tabIndex={-1}>
      <article className="essay">
        <h1>Title</h1>
        <p className="opening">Opening line.</p>
        <p>Text.</p>
        <h2>Section heading</h2>
        <p>Text.</p>
      </article>
    </main>
  );
}
