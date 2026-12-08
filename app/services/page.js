import { SITE } from '@/lib/site';
import ServicesGrid from '@/components/ServicesGrid';
import CtaBand from '@/components/CtaBand';

export const metadata = {
  title: `Notary Services in ${SITE.city}`,
  description: `The full list of documents and notarizations we handle across the ${SITE.city} area — acknowledgments, powers of attorney, real estate, estate planning, vehicle titles, hospital & bedside visits, and more. We come to you.`,
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-head">
        <div className="frame">
          <p className="eyebrow">What I Offer</p>
          <h1>Services</h1>
          <p className="lead" style={{ margin: '10px 0 0' }}>
            A full list of the documents and notarizations I handle across the{' '}
            {SITE.city} area — all mobile, I come to you. Don&rsquo;t see what you
            need? Just ask.
          </p>
        </div>
      </section>

      <section className="sec sec-greige">
        <div className="frame">
          <ServicesGrid />
        </div>
      </section>

      <CtaBand
        heading="Need one of these notarized?"
        text="Book online in under a minute, or call and we'll come to you."
      />
    </>
  );
}
