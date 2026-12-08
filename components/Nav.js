import Link from 'next/link';
import { SITE } from '@/lib/site';
import Seal from './Seal';

export default function Nav() {
  return (
    <header className="nav">
      <div className="navin">
        <Link href="/" className="brand">
          <Seal />
          <span className="wm">
            <b>{SITE.shortName}</b>
            <span>{SITE.tagline}</span>
          </span>
        </Link>
        <nav className="navlinks">
          <Link href="/mobile-notary">Mobile Notary</Link>
          <Link href="/services">Services</Link>
          <Link href="/service-area">Service Areas</Link>
          <Link href="/about">About</Link>
          <Link className="callpill" href="/book">Book a Notary</Link>
        </nav>
      </div>
    </header>
  );
}
