'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/site.config';

export function Masthead() {
  const essay = usePathname().startsWith('/philosophy');
  return (
    <header className="masthead">
      <Link className="logo" href="/">
        <img src="/RD-White.svg" alt="Recursive Domain, home" width={1204} height={356} />
      </Link>
      <nav aria-label="Main">
        <ul>
          <li><Link href="/#approach">Approach</Link></li>
          {site.showPhilosophy && <li><Link href="/philosophy/" aria-current={essay ? 'page' : undefined}>Philosophy</Link></li>}
          <li><Link href="/#contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
