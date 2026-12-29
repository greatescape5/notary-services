import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { NOTARY_SERVICES, getService } from '@/lib/notaryServices';
import Check from '@/components/Check';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { localBusinessSchema, breadcrumbSchema } from '@/lib/seo';

export function generateStaticParams() {
  return NOTARY_SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const svc = getService(params.slug);
  if (!svc) return {};
  return {
    title: svc.metaTitle || `${svc.title} in ${SITE.city}, ${SITE.state}`,
    description:
      svc.metaDesc ||
      (svc.desc.length > 155 ? `${svc.desc.slice(0, 152)}…` : svc.desc),
    alternates: { canonical: `/services/${svc.slug}` },
  };
}

export default function ServiceDetailPage({ params }) {
  const svc = getService(params.slug);
  if (!svc) notFound();

  // Prefer related (same-cluster) services for internal linking; fall back to all.
  const related = svc.relatedSlugs.length
    ? svc.relatedSlugs.map(getService).filter(Boolean)
    : NOTARY_SERVICES.filter((s) => s.slug !== svc.slug);
  const others = related.slice(0, 6);
  const crumbs = breadcrumbSchema([
    { name: 'Home', url: SITE.baseUrl },
    { name: 'Services', url: `${SITE.baseUrl}/services` },
    { name: svc.title, url: `${SITE.baseUrl}/services/${svc.slug}` },
  ]);

  return (
    <>
      <JsonLd data={localBusinessSchema([SITE.city])} />
      <JsonLd data={crumbs} />

      <section className="page-head">
        <div className="frame">
          <p className="eyebrow">
            <Link href="/services" className="crumb-link">Services</Link> · Mobile Notary
          </p>
          <h1>{svc.title} in {SITE.city}, {SITE.state}</h1>
          <div className="head-cta">
            <Link className="btn btn-gold" href="/book">Request a Notary</Link>
            <Link className="btn btn-outline" href="/services">All Services</Link>
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="frame split">
          <div className="content">
            <p>{svc.desc}</p>
            <p>
              {SITE.name} is a fully mobile notary — we come to you anywhere in the{' '}
              {SITE.city} area, including {SITE.areas.slice(0, 5).join(', ')}, and
              nearby. Evenings and weekends are available by appointment, and we
              confirm any travel fee up front.
            </p>
          </div>
          <div className="content">
            <div className="infocard">
              <h3>What we help with</h3>
              {svc.uses.length > 0 ? (
                <ul className="tick-list">
                  {svc.uses.map((u) => (
                    <li key={u}><Check />{u}</li>
                  ))}
                </ul>
              ) : (
                <p>
                  From a single signature to a full document package — if
                  you&rsquo;re not sure whether we can help, just ask.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-greige">
        <div className="frame">
          <div className="content" style={{ maxWidth: 760, margin: '0 auto' }}>
            <h2>What to bring to your {SITE.city} appointment</h2>
            <ul className="tick-list">
              <li><Check />The completed document(s) — don&rsquo;t sign until we&rsquo;re together</li>
              <li><Check />A valid, unexpired government-issued photo ID for each signer</li>
              <li><Check />Any witnesses your document requires</li>
            </ul>
            <div className="disclaimer-note" style={{ marginTop: 16 }}>
              A notary public is not an attorney and cannot give legal advice or
              help you choose or prepare a document. We verify identity and witness
              signatures.
            </div>
          </div>
        </div>
      </section>

      {svc.faq && svc.faq.length > 0 && (
        <section className="sec sec-white">
          <div className="frame">
            <div className="content" style={{ maxWidth: 760, margin: '0 auto' }}>
              <h2>Frequently asked questions</h2>
              <Faq items={svc.faq} />
            </div>
          </div>
        </section>
      )}

      <section className="sec sec-sand">
        <div className="frame">
          <div className="content" style={{ maxWidth: 820, margin: '0 auto' }}>
            <h2>Other services</h2>
            <p>
              {others.map((s, i, arr) => (
                <span key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="inline-call">{s.title}</Link>
                  {i < arr.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
            <p style={{ marginTop: 10 }}>
              <Link href="/services" className="inline-call">See all services →</Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        heading={`Need a mobile notary in ${SITE.city}?`}
        text="Fill out the form and we'll come to you — evenings and weekends included."
      />
    </>
  );
}
