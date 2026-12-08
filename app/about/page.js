import Image from 'next/image';
import { SITE } from '@/lib/site';
import Check from '@/components/Check';
import CtaBand from '@/components/CtaBand';

export const metadata = {
  title: 'About',
  description: `Meet ${SITE.notaryName}, your ${SITE.city}-area mobile notary. Commissioned in Washington State, bonded & insured, with a background in legal document drafting. Evenings, weekends & Sundays.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="frame">
          <p className="eyebrow">About</p>
          <h1>About {SITE.name}</h1>
          <p className="lead" style={{ margin: '10px 0 0' }}>
            A friendly, professional mobile notary serving {SITE.city} and the
            surrounding area — bringing convenient, reliable notarization to you.
          </p>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="frame split">
          <div className="content">
            <h2>Your notary</h2>
            <p>
              Hi, I&rsquo;m <strong>{SITE.notaryName}</strong>, the notary behind{' '}
              {SITE.name}. I started offering mobile notary services as a way to be
              more active and supportive within my community. I understand how
              challenging it can be to navigate important and often complex
              documents. With a background in legal document drafting, I bring a
              keen eye for detail and a commitment to providing accurate, efficient,
              and professional notarization services.
            </p>
            <p>
              I prioritize being available during evenings and weekends, including
              Sundays, to accommodate busy schedules and urgent situations. Because
              life doesn&rsquo;t always happen during business hours, you can count
              on having a reliable notary just a phone call away.
            </p>
            <p>
              Thank you for trusting {SITE.name} with your notarial needs. I look
              forward to serving you and helping make the notarization process as
              convenient and stress-free as possible.
            </p>
          </div>
          <div className="content">
            <div className="about-photo">
              <Image
                src="/about-malea.jpg"
                alt={`${SITE.notaryName}, mobile notary in the ${SITE.city} area, with her family and dogs`}
                fill
                sizes="(max-width: 780px) 100vw, 420px"
              />
            </div>
            <div className="infocard" style={{ marginTop: 18 }}>
              <h3>Credentials &amp; trust</h3>
              <ul className="tick-list">
                <li><Check />Commissioned notary public in Washington State</li>
                <li><Check />Bonded &amp; insured</li>
                {/* Add these only when confirmed true:
                <li><Check />NNA trained &amp; background screened</li>
                <li><Check />E&amp;O insured</li> */}
              </ul>
              <p style={{ fontSize: 13, color: '#8a8073', marginTop: 12, marginBottom: 0 }}>
                WA Notary Commission #{SITE.commission} · Expires {SITE.commissionExpires}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-greige">
        <div className="frame">
          <div className="content" style={{ maxWidth: 760, margin: '0 auto' }}>
            <h2>What you can expect</h2>
            <ul className="tick-list">
              <li><Check />On-time arrival and clear, up-front pricing</li>
              <li><Check />Careful attention to detail and Washington State requirements</li>
              <li><Check />Respect for your time, privacy, and situation</li>
              <li><Check />Evening &amp; weekend availability by appointment</li>
            </ul>
            <div className="disclaimer-note" style={{ marginTop: 18 }}>
              <strong>Please note:</strong> a notary public is not an attorney and
              cannot give legal advice or help you choose or prepare a document.
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Let's get your document notarized"
        text={`Serving ${SITE.city} and nearby. Book online or call — we'll come to you.`}
      />
    </>
  );
}
