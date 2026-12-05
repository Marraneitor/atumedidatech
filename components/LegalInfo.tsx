import { SITE } from '@/lib/config';
import { MARCAS_PIE } from '@/lib/marcas';

const L = SITE.legal;
const C = SITE.contact;

export const LEGAL_LINKS: [string, string][] = [
  ['Aviso de privacidad', '/aviso-de-privacidad'],
  ['Términos y condiciones', '/terminos-y-condiciones'],
  ['Eliminación de datos', '/eliminacion-de-datos'],
];

/* Datos del titular y enlaces legales. Va en el pie de todas las páginas públicas (requisito de Meta). */
export default function LegalInfo({ className = '' }: { className?: string }) {
  const link = 'text-muted underline-offset-4 transition hover:text-ink hover:underline';
  return (
    <div className={`grid gap-6 text-xs leading-relaxed text-dim md:grid-cols-[1.6fr_1fr] ${className}`}>
      <address className="not-italic">
        <p>
          Titular: <span className="text-muted">{L.holder} ({L.brand})</span>
        </p>
        <p>
          RFC: <span className="text-muted">{L.rfc}</span>
        </p>
        <p>
          Domicilio: <span className="text-muted">{L.address}</span>
        </p>
        <p>
          Teléfono: <a href={`tel:${C.phoneLink}`} className={link}>{C.phoneDisplay}</a>
        </p>
        <p>
          WhatsApp: <a href={`https://wa.me/${C.whatsapp}`} target="_blank" rel="noopener noreferrer" className={link}>{C.waDisplay}</a>
        </p>
        <p>
          Correo: <a href={`mailto:${C.email}`} className={link}>{C.email}</a>
        </p>
      </address>
      <nav aria-label="Legal">
        <ul className="space-y-2">
          {LEGAL_LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className={link}>{label}</a>
            </li>
          ))}
        </ul>
        <p className="mt-5 font-mono text-[11px] tracking-[.08em] text-dim uppercase">Marcas</p>
        <ul className="mt-2 space-y-2">
          {MARCAS_PIE.map((m) => (
            <li key={m.href}>
              <a href={m.href} className={link}>{m.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
