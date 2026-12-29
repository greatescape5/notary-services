import { Inter, Cinzel } from 'next/font/google';
import { SITE } from '@/lib/site';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

// Used only for the "designed by" credit line in the footer.
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-cinzel',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: `Mobile Notary in ${SITE.city}, ${SITE.state} | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    `Mobile notary in ${SITE.city}, ${SITE.state} — we come to you at home, the office, a hospital, or a public spot. Powers of attorney, real estate, car titles, wills, and more. Book online.`,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE.baseUrl,
    title: `Mobile Notary in ${SITE.city}, ${SITE.state} | ${SITE.name}`,
    description:
      `Mobile & traveling notary serving ${SITE.city} and the surrounding area. We come to you.`,
    siteName: SITE.name,
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${cinzel.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
