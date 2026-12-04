/* SR Y SRA BURGER — marca propia de Joel Maciel Villalobos (A TU MEDIDA TECH). Página pública en /srysraburger.
   MENÚ: llena name, desc y price de cada producto. Mientras name esté vacío, se muestra como espacio por llenar.
   Para agregar un producto, copia una línea dentro de su categoría. */

export const BURGER = {
  name: 'SR Y SRA BURGER',
  path: '/srysraburger',
  tagline: 'Hamburguesas, hotdogs, boneless y papas en Minatitlán, Veracruz',
  whatsapp: '529221593688',
  waDisplay: '+52 922 159 3688',
  phoneLink: '+529221593688',
  phoneDisplay: '+52 922 159 3688',
  hours: 'Horario por confirmar', // ej.: 'Martes a domingo, 6:00 pm a 11:00 pm'
  zone: 'Minatitlán, Veracruz',
  city: 'Minatitlán',
  region: 'Veracruz',
  facebook: 'https://www.facebook.com/61570144580225',
  instagram: 'https://www.instagram.com/srysraburger',
};

export type MenuItem = { name: string; desc: string; price: string };
const empty = (): MenuItem => ({ name: '', desc: '', price: '' });

export const MENU: { id: string; title: string; items: MenuItem[] }[] = [
  { id: 'hamburguesas', title: 'Hamburguesas', items: [empty(), empty(), empty()] },
  { id: 'hotdogs', title: 'Hotdogs', items: [empty(), empty(), empty()] },
  { id: 'boneless', title: 'Boneless', items: [empty(), empty(), empty()] },
  { id: 'papas', title: 'Papas', items: [empty(), empty(), empty()] },
];
