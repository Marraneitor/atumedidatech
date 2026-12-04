import type { Metadata } from 'next';
import { SITE } from '@/lib/config';
import { BURGER as B, MENU } from '@/lib/srysraburger';
import LegalInfo from '@/components/LegalInfo';
import { FacebookIcon, Icon, InstagramIcon, Logo, WhatsAppIcon } from '@/components/ui';

const L = SITE.legal;
const DESC = `${B.name}: ${B.tagline}. Marca de ${L.holder} (${L.brand}). Pedidos por WhatsApp al ${B.waDisplay}.`;

export const metadata: Metadata = {
  title: `${B.name} · Hamburguesas en Minatitlán, Veracruz`,
  description: DESC,
  alternates: { canonical: B.path },
  openGraph: { type: 'website', url: `${SITE.url}${B.path}`, siteName: 'A TU MEDIDA TECH', title: B.name, description: DESC, locale: 'es_MX' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': `${SITE.url}${B.path}#restaurante`,
  name: B.name,
  url: `${SITE.url}${B.path}`,
  servesCuisine: 'Hamburguesas',
  telephone: B.phoneLink,
  address: { '@type': 'PostalAddress', addressLocality: B.city, addressRegion: B.region, addressCountry: 'MX' },
  sameAs: [B.facebook, B.instagram],
  parentOrganization: { '@id': `${SITE.url}/#negocio` },
};

const eyebrow = 'font-mono text-[11px] tracking-[.08em] text-dim uppercase';
const h2 = 'mt-3 font-display text-3xl leading-[1.08] font-bold tracking-[-0.022em] text-balance sm:text-4xl';
const pill =
  'inline-flex h-12 items-center gap-2.5 rounded-full border border-line bg-white/[.04] px-5 text-sm font-semibold text-ink transition hover:border-white/25 hover:bg-white/[.08]';

export default function SrYSraBurger() {
  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="/" aria-label="A TU MEDIDA TECH, ir al inicio">
            <Logo />
          </a>
          <a href="/#portafolio" className="text-sm text-muted transition hover:text-ink">Volver al portafolio</a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Portada */}
        <section className="py-14 sm:py-20" aria-labelledby="titulo">
          <p className={eyebrow}>Nuestras marcas · Restaurante</p>
          <h1 id="titulo" className="mt-4 font-display text-5xl leading-[1.04] font-extrabold tracking-[-0.022em] text-balance sm:text-7xl">
            {B.name}
          </h1>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted text-pretty sm:text-xl">{B.tagline}</p>
          <p className="mt-6 max-w-[65ch] text-sm leading-relaxed text-dim text-pretty">
            {B.name} es una marca de {L.holder} ({L.brand}), RFC {L.rfc}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${B.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-wa px-6 text-sm font-semibold text-[#03200f] transition hover:brightness-110"
            >
              <WhatsAppIcon />
              Pedir por WhatsApp
            </a>
            <a href="#menu" className={pill}>
              Ver menú
              <Icon name="arrow" className="size-4 text-accent" />
            </a>
          </div>
        </section>

        {/* Menú */}
        <section id="menu" className="scroll-mt-8 border-t border-line py-14 sm:py-20" aria-labelledby="menu-titulo">
          <p className={eyebrow}>Menú</p>
          <h2 id="menu-titulo" className={h2}>Menú</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {MENU.map((cat) => (
              <article key={cat.id} id={cat.id} className="surface rounded-3xl p-6 sm:p-7" aria-labelledby={`${cat.id}-t`}>
                <h3 id={`${cat.id}-t`} className="font-display text-xl font-bold tracking-[-0.012em]">{cat.title}</h3>
                <ul className="mt-5 divide-y divide-line">
                  {cat.items.map((it, i) =>
                    it.name ? (
                      <li key={i} className="flex items-start justify-between gap-4 py-4">
                        <div>
                          <p className="font-semibold text-ink">{it.name}</p>
                          {it.desc && <p className="mt-1 text-sm leading-relaxed text-muted text-pretty">{it.desc}</p>}
                        </div>
                        {it.price && <p className="shrink-0 font-semibold text-accent tabular-nums">{it.price}</p>}
                      </li>
                    ) : (
                      <li key={i} className="flex items-start justify-between gap-4 py-4" aria-label="Producto por agregar">
                        <div aria-hidden="true">
                          <p className="font-semibold text-dim">Nombre del producto</p>
                          <p className="mt-1 text-sm text-dim/80">Descripción</p>
                        </div>
                        <p aria-hidden="true" className="shrink-0 font-semibold text-dim tabular-nums">$ —</p>
                      </li>
                    ),
                  )}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Pedidos */}
        <section id="pedidos" className="border-t border-line py-14 sm:py-20" aria-labelledby="pedidos-titulo">
          <p className={eyebrow}>Pedidos</p>
          <h2 id="pedidos-titulo" className={h2}>Pedidos</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-[1.2fr_1fr]">
            <dl className="surface grid gap-5 rounded-3xl p-6 text-[15px] sm:p-7">
              <div>
                <dt className={eyebrow}>WhatsApp</dt>
                <dd className="mt-1.5">
                  <a href={`https://wa.me/${B.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
                    {B.waDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={eyebrow}>Teléfono</dt>
                <dd className="mt-1.5">
                  <a href={`tel:${B.phoneLink}`} className="text-ink underline-offset-4 hover:underline">{B.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt className={eyebrow}>Horario</dt>
                <dd className="mt-1.5 text-ink">{B.hours}</dd>
              </div>
              <div>
                <dt className={eyebrow}>Zona</dt>
                <dd className="mt-1.5 text-ink">{B.zone}</dd>
              </div>
            </dl>
            <div className="surface flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-7">
              <p className="max-w-[40ch] text-[15px] leading-relaxed text-muted text-pretty">
                Escríbenos por WhatsApp con tu pedido y tu dirección. Te confirmamos el total y el tiempo de entrega.
              </p>
              <a
                href={`https://wa.me/${B.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-wa text-base font-semibold text-[#03200f] transition hover:brightness-110"
              >
                <WhatsAppIcon />
                Pedir por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Síguenos */}
        <section id="siguenos" className="border-t border-line py-14 sm:py-20" aria-labelledby="siguenos-titulo">
          <p className={eyebrow}>Redes sociales</p>
          <h2 id="siguenos-titulo" className={h2}>Síguenos</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            <li>
              <a href={B.facebook} target="_blank" rel="noopener noreferrer" className={pill}>
                <FacebookIcon className="size-5 text-accent" />
                Facebook
              </a>
            </li>
            <li>
              <a href={B.instagram} target="_blank" rel="noopener noreferrer" className={pill}>
                <InstagramIcon className="size-5 text-accent" />
                Instagram · @srysraburger
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-line pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-5xl px-5 pt-8 sm:px-8">
          <LegalInfo />
          <p className="mt-8 border-t border-line pt-8 text-xs text-dim">
            © {new Date().getFullYear()} {B.name} · {L.brand}. Todos los derechos reservados.
          </p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
