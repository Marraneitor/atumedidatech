import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/config';
import { DICTS } from '@/lib/i18n';
import VisitBeacon from '@/components/VisitBeacon';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-jakarta', display: 'swap' });

const t = DICTS.es;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: t.meta.title,
  description: t.meta.desc,
  alternates: {
    canonical: '/',
    languages: { es: '/?lang=es', en: '/?lang=en', pt: '/?lang=pt', 'x-default': '/' },
  },
  icons: { icon: '/assets/img/logo-mark.svg', apple: '/assets/img/logo-512.png' },
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: 'A TU MEDIDA TECH',
    title: t.meta.title,
    description: t.meta.desc,
    locale: 'es_MX',
    alternateLocale: ['en_US', 'pt_BR'],
    images: [{ url: '/assets/img/og-image.png', width: 1200, height: 630, alt: 'A TU MEDIDA TECH' }],
  },
  twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.desc, images: ['/assets/img/og-image.png'] },
};

export const viewport: Viewport = {
  themeColor: '#05070d',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const L = SITE.legal;
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}/#negocio`,
  name: 'A TU MEDIDA TECH',
  legalName: L.holder,
  taxID: L.rfc,
  url: SITE.url,
  logo: `${SITE.url}/assets/img/logo-512.png`,
  image: `${SITE.url}/assets/img/og-image.png`,
  telephone: SITE.contact.phoneDisplay,
  email: SITE.contact.email,
  areaServed: 'Worldwide',
  address: {
    '@type': 'PostalAddress',
    streetAddress: L.street,
    addressLocality: L.city,
    addressRegion: L.region,
    postalCode: L.postalCode,
    addressCountry: 'MX',
  },
  contactPoint: [
    { '@type': 'ContactPoint', telephone: SITE.contact.phoneDisplay, contactType: 'customer service', availableLanguage: ['es', 'en', 'pt'] },
    { '@type': 'ContactPoint', telephone: SITE.contact.waDisplay, contactType: 'sales', description: 'WhatsApp' },
  ],
  sameAs: [SITE.contact.facebook],
  priceRange: 'MXN 1500+',
  knowsLanguage: ['es', 'en', 'pt'],
  makesOffer: [
    'Páginas web a medida',
    'Comerciales y producción audiovisual',
    'Menús QR y tarjetas NFC',
    'Sistemas POS (punto de venta)',
    'Sistemas CRM',
  ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <VisitBeacon />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
