import { SITE } from '@/lib/config';
import type { Marca } from '@/lib/marcas';
import LegalInfo from './LegalInfo';
import { Logo, WhatsAppIcon } from './ui';

const L = SITE.legal;
const eyebrow = 'font-mono text-[11px] tracking-[.08em] text-dim uppercase';

export const marcaJsonLd = (m: Marca) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}${m.path}#marca`,
  name: m.name,
  url: `${SITE.url}${m.path}`,
  ...(m.phoneDisplay ? { telephone: `+${m.whatsapp}` } : {}),
  address: { '@type': 'PostalAddress', addressLocality: m.city, addressRegion: m.region, addressCountry: 'MX' },
  sameAs: [m.site, m.facebook, m.instagram].filter(Boolean),
  parentOrganization: { '@id': `${SITE.url}/#negocio` },
});

/* Página sencilla de una marca: titular, contacto y enlaces legales. Pública y sin sesión. */
export default function MarcaPage({ m }: { m: Marca }) {
  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="/" aria-label="A TU MEDIDA TECH, ir al inicio">
            <Logo />
          </a>
          <a href="/" className="text-sm text-muted transition hover:text-ink">Volver al inicio</a>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <p className={eyebrow}>Marcas</p>
        <h1 className="mt-4 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.022em] text-balance sm:text-5xl">{m.name}</h1>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted text-pretty">{m.tagline}</p>
        <p className="mt-6 max-w-[65ch] text-sm leading-relaxed text-dim text-pretty">
          {m.name} es una marca de {L.holder} ({L.brand}), RFC {L.rfc}.
        </p>
        <dl className="surface mt-10 grid gap-5 rounded-3xl p-6 text-[15px] sm:grid-cols-2 sm:p-7">
          <div>
            <dt className={eyebrow}>WhatsApp y teléfono</dt>
            <dd className="mt-1.5 text-ink">
              {m.phoneDisplay ? (
                <a href={`https://wa.me/${m.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                  <WhatsAppIcon className="size-4 text-wa" />
                  {m.phoneDisplay}
                </a>
              ) : (
                'Por confirmar'
              )}
            </dd>
          </div>
          <div>
            <dt className={eyebrow}>Zona</dt>
            <dd className="mt-1.5 text-ink">{m.city}, {m.region}</dd>
          </div>
          {m.site && (
            <div>
              <dt className={eyebrow}>Sitio web</dt>
              <dd className="mt-1.5">
                <a href={m.site} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
                  {m.site.replace(/^https?:\/\/(www\.)?/, '')}
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt className={eyebrow}>Correo</dt>
            <dd className="mt-1.5">
              <a href={`mailto:${SITE.contact.email}`} className="text-ink underline-offset-4 hover:underline">{SITE.contact.email}</a>
            </dd>
          </div>
        </dl>
      </main>
      <footer className="border-t border-line pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-4xl px-5 pt-8 sm:px-8">
          <LegalInfo />
          <p className="mt-8 border-t border-line pt-8 text-xs text-dim">© {new Date().getFullYear()} {m.name} · {L.brand}. Todos los derechos reservados.</p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(marcaJsonLd(m)) }} />
    </div>
  );
}
