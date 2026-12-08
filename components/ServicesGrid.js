import Link from 'next/link';
import { SITE } from '@/lib/site';
import { NOTARY_SERVICES } from '@/lib/notaryServices';

// Clickable grid of service cards. Each links to its own
// /services/[slug] page ("{Service} in Spokane, WA").
// Pass `items` to render a specific subset; defaults to the full list.
export default function ServicesGrid({ items }) {
  const list = items && items.length ? items : NOTARY_SERVICES;
  return (
    <div className="services-grid">
      {list.map((s) => (
        <Link className="svc-item" key={s.title} href={`/services/${s.slug}`}>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
          <span className="svc-more">
            {s.title} in {SITE.city}, {SITE.state} →
          </span>
        </Link>
      ))}
    </div>
  );
}
