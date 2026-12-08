import { Hanken_Grotesk, Inter, Cinzel } from 'next/font/google';
import { SITE } from '@/lib/site';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import './globals.css';

const head = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-head',
  display: 'swap',
});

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
    `Mobile & traveling notary serving ${SITE.city} and the surrounding area. We come to you — homes, hospitals, offices. Book online or call.`,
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
    <html lang="en" className={`${head.variable} ${sans.variable} ${cinzel.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
