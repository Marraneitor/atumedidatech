/* =========================================================
   DATOS LEGALES DEL TITULAR — se usan en el pie de página,
   en las páginas legales y en los datos estructurados (JSON-LD).
   Requeridos por la verificación de negocio y App Review de Meta.
   ========================================================= */

export const LEGAL = {
  holder: 'Joel Maciel Villalobos',
  brand: 'A TU MEDIDA TECH',
  rfc: 'MAVJ990401TQ3',
  address: {
    street: 'Coahuila 36',
    colony: 'Col. Emiliano Zapata',
    city: 'Minatitlán',
    state: 'Veracruz',
    zip: '96818',
    country: 'México',
    countryCode: 'MX',
  },
  addressLine: 'Coahuila 36, Col. Emiliano Zapata, Minatitlán, Veracruz, C.P. 96818, México',
  phone: '+52 922 139 3994',
  phoneLink: '+529221393994',
  whatsapp: '+52 922 322 0389',
  whatsappLink: '529223220389',
  email: 'atumedidatech@gmail.com',
  /** Fecha de última actualización de los documentos legales. */
  updated: '2 de diciembre de 2026',
  updatedIso: '2026-12-02',
};

export const LEGAL_LINKS: [string, string][] = [
  ['Aviso de privacidad', '/aviso-de-privacidad'],
  ['Términos y condiciones', '/terminos-y-condiciones'],
  ['Eliminación de datos', '/eliminacion-de-datos'],
];
