import Link from 'next/link';
import { SITE, telHref } from '@/lib/site';
import { SERVICE_AREAS } from '@/lib/serviceAreas';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="frame">
        <div className="foot-grid">
          <div>
            <p className="brandline"><b>{SITE.name}</b></p>
            <p style={{ marginTop: 8 }}>
              {SITE.city}, {SITE.state}
              <br />
              {SITE.hours}
            </p>
            <p style={{ marginTop: 8 }}>
              <a href={telHref}>{SITE.phone}</a>
              {' · '}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
            <p style={{ marginTop: 8, fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>
              WA Notary Commission #{SITE.commission}
              <br />
              Expires {SITE.commissionExpires}
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              <li><Link href="/mobile-notary">Mobile Notary</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/service-area">Service Areas</Link></li>
              <li><Link href="/book">Book a Notary</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>

          <div>
            <h4>Service areas</h4>
            <ul>
              {SERVICE_AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/service-area/${a.slug}`}>{a.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="disc">
          A notary public is not an attorney and cannot give legal advice or
          accept fees for legal advice. © {SITE.name}. Final wording to be confirmed.
        </p>
      </div>
    </footer>
  );
}
