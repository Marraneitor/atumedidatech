import type { Metadata } from 'next';
import LegalPage, { A, List, Section } from '@/components/LegalPage';
import { SITE } from '@/lib/config';

const L = SITE.legal;
const C = SITE.contact;

export const metadata: Metadata = {
  title: 'Aviso de privacidad · A TU MEDIDA TECH',
  description: 'Aviso de privacidad integral de A TU MEDIDA TECH (Joel Maciel Villalobos): qué datos recabamos, para qué, con quién los compartimos y cómo ejercer tus derechos ARCO.',
  alternates: { canonical: '/aviso-de-privacidad' },
};

export default function AvisoDePrivacidad() {
  return (
    <LegalPage
      title="Aviso de privacidad integral"
      intro={
        <p>
          Este aviso se emite conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares vigente en México y su normativa
          aplicable. Explica qué datos personales tratamos, para qué y cómo puedes ejercer tus derechos.
        </p>
      }
    >
      <Section title="1. Identidad y domicilio del responsable">
        <p>
          El responsable del tratamiento de tus datos personales es <strong className="text-ink">{L.holder} ({L.brand})</strong>, con RFC {L.rfc} y
          domicilio en {L.address}.
        </p>
        <List
          items={[
            <>Teléfono: {C.phoneDisplay}</>,
            <>WhatsApp: {C.waDisplay}</>,
            <>Correo: <A href={`mailto:${C.email}`}>{C.email}</A></>,
            <>Sitio web: <A href={SITE.url}>atumedidatech.online</A></>,
          ]}
        />
      </Section>

      <Section title="2. Datos personales que recabamos">
        <p>Recabamos los siguientes datos, de forma directa (cuando nos los das) o a través de las plataformas de mensajería que usamos:</p>
        <List
          items={[
            'Nombre.',
            'Número de teléfono.',
            'Correo electrónico.',
            'Mensajes que nos envías por WhatsApp, Messenger e Instagram, incluidos los archivos, imágenes o notas de voz que adjuntes.',
            'Datos de los clientes de los negocios que usan nuestros chatbots (por ejemplo, nombre, teléfono, mensajes y citas o pedidos solicitados), que tratamos por cuenta y bajo las instrucciones de esos negocios.',
            'Datos técnicos de navegación en este sitio (páginas visitadas, tipo de dispositivo y navegador), sin identificarte personalmente.',
          ]}
        />
        <p>No recabamos datos personales sensibles. Te pedimos no enviarlos por nuestros canales.</p>
      </Section>

      <Section title="3. Finalidades del tratamiento">
        <p>Usamos tus datos para las siguientes finalidades, que son necesarias para la relación que tienes con nosotros:</p>
        <List
          items={[
            'Prestar servicios de chatbots y automatización de mensajes con la plataforma de WhatsApp Business de Meta.',
            'Atender a clientes y responder dudas, solicitudes y mensajes.',
            'Elaborar y enviar cotizaciones.',
            'Prestar servicios de diseño gráfico.',
            'Prestar servicios de consultoría en computación.',
            'Agendar, confirmar y dar seguimiento a llamadas o citas.',
            'Facturar y cumplir obligaciones legales y fiscales.',
          ]}
        />
        <p>
          De manera secundaria, podemos usar tu nombre y teléfono para enviarte información sobre nuestros servicios y promociones. Si no deseas recibirla,
          escríbenos a <A href={`mailto:${C.email}`}>{C.email}</A> y dejaremos de enviártela. Negarte a esta finalidad no afecta los servicios que nos
          contrataste.
        </p>
      </Section>

      <Section title="4. Uso de los servicios de Meta Platforms">
        <p>
          Para enviar y recibir mensajes en nombre de nuestros clientes usamos los servicios de Meta Platforms, Inc., en particular WhatsApp Business
          Platform (Cloud API), así como Messenger e Instagram. Cuando escribes a un negocio que usa nuestros chatbots, tus mensajes pasan por la
          infraestructura de Meta y por nuestros sistemas para poder responderte de forma automática o por una persona.
        </p>
        <p>
          Respecto de los datos de los clientes de nuestros clientes, actuamos como encargado: los tratamos solo para prestar el servicio contratado y
          según las instrucciones del negocio, que es el responsable frente a sus propios clientes. Meta trata la información conforme a sus propias
          políticas de privacidad.
        </p>
      </Section>

      <Section title="5. Transferencias y remisiones de datos">
        <p>Para cumplir las finalidades descritas, compartimos tus datos únicamente con:</p>
        <List
          items={[
            'Meta Platforms, Inc. (WhatsApp, Messenger e Instagram), para el envío y recepción de mensajes.',
            'Nuestros proveedores de hosting, bases de datos e infraestructura en la nube, que almacenan la información del sitio y de los chatbots bajo obligaciones de confidencialidad.',
            'Autoridades competentes, cuando una ley o un mandato judicial lo exija.',
          ]}
        />
        <p>No vendemos, rentamos ni cedemos tus datos personales a terceros para fines comerciales.</p>
      </Section>

      <Section title="6. Derechos ARCO y cómo ejercerlos">
        <p>
          Tienes derecho a Acceder a tus datos, Rectificarlos si son inexactos, Cancelarlos cuando consideres que no se necesitan y Oponerte a su uso para
          fines específicos (derechos ARCO). También puedes revocar el consentimiento que nos hayas dado o limitar el uso y divulgación de tus datos.
        </p>
        <p>
          Para ejercerlos, envía un correo a <A href={`mailto:${C.email}`}>{C.email}</A> con:
        </p>
        <List
          items={[
            'Tu nombre completo y un medio para responderte.',
            'Una copia de tu identificación oficial o, en su caso, la de tu representante legal y el documento que lo acredite.',
            'La descripción clara del derecho que deseas ejercer y de los datos a los que se refiere.',
            'Cualquier documento que facilite ubicar tus datos (por ejemplo, el número de WhatsApp desde el que nos escribiste).',
          ]}
        />
        <p>
          Te responderemos en un plazo máximo de 20 días hábiles contados desde que recibimos tu solicitud completa, y, si procede, la haremos efectiva
          dentro de los 15 días hábiles siguientes. Si quieres solo que borremos tus datos, sigue las instrucciones de{' '}
          <A href="/eliminacion-de-datos">Eliminación de datos</A>.
        </p>
      </Section>

      <Section title="7. Uso de cookies y tecnologías similares">
        <p>
          Este sitio no usa cookies de publicidad ni de rastreo de terceros. Usa almacenamiento local del navegador, una tecnología similar a las
          cookies, para recordar tus preferencias (idioma y divisa) y para contar visitas de forma agregada y anónima. Las páginas privadas del sitio
          pueden usar una cookie técnica de sesión, indispensable para iniciar sesión. Puedes borrar o bloquear estas tecnologías desde la
          configuración de tu navegador; el sitio seguirá funcionando, aunque no recordará tus preferencias.
        </p>
      </Section>

      <Section title="8. Conservación y seguridad">
        <p>
          Conservamos tus datos solo el tiempo necesario para cumplir las finalidades de este aviso y las obligaciones legales aplicables. Aplicamos
          medidas de seguridad administrativas, técnicas y físicas para protegerlos contra daño, pérdida, alteración, destrucción o uso no autorizado.
        </p>
      </Section>

      <Section title="9. Cambios a este aviso">
        <p>
          Podemos modificar este aviso por cambios en la ley, en nuestros servicios o en nuestras prácticas. Publicaremos cualquier cambio en esta misma
          página, <A href="/aviso-de-privacidad">atumedidatech.online/aviso-de-privacidad</A>, con su nueva fecha.
        </p>
        <p>
          Fecha de última actualización: <strong className="text-ink">{L.updated}</strong>.
        </p>
      </Section>
    </LegalPage>
  );
}
