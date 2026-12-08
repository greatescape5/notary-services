import { SITE } from '@/lib/site';
import { SERVICE_AREAS } from '@/lib/serviceAreas';
import { NOTARY_SERVICES } from '@/lib/notaryServices';

export default function sitemap() {
  const routes = ['', '/mobile-notary', '/services', '/service-area', '/about', '/book'];
  const townRoutes = SERVICE_AREAS.map((a) => `/service-area/${a.slug}`);
  const serviceRoutes = NOTARY_SERVICES.map((s) => `/services/${s.slug}`);
  const now = new Date();
  return [...routes, ...townRoutes, ...serviceRoutes].map((path) => ({
    url: `${SITE.baseUrl}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
