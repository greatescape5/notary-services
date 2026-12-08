import { NOTARY_SERVICES } from '@/lib/notaryServices';

// "What I Offer / Services" — numbered card grid (title + large faint number +
// description), styled to match the reference layout.
export default function ServicesSection() {
  return (
    <section className="sec sec-greige services-section">
      <div className="frame">
        <p className="eyebrow">What I Offer</p>
        <h2 className="services-title">Services</h2>
        <div className="svc-divider" />
        <div className="services-grid">
          {NOTARY_SERVICES.map((s, i) => (
            <div className="svc-item" key={s.title}>
              <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
