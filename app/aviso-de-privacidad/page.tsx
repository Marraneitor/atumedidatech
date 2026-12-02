import type { Metadata } from 'next';
import LegalPage, { HolderData, Section } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Aviso de privacidad · A TU MEDIDA TECH',
  description: 'Aviso de privacidad integral de A TU MEDIDA TECH (Joel Maciel Villalobos): qué datos personales recabamos, para qué los usamos y cómo ejercer tus derechos ARCO.',
  alternates: { canonical: '/aviso-de-privacidad' },
};

export default function AvisoDePrivacidad() {
  const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;
  return (
    <LegalPage
      title="Aviso de privacidad integral"
      intro={
        <p>
          Este aviso explica cómo {LEGAL.holder}, que opera con el nombre comercial {LEGAL.brand}, recaba, usa, protege y comparte tus datos personales, conforme a la
          Ley Federal de Protección de Datos Personales en Posesión de los Particulares, su Reglamento y demás disposiciones aplicables en México.
        </p>
      }
    >
      <Section title="1. Identidad y domicilio del responsable">
        <p>El responsable del tratamiento de tus datos personales es:</p>
        <HolderData />
      </Section>

      <Section title="2. Datos personales que recabamos">
        <p>Recabamos los datos que tú nos das directamente al escribirnos, llenar un formulario, agendar una llamada o contratar un servicio:</p>
        <ul>
          <li>Datos de identificación y contacto: nombre, teléfono y correo electrónico.</li>
          <li>Datos de tu negocio que compartas para cotizar o prestar el servicio (nombre comercial, giro, ciudad).</li>
          <li>El contenido de los mensajes que nos envías por WhatsApp, Messenger e Instagram, y por el formulario de este sitio.</li>
          <li>
            Datos de los clientes de los negocios que usan nuestros chatbots: nombre, número de teléfono o identificador de usuario y el contenido de los mensajes que esos
            clientes envían o reciben a través del chatbot.
          </li>
        </ul>
        <p>
          Al navegar en este sitio también se registran datos técnicos básicos: la página visitada, el sitio de procedencia y el país aproximado según la dirección IP, que usamos
          para mostrar precios en tu moneda y contar visitas. No recabamos datos personales sensibles.
        </p>
        <p>
          Sobre los datos de los clientes de nuestros clientes: el negocio que contrata el chatbot es el responsable de esos datos, y nosotros los tratamos como encargados,
          solo por cuenta de ese negocio y para prestarle el servicio contratado.
        </p>
      </Section>

      <Section title="3. Finalidades del tratamiento">
        <p>Usamos tus datos personales para estas finalidades, que son necesarias para la relación que tienes con nosotros:</p>
        <ul>
          <li>Prestar servicios de chatbots y automatización de mensajes con la plataforma de WhatsApp Business de Meta.</li>
          <li>Atención a clientes: responder tus mensajes, dudas y solicitudes de soporte.</li>
          <li>Elaborar y enviarte cotizaciones, y agendar llamadas o reuniones.</li>
          <li>Prestar servicios de diseño gráfico, desarrollo de páginas web y sistemas, y consultoría en computación.</li>
          <li>Facturar y cumplir con nuestras obligaciones legales y fiscales.</li>
        </ul>
        <p>
          De forma secundaria, y solo si no te opones, podemos usar tu nombre y teléfono para enviarte información sobre nuevos servicios o promociones. Si no quieres recibirla,
          escríbenos a {mail} o responde &quot;No deseo promociones&quot; por WhatsApp; negarte no afecta los servicios que contrataste.
        </p>
      </Section>

      <Section title="4. Uso de la plataforma de Meta">
        <p>
          Para enviar y recibir mensajes en nombre de nuestros clientes usamos los servicios de Meta Platforms, Inc., en particular WhatsApp Business Platform (Cloud API), así como
          Messenger e Instagram. Los mensajes que viajan por estas plataformas también se rigen por las condiciones y la política de privacidad de Meta, que puedes consultar en{' '}
          <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">whatsapp.com/legal</a> y{' '}
          <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">facebook.com/privacy/policy</a>.
        </p>
        <p>
          Solo usamos los datos que recibimos de Meta para prestar el servicio de mensajería contratado. No los vendemos, no los usamos para publicidad de terceros y no los
          compartimos fuera de lo que describe este aviso.
        </p>
      </Section>

      <Section title="5. Transferencias y remisiones de datos">
        <p>Para operar compartimos datos personales únicamente con:</p>
        <ul>
          <li>Meta Platforms, Inc. (WhatsApp, Messenger e Instagram), para enviar y recibir mensajes.</li>
          <li>Nuestro proveedor de hosting y base de datos, donde se alojan este sitio, la agenda de llamadas y la información de los chatbots.</li>
          <li>El servicio de envío de correos que usa el formulario de contacto de este sitio.</li>
          <li>Autoridades competentes, cuando una ley o una orden judicial lo exija.</li>
        </ul>
        <p>
          Estos proveedores pueden estar fuera de México y tratan los datos por nuestra cuenta, con medidas de seguridad y solo para las finalidades de este aviso. Conforme a
          la ley, estas remisiones a proveedores y las transferencias necesarias para cumplir la relación contigo no requieren tu consentimiento. No vendemos ni rentamos tus datos personales.
        </p>
      </Section>

      <Section title="6. Derechos ARCO y revocación del consentimiento">
        <p>
          Tienes derecho a <strong>Acceder</strong> a tus datos, <strong>Rectificarlos</strong> si son inexactos, <strong>Cancelarlos</strong> cuando ya no sean necesarios y{' '}
          <strong>Oponerte</strong> a su uso para fines específicos. También puedes revocar el consentimiento que nos diste y limitar el uso o la divulgación de tus datos.
        </p>
        <p>Para ejercer cualquiera de estos derechos envía un correo a {mail} con:</p>
        <ul>
          <li>Tu nombre completo y un medio para responderte (correo o teléfono).</li>
          <li>Una copia de tu identificación oficial, o la de tu representante y el documento que lo acredite.</li>
          <li>La descripción clara del derecho que quieres ejercer y de los datos a los que se refiere.</li>
          <li>Cualquier documento que ayude a localizar tus datos (por ejemplo, el número de WhatsApp con el que nos escribiste).</li>
        </ul>
        <p>
          Te responderemos en un plazo máximo de 20 días hábiles desde que recibamos tu solicitud completa, y si procede, la haremos efectiva dentro de los 15 días hábiles
          siguientes. Para borrar tus datos también puedes seguir los pasos de la página <a href="/eliminacion-de-datos">Eliminación de datos</a>.
        </p>
        <p>
          Si consideras que tu derecho a la protección de datos fue vulnerado, puedes acudir a la autoridad en materia de protección de datos personales que señale la ley vigente.
        </p>
      </Section>

      <Section title="7. Uso de cookies y tecnologías similares">
        <p>
          Este sitio no usa cookies de publicidad ni de rastreo de terceros. Usa el almacenamiento local de tu navegador para recordar tu idioma y moneda, y el almacenamiento de
          sesión para contar una visita por página sin identificarte. Puedes borrar estos datos en cualquier momento desde la configuración de tu navegador; el sitio seguirá
          funcionando.
        </p>
      </Section>

      <Section title="8. Seguridad y conservación">
        <p>
          Protegemos tus datos con medidas administrativas, técnicas y físicas razonables, como conexiones cifradas (HTTPS) y acceso restringido a nuestros paneles. Conservamos los
          datos solo durante el tiempo necesario para las finalidades de este aviso y para cumplir obligaciones legales; después los eliminamos.
        </p>
      </Section>

      <Section title="9. Cambios a este aviso de privacidad">
        <p>
          Podemos modificar este aviso por cambios en la ley, en nuestros servicios o en nuestras prácticas. Cualquier cambio se publicará en esta misma página,{' '}
          <a href="/aviso-de-privacidad">atumedidatech.online/aviso-de-privacidad</a>, con la nueva fecha de actualización.
        </p>
        <p>
          <strong>Fecha de última actualización:</strong> {LEGAL.updated}.
        </p>
      </Section>
    </LegalPage>
  );
}
