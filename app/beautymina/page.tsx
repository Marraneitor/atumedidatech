import type { Metadata } from 'next';
import MarcaPage from '@/components/MarcaPage';
import { BEAUTYMINA as M } from '@/lib/marcas';

export const metadata: Metadata = {
  title: `${M.name} · Marca de A TU MEDIDA TECH`,
  description: `${M.name}: ${M.tagline}. Marca de Joel Maciel Villalobos (A TU MEDIDA TECH).`,
  alternates: { canonical: M.path },
};

export default function Page() {
  return <MarcaPage m={M} />;
}
