/* MARCAS de Joel Maciel Villalobos (A TU MEDIDA TECH). Van solo en el pie de página, en el bloque "Marcas".
   Cada marca con página propia (/srysraburger, /beautymina, /instintos) muestra titular, RFC, contacto y enlaces legales,
   para la verificación de Meta (números de WhatsApp Business).
   Teléfono vacío = "Por confirmar". Formato: whatsapp '52922…' (sin + ni espacios). */

export type Marca = {
  id: string;
  name: string;
  path: string;
  tagline: string;
  site?: string; // sitio propio de la marca
  whatsapp?: string;
  phoneDisplay?: string;
  city: string;
  region: string;
  facebook?: string;
  instagram?: string;
};

export const MARCAS_PIE: { name: string; href: string }[] = [
  { name: 'A TU MEDIDA TECH', href: '/' },
  { name: 'SR Y SRA BURGER', href: '/srysraburger' },
  { name: 'BEAUTY MINA', href: '/beautymina' },
  { name: 'INSTINTOS.COM.MX', href: '/instintos' },
];

export const BEAUTYMINA: Marca = {
  id: 'beautymina',
  name: 'BEAUTY MINA',
  path: '/beautymina',
  tagline: 'Fragancias y cuidado corporal importado, con pedidos por WhatsApp',
  site: 'https://www.beautymina.lat',
  whatsapp: '',
  phoneDisplay: '',
  city: 'Minatitlán',
  region: 'Veracruz',
};

export const INSTINTOS: Marca = {
  id: 'instintos',
  name: 'INSTINTOS.COM.MX',
  path: '/instintos',
  tagline: 'Veterinaria y spa para mascotas con citas en línea',
  site: 'https://instintos.com.mx',
  whatsapp: '',
  phoneDisplay: '',
  city: 'Minatitlán',
  region: 'Veracruz',
};
