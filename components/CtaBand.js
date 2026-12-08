import Link from 'next/link';

// Reusable bottom-of-page call to action, used on interior pages.
export default function CtaBand({
  heading = 'Need a notary?',
  text = "Fill out the form and we'll get back to you — we come to you.",
}) {
  return (
    <section className="cta-band">
      <h2>{heading}</h2>
      <p>{text}</p>
      <div className="cta-row">
        <Link className="btn btn-gold" href="/book">Request a Notary</Link>
      </div>
    </section>
  );
}
