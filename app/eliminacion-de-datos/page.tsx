import type { Metadata } from 'next';
import LegalPage, { A, List, Section } from '@/components/LegalPage';
import { SITE } from '@/lib/config';

const L = SITE.legal;
const C = SITE.contact;
const SUBJECT = 'Eliminación de datos';

export const metadata: Metadata = {
  title: 'Eliminación de datos · A TU MEDIDA TECH',
  description: 'Cómo solicitar que A TU MEDIDA TECH borre tus datos personales: por correo a atumedidatech@gmail.com o por WhatsApp al +52 922 322 0389.',
  alternates: { canonical: '/eliminacion-de-datos' },
};

export default function EliminacionDeDatos() {
  const mail = `mailto:${C.email}?subject=${encodeURIComponent(SUBJECT)}`;
  const wa = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(`${SUBJECT}\nNombre: \nTeléfono o cuenta con la que nos escribí: `)}`;
  return (
    <LegalPage
      title="Eliminación de datos"
      intro={
        <p>
          Puedes pedir en cualquier momento que borremos los datos personales que tenemos sobre ti, incluidos los mensajes que enviaste por WhatsApp,
          Messenger o Instagram a nosotros o a un negocio que usa nuestros chatbots.
        </p>
      }
    >
      <Section title="Cómo solicitarlo">
        <p>Elige una de estas dos opciones y usa el asunto “{SUBJECT}”:</p>
        <List
          items={[
            <>
              Envía un correo a <A href={mail}>{C.email}</A> con el asunto “{SUBJECT}”.
            </>,
            <>
              O envía un WhatsApp al <A href={wa}>{C.waDisplay}</A> con el asunto “{SUBJECT}”.
            </>,
          ]}
        />
        <p>En tu mensaje incluye:</p>
        <List
          items={[
            'Tu nombre.',
            'El número de teléfono, correo o cuenta de Messenger o Instagram desde el que te comunicaste.',
            'Si aplica, el nombre del negocio con el que hablaste a través de nuestro chatbot.',
          ]}
        />
      </Section>

      <Section title="Qué pasa después">
        <List
          items={[
            'Te confirmamos que recibimos tu solicitud por el mismo medio.',
            'Podemos pedirte un dato adicional solo para verificar que eres el titular de la información.',
            <>
              Atenderemos tu solicitud en un máximo de <strong className="text-ink">20 días hábiles</strong> y te avisaremos cuando tus datos hayan sido
              eliminados de nuestros sistemas.
            </>,
            'Solo conservaremos lo que una ley nos obligue a guardar (por ejemplo, datos de facturación), y únicamente durante el plazo que esa ley indique.',
          ]}
        />
        <p>
          Los mensajes que pasan por WhatsApp, Messenger o Instagram también quedan sujetos a las políticas de Meta. Para más detalles, consulta nuestro{' '}
          <A href="/aviso-de-privacidad">Aviso de privacidad</A>.
        </p>
      </Section>

      <Section title="Responsable">
        <p>
          {L.holder} ({L.brand}), RFC {L.rfc}, {L.address}.
        </p>
      </Section>
    </LegalPage>
  );
}
