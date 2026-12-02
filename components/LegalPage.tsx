import { SITE } from '@/lib/config';
import { Logo } from './ui';
import LegalInfo, { LEGAL_LINKS } from './LegalInfo';

/* Plantilla de las páginas legales: mismo fondo, tipografía y pie que el sitio. Públicas y sin sesión. */
export default function LegalPage({ title, intro, children }: { title: string; intro: React.ReactNode; children: React.ReactNode }) {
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
        <p className="font-mono text-[11px] tracking-[.08em] text-dim uppercase">Legal · Última actualización: {SITE.legal.updated}</p>
        <h1 className="mt-4 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.022em] text-balance sm:text-5xl">{title}</h1>
        <div className="mt-6 max-w-[65ch] text-[15px] leading-relaxed text-muted text-pretty">{intro}</div>
        <nav aria-label="Páginas legales" className="mt-8 flex flex-wrap gap-2">
          {LEGAL_LINKS.map(([label, href]) => (
            <a key={href} href={href} className="surface rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-white/25 hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <article className="mt-12 max-w-[65ch] space-y-10 text-[15px] leading-relaxed text-muted text-pretty">{children}</article>
      </main>
      <footer className="border-t border-line pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-4xl px-5 pt-8 sm:px-8">
          <LegalInfo />
          <p className="mt-8 border-t border-line pt-8 text-xs text-dim">© {new Date().getFullYear()} A TU MEDIDA TECH. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold tracking-[-0.012em] text-ink">{title}</h2>
      {children}
    </section>
  );
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

export const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-accent underline-offset-4 hover:underline">{children}</a>
);
