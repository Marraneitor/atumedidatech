import type { Metadata } from 'next';
import LegalPage, { A, List, Section } from '@/components/LegalPage';
import { SITE } from '@/lib/config';

const L = SITE.legal;
const C = SITE.contact;

export const metadata: Metadata = {
  title: 'Términos y condiciones · A TU MEDIDA TECH',
  description: 'Términos y condiciones de uso del sitio atumedidatech.online y de los servicios de chatbots para negocios de A TU MEDIDA TECH.',
  alternates: { canonical: '/terminos-y-condiciones' },
};

export default function Terminos() {
  return (
    <LegalPage
      title="Términos y condiciones"
      intro={
        <p>
          Estos términos regulan el uso del sitio atumedidatech.online y la contratación de los servicios de A TU MEDIDA TECH. Al usar el sitio o
          contratar un servicio, aceptas estos términos.
        </p>
      }
    >
      <Section title="1. Titular">
        <p>
          El sitio y los servicios son operados por <strong className="text-ink">{L.holder} ({L.brand})</strong>, RFC {L.rfc}, con domicilio en{' '}
          {L.address}. Teléfono {C.phoneDisplay}, WhatsApp {C.waDisplay} y correo <A href={`mailto:${C.email}`}>{C.email}</A>.
        </p>
      </Section>

      <Section title="2. Uso del sitio">
        <List
          items={[
            'El sitio es informativo: muestra nuestros servicios, portafolio y precios de referencia, y te permite contactarnos o agendar una llamada.',
            'Te comprometes a usarlo de forma lícita y a no intentar dañarlo, acceder a áreas privadas ni interferir con su funcionamiento.',
            'Los textos, diseños, logotipos y código del sitio son propiedad del titular o se usan con autorización. No puedes copiarlos ni reutilizarlos sin permiso por escrito.',
            'Las capturas del portafolio pertenecen a proyectos reales y se muestran con fines de demostración.',
          ]}
        />
      </Section>

      <Section title="3. Servicios de chatbots para negocios">
        <List
          items={[
            'Configuramos y operamos chatbots y automatizaciones de mensajes para negocios, usando WhatsApp Business Platform (Cloud API) de Meta y otros canales como Messenger e Instagram.',
            'El cliente (el negocio) es responsable de contar con un número y una cuenta de WhatsApp Business válidos, de cumplir las políticas de comercio y de mensajería de Meta, y de obtener el consentimiento de sus propios clientes para escribirles.',
            'El cliente es responsable del contenido de los mensajes, precios e información que nos pide publicar o responder en su nombre.',
            'Los datos de los clientes del negocio se tratan conforme a nuestro aviso de privacidad, solo para prestar el servicio.',
            'Meta puede cambiar, limitar o suspender sus servicios o cobrar por conversación. Esas decisiones y cargos son ajenos a nosotros y no constituyen un incumplimiento de nuestra parte.',
          ]}
        />
      </Section>

      <Section title="4. Cotizaciones, precios y pagos">
        <List
          items={[
            'Los precios del sitio son de referencia, en pesos mexicanos y, salvo que se indique otra cosa, más IVA. El precio final es el de la cotización que te enviamos.',
            'Las promociones aplican solo en las fechas y servicios indicados.',
            'Los servicios con mensualidad se cobran por adelantado y no tienen plazos forzosos: puedes cancelar avisando antes de la siguiente fecha de pago.',
            'Si un pago no se cubre a tiempo, podemos pausar el servicio hasta regularizarlo.',
          ]}
        />
      </Section>

      <Section title="5. Entregas y garantía">
        <p>
          Los tiempos de entrega se acuerdan en cada cotización y dependen de que el cliente envíe a tiempo la información y los accesos necesarios.
          Corregimos sin costo los errores atribuibles a nuestro trabajo durante los 30 días siguientes a la entrega. Los cambios nuevos o adicionales
          se cotizan por separado.
        </p>
      </Section>

      <Section title="6. Limitación de responsabilidad">
        <p>
          Trabajamos para que el sitio y los chatbots funcionen de forma continua, pero no garantizamos que estén libres de interrupciones causadas por
          terceros, como Meta, proveedores de internet o de hosting. No somos responsables de daños indirectos ni de pérdidas derivadas del mal uso de
          los servicios por parte del cliente o de sus usuarios.
        </p>
      </Section>

      <Section title="7. Privacidad">
        <p>
          El tratamiento de datos personales se rige por nuestro <A href="/aviso-de-privacidad">Aviso de privacidad</A>. Para borrar tus datos, consulta{' '}
          <A href="/eliminacion-de-datos">Eliminación de datos</A>.
        </p>
      </Section>

      <Section title="8. Cambios y legislación aplicable">
        <p>
          Podemos actualizar estos términos; la versión vigente es la publicada en esta página con su fecha de actualización. Estos términos se rigen por
          las leyes de los Estados Unidos Mexicanos y, para cualquier controversia, las partes se someten a los tribunales competentes de Minatitlán,
          Veracruz, renunciando a cualquier otro fuero.
        </p>
        <p>
          Fecha de última actualización: <strong className="text-ink">{L.updated}</strong>.
        </p>
      </Section>
    </LegalPage>
  );
}
