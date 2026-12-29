import { site } from '@/site.config';

export function Footer() {
  return (
    <footer className="footer">
      <img src="/RD-White.svg" alt="Recursive Domain" width={1204} height={356} />
      <ul>
        <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
        {site.social.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
      </ul>
      <p>© 2026 {site.name}</p>
    </footer>
  );
}
