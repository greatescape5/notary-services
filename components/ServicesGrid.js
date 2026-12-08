import { NOTARY_SERVICES } from '@/lib/notaryServices';

// Numbered-card grid of services (title + large faint number + description).
// Pass `items` to render a specific subset; defaults to the full list.
export default function ServicesGrid({ items }) {
  const list = items && items.length ? items : NOTARY_SERVICES;
  return (
    <div className="services-grid">
      {list.map((s, i) => (
        <div className="svc-item" key={s.title}>
          <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
        </div>
      ))}
    </div>
  );
}
