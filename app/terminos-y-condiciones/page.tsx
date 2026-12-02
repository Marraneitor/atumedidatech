import type { Metadata } from 'next';
import LegalPage, { HolderData, Section } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Términos y condiciones · A TU MEDIDA TECH',
  description: 'Términos y condiciones de uso del sitio atumedidatech.online y de los servicios de chatbots para negocios de A TU MEDIDA TECH.',
  alternates: { canonical: '/terminos-y-condiciones' },
};

export default function TerminosYCondiciones() {
  const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;
  return (
    <LegalPage
      title="Términos y condiciones"
      intro={
        <p>
          Estos términos regulan el uso del sitio atumedidatech.online y la contratación de nuestros servicios. Al usar el sitio o contratar un servicio aceptas estos términos.
        </p>
      }
    >
      <Section title="1. Titular">
        <p>El sitio y los servicios los ofrece:</p>
        <HolderData />
      </Section>

      <Section title="2. Uso del sitio">
        <ul>
          <li>El sitio es informativo: muestra nuestros servicios, precios de referencia, portafolio y medios de contacto. Su uso es gratuito y no requiere registro.</li>
          <li>Te comprometes a usarlo de forma lícita, sin intentar dañarlo, alterarlo ni acceder a áreas restringidas.</li>
          <li>Los precios publicados son de referencia, en pesos mexicanos y más IVA salvo que se indique otra cosa. El precio final se confirma por escrito en cada cotización.</li>
          <li>Los textos, diseños, logotipos y código del sitio son propiedad del titular o de sus clientes y no pueden copiarse sin autorización.</li>
        </ul>
      </Section>

      <Section title="3. Servicios de chatbots para negocios">
        <ul>
          <li>
            Configuramos y operamos chatbots que responden mensajes en nombre de tu negocio por WhatsApp, usando la plataforma de WhatsApp Business de Meta (Cloud API), y cuando
            se contrata, también por Messenger e Instagram.
          </li>
          <li>
            Tu negocio es responsable de la información que el chatbot da a tus clientes (precios, horarios, promociones) y de contar con el consentimiento de tus clientes para
            contactarlos.
          </li>
          <li>
            Tu negocio y nosotros debemos cumplir las políticas de Meta, como la Política de WhatsApp Business y la Política de Comercio. Meta puede limitar o suspender un número
            que las incumpla; esa decisión no depende de nosotros.
          </li>
          <li>
            El servicio depende de plataformas de terceros (Meta, proveedores de hosting e inteligencia artificial). Hacemos lo razonable para mantenerlo activo, pero no
            garantizamos que funcione sin interrupciones por fallas o cambios de esos terceros.
          </li>
          <li>Tratamos los datos de tus clientes solo para prestarte el servicio, como se explica en nuestro <a href="/aviso-de-privacidad">Aviso de privacidad</a>.</li>
        </ul>
      </Section>

      <Section title="4. Contratación, pagos y entregas">
        <ul>
          <li>Cada proyecto inicia con una reunión y una cotización por escrito con el alcance, el precio y los tiempos de entrega.</li>
          <li>Se paga un 50% de anticipo para iniciar y el 50% restante al entregar. La factura se emite al finalizar.</li>
          <li>Las mensualidades de chatbot y otros servicios recurrentes se pagan por adelantado cada mes y no tienen plazo forzoso: puedes cancelar avisando antes de tu siguiente pago.</li>
          <li>Si no pagas una mensualidad, el servicio puede suspenderse hasta que se regularice el pago.</li>
          <li>Los cambios fuera del alcance acordado se cotizan por separado.</li>
        </ul>
      </Section>

      <Section title="5. Responsabilidad">
        <p>
          No somos responsables por daños indirectos, pérdida de ventas o de datos derivados del uso del sitio o de fallas de plataformas de terceros. Nuestra responsabilidad
          total por un servicio se limita al monto pagado por ese servicio en los últimos tres meses.
        </p>
      </Section>

      <Section title="6. Privacidad y eliminación de datos">
        <p>
          El tratamiento de datos personales se rige por nuestro <a href="/aviso-de-privacidad">Aviso de privacidad</a>. Para pedir que borremos tus datos sigue los pasos de{' '}
          <a href="/eliminacion-de-datos">Eliminación de datos</a>.
        </p>
      </Section>

      <Section title="7. Cambios, ley aplicable y contacto">
        <p>
          Podemos actualizar estos términos; la versión vigente es la publicada en esta página. Se rigen por las leyes de los Estados Unidos Mexicanos y, para cualquier
          controversia, las partes se someten a los tribunales competentes de Minatitlán, Veracruz, sin perjuicio de los derechos que te otorga la Ley Federal de Protección al
          Consumidor.
        </p>
        <p>Para cualquier duda escríbenos a {mail} o por WhatsApp al <a href={`https://wa.me/${LEGAL.whatsappLink}`} target="_blank" rel="noopener noreferrer">{LEGAL.whatsapp}</a>.</p>
        <p>
          <strong>Fecha de última actualización:</strong> {LEGAL.updated}.
        </p>
      </Section>
    </LegalPage>
  );
}
