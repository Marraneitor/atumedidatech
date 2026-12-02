import type { Metadata } from 'next';
import LegalPage, { Section } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Eliminación de datos · A TU MEDIDA TECH',
  description: 'Cómo solicitar a A TU MEDIDA TECH que elimine tus datos personales, incluidos los mensajes de WhatsApp, Messenger e Instagram. Respuesta en máximo 20 días hábiles.',
  alternates: { canonical: '/eliminacion-de-datos' },
};

const SUBJECT = 'Eliminación de datos';

export default function EliminacionDeDatos() {
  const mailHref = `mailto:${LEGAL.email}?subject=${encodeURIComponent(SUBJECT)}`;
  const waHref = `https://wa.me/${LEGAL.whatsappLink}?text=${encodeURIComponent(`${SUBJECT}: quiero que eliminen mis datos personales.`)}`;
  return (
    <LegalPage
      title="Eliminación de datos"
      intro={
        <p>
          Puedes pedirnos en cualquier momento que borremos los datos personales que tenemos sobre ti, incluidos los que recibimos por WhatsApp, Messenger, Instagram o este
          sitio. Es gratis y no necesitas una cuenta.
        </p>
      }
    >
      <Section title="Cómo solicitarlo">
        <p>Elige una de estas dos opciones y usa el asunto <strong>&quot;{SUBJECT}&quot;</strong>:</p>
        <ul>
          <li>
            <strong>Por correo:</strong> escribe a <a href={mailHref}>{LEGAL.email}</a> con el asunto &quot;{SUBJECT}&quot;.
          </li>
          <li>
            <strong>Por WhatsApp:</strong> envía un mensaje al <a href={waHref} target="_blank" rel="noopener noreferrer">{LEGAL.whatsapp}</a> que empiece con &quot;{SUBJECT}&quot;.
          </li>
        </ul>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <a href={mailHref} className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/[.04] px-6 text-[15px] font-semibold text-ink! no-underline! transition hover:bg-white/10">
            Enviar correo
          </a>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full bg-wa px-6 text-[15px] font-semibold text-[#03200f]! no-underline! transition hover:brightness-110">
            Enviar por WhatsApp
          </a>
        </div>
      </Section>

      <Section title="Qué incluir en tu mensaje">
        <ul>
          <li>Tu nombre.</li>
          <li>El número de teléfono, correo o usuario de Instagram o Facebook con el que nos contactaste.</li>
          <li>Si escribiste al chatbot de algún negocio, el nombre de ese negocio.</li>
        </ul>
        <p>Con eso podemos localizar tus datos. Si no estamos seguros de que la solicitud es tuya, te pediremos confirmarla desde el mismo número o correo.</p>
      </Section>

      <Section title="Qué pasa después">
        <ul>
          <li>Te confirmamos que recibimos tu solicitud.</li>
          <li>
            La atendemos en un plazo máximo de <strong>20 días hábiles</strong>: borramos tu nombre, teléfono, correo y el historial de mensajes de nuestros sistemas, incluidos los
            de los chatbots que operamos.
          </li>
          <li>Te avisamos por el mismo medio cuando la eliminación esté completa.</li>
        </ul>
        <p>
          Solo conservaremos lo que una ley nos obligue a guardar, como los datos de una factura emitida, y únicamente por el plazo que esa ley indique. Los mensajes que
          permanecen en tu propio WhatsApp, Messenger o Instagram los controlas tú desde esas aplicaciones.
        </p>
      </Section>

      <Section title="Más información">
        <p>
          Consulta nuestro <a href="/aviso-de-privacidad">Aviso de privacidad</a> para conocer qué datos tratamos y tus derechos ARCO. Responsable: {LEGAL.holder} ({LEGAL.brand}),{' '}
          {LEGAL.addressLine}.
        </p>
      </Section>
    </LegalPage>
  );
}
