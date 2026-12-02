import { Logo } from './ui';
import { LegalFooter } from './LegalInfo';
import { LEGAL } from '@/lib/legal';

/* Armazón de las páginas legales: mismo fondo, tipografía y pie que el resto del sitio. */
export default function LegalPage({ title, intro, children }: { title: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_60%_at_20%_0%,rgba(56,189,248,.14),transparent_70%)]" />
      <header className="relative mx-auto flex max-w-4xl items-center justify-between px-5 pt-5 sm:px-8">
        <a href="/" aria-label="Ir al inicio de A TU MEDIDA TECH">
          <Logo />
        </a>
        <a href="/" className="inline-flex h-10 items-center rounded-full border border-line bg-white/[.04] px-4 text-sm font-medium text-ink transition hover:bg-white/[.08]">
          Volver al inicio
        </a>
      </header>
      <main className="relative mx-auto max-w-4xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20">
        <p className="font-mono text-[11px] tracking-[.08em] text-dim uppercase">Última actualización: {LEGAL.updated}</p>
        <h1 className="mt-4 font-display text-4xl leading-[1.06] font-bold tracking-[-0.022em] text-balance sm:text-5xl">{title}</h1>
        {intro && <div className="mt-6 max-w-[65ch] text-lg leading-relaxed text-pretty text-muted">{intro}</div>}
        <div className="legal mt-12 max-w-[70ch]">{children}</div>
      </main>
      <LegalFooter />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-display text-xl font-bold tracking-[-0.012em] text-ink sm:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-pretty text-muted [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function HolderData() {
  return (
    <ul>
      <li><strong>Titular:</strong> {LEGAL.holder} ({LEGAL.brand})</li>
      <li><strong>RFC:</strong> {LEGAL.rfc}</li>
      <li><strong>Domicilio:</strong> {LEGAL.addressLine}</li>
      <li><strong>Teléfono:</strong> <a href={`tel:${LEGAL.phoneLink}`}>{LEGAL.phone}</a></li>
      <li><strong>WhatsApp:</strong> <a href={`https://wa.me/${LEGAL.whatsappLink}`} target="_blank" rel="noopener noreferrer">{LEGAL.whatsapp}</a></li>
      <li><strong>Correo:</strong> <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a></li>
      <li><strong>Sitio web:</strong> <a href="https://atumedidatech.online">https://atumedidatech.online</a></li>
    </ul>
  );
}
