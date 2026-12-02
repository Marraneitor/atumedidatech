import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/config';
import { DICTS } from '@/lib/i18n';
import VisitBeacon from '@/components/VisitBeacon';
import { LEGAL } from '@/lib/legal';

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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}/#negocio`,
  name: 'A TU MEDIDA TECH',
  legalName: LEGAL.holder,
  taxID: LEGAL.rfc,
  founder: { '@type': 'Person', name: LEGAL.holder },
  url: SITE.url,
  email: LEGAL.email,
  logo: `${SITE.url}/assets/img/logo-512.png`,
  image: `${SITE.url}/assets/img/og-image.png`,
  telephone: LEGAL.phone,
  areaServed: 'Worldwide',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${LEGAL.address.street}, ${LEGAL.address.colony}`,
    addressLocality: LEGAL.address.city,
    addressRegion: LEGAL.address.state,
    postalCode: LEGAL.address.zip,
    addressCountry: LEGAL.address.countryCode,
  },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer service', telephone: LEGAL.phone, email: LEGAL.email, availableLanguage: ['es', 'en', 'pt'] },
    { '@type': 'ContactPoint', contactType: 'sales', telephone: LEGAL.whatsapp, availableLanguage: ['es', 'en', 'pt'] },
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
