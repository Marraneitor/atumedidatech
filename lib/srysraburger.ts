/* SR Y SRA BURGER — marca propia de Joel Maciel Villalobos (A TU MEDIDA TECH). Página pública en /srysraburger.
   MENÚ: cada producto lleva nombre, precio y una descripción opcional. Para agregar uno, copia una línea dentro de su categoría.
   note: texto corto debajo del título de la categoría. */

export const BURGER = {
  name: 'SR Y SRA BURGER',
  path: '/srysraburger',
  tagline: 'Hamburguesas, hotdogs, boneless y papas en Minatitlán, Veracruz',
  whatsapp: '529221593688',
  waDisplay: '+52 922 159 3688',
  phoneLink: '+529221593688',
  phoneDisplay: '+52 922 159 3688',
  hours: 'Martes a domingo, 4:00 pm a 11:00 pm (lunes cerrado)',
  openingHours: 'Tu-Su 16:00-23:00', // formato schema.org
  zone: 'Minatitlán, Veracruz',
  city: 'Minatitlán',
  region: 'Veracruz',
  facebook: 'https://www.facebook.com/61570144580225',
  instagram: 'https://www.instagram.com/srysraburger',
};

export type MenuItem = { name: string; desc?: string; price: string };

const it = (name: string, price: number | string, desc?: string): MenuItem => ({
  name,
  desc,
  price: typeof price === 'number' ? `$${price}` : price,
});

export const MENU: { id: string; title: string; note?: string; items: MenuItem[] }[] = [
  {
    id: 'hamburguesas',
    title: 'Hamburguesas',
    note: 'Agrega papas por solo $25.',
    items: [
      it('Sencilla', 90),
      it('Premium', 105),
      it('BBQ Bacon', 115),
      it('Alohawai', 120),
      it('Cheesstorra', 125),
      it('Salchiburger', 125),
      it('Choriargentina', 125),
      it('Guacamole Burger', 140),
      it('Boneless Burger', 150),
    ],
  },
  {
    id: 'hotdogs',
    title: 'Hotdogs',
    note: 'Agrega papas por solo $25.',
    items: [it('Hot Dog Jumbo', 65)],
  },
  {
    id: 'boneless',
    title: 'Boneless',
    note: 'Incluyen papas gajo o francesas. Salsas: BBQ dulce, BBQ picante y parmesano ranch.',
    items: [it('Boneless 250 g', 130), it('Boneless 500 g', 250), it('Boneless 1 kg', 480)],
  },
  {
    id: 'papas',
    title: 'Papas y complementos',
    note: 'Precio en tamaño M / XL.',
    items: [
      it('Papas francesas', '$65 / $130'),
      it('Papas gajo', '$65 / $130'),
      it('Salchipapas parmesanas', '$100 / $140'),
      it('Aros de cebolla', '$50 / $95'),
    ],
  },
  {
    id: 'combos',
    title: 'Combos',
    note: 'Puedes cambiar el tipo de hamburguesa o el tamaño del complemento pagando la diferencia.',
    items: [
      it('Combo Duo', 190, '1 hamburguesa premium, 1 hotdog jumbo y papas a elección M.'),
      it('Combo Boneless', 215, '1 hamburguesa premium, 250 g de boneless y papas a elección M.'),
      it('Combo Triple Dog', 215, '3 hotdogs jumbo y papas a elección M.'),
      it('Combo Amigos', 380, '3 hamburguesas premium, aros de cebolla M y papas a elección M.'),
      it('Combo Familiar', 680, '5 hamburguesas premium, papas a elección XL, aros de cebolla XL y Coca-Cola de 3 litros.'),
    ],
  },
  {
    id: 'postres',
    title: 'Postres',
    items: [
      it('Cheesecake de fresa', 80),
      it('Cheesecake de avellana o queso de bola', 85),
      it('Cheesecake Kinder Delice', 90),
      it('Cheesecake Lotus', 90),
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    items: [it('Coca-Cola 600 ml', 25), it('Coca-Cola 1.75 L', 50), it('Coca-Cola 3 L', 65)],
  },
];
