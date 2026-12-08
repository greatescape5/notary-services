import Link from 'next/link';
import { FEATURED_SERVICES } from '@/lib/notaryServices';
import ServicesGrid from './ServicesGrid';

// Homepage "Services" section: a curated six, with a link to the full list.
export default function ServicesSection() {
  return (
    <section className="sec sec-greige services-section">
      <div className="frame">
        <p className="eyebrow">What I Offer</p>
        <h2 className="services-title">Services</h2>
        <div className="svc-divider" />
        <ServicesGrid items={FEATURED_SERVICES} />
        <div style={{ marginTop: 30 }}>
          <Link className="btn btn-dark" href="/services">View all services</Link>
        </div>
      </div>
    </section>
  );
}
