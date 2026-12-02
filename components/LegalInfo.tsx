import { LEGAL, LEGAL_LINKS } from '@/lib/legal';

/* Datos del titular y enlaces legales. Sin hooks: sirve en el pie del inicio y en las páginas legales. */
export function LegalInfo() {
  const rows: [string, React.ReactNode][] = [
    ['Titular', `${LEGAL.holder} (${LEGAL.brand})`],
    ['RFC', LEGAL.rfc],
    ['Domicilio', LEGAL.addressLine],
    ['Teléfono', <a key="tel" href={`tel:${LEGAL.phoneLink}`} className="transition hover:text-ink">{LEGAL.phone}</a>],
    ['WhatsApp', <a key="wa" href={`https://wa.me/${LEGAL.whatsappLink}`} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">{LEGAL.whatsapp}</a>],
    ['Correo', <a key="mail" href={`mailto:${LEGAL.email}`} className="transition hover:text-ink">{LEGAL.email}</a>],
  ];
  return (
    <div className="mx-auto mt-14 grid max-w-7xl gap-8 border-t border-line px-5 pt-8 sm:px-8 md:grid-cols-[2fr_1fr]">
      <div>
        <p className="font-mono text-[11px] tracking-[.08em] text-dim uppercase">Datos legales</p>
        <dl className="mt-4 grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k} className={k === 'Domicilio' || k === 'Titular' ? 'sm:col-span-2' : undefined}>
              <dt className="inline text-dim">{k}: </dt>
              <dd className="inline text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <nav aria-label="Documentos legales">
        <p className="font-mono text-[11px] tracking-[.08em] text-dim uppercase">Legal</p>
        <ul className="mt-4 space-y-2.5 text-sm">
          {LEGAL_LINKS.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="text-muted transition hover:text-ink">{l}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/* Pie completo para páginas fuera del inicio (legales y agenda). */
export function LegalFooter() {
  return (
    <footer className="pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <LegalInfo />
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-line px-5 pt-8 text-xs text-dim sm:flex-row sm:justify-between sm:px-8">
        <p>© 2026 A TU MEDIDA TECH. Todos los derechos reservados.</p>
        <p>Diseñado y desarrollado a la medida en México.</p>
      </div>
    </footer>
  );
}
