import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, Seccion, RESPONSABLE } from '@/components/legal/LegalPage';

export const metadata: Metadata = { title: 'Términos y condiciones — Vínculo' };

export default function Terminos() {
  return (
    <LegalPage
      titulo="Términos y condiciones"
      intro="Estas son las reglas simples para usar Vínculo. Al crear tu cuenta o comprar, las aceptas."
    >
      <Seccion titulo="Qué es Vínculo">
        <p>
          Una aplicación de acompañamiento personal para aprender a meditar: un Mapa que crece con tu práctica, un Camino de prácticas guiadas (audios, escritura y ejercicios) y un Diario. Es un espacio de bienestar y autoconocimiento.
        </p>
        <p>
          <strong>No es terapia, ni un servicio médico o psicológico, y no reemplaza a un profesional.</strong> Lee el <Link href="/aviso-importante" className="underline underline-offset-4">aviso importante</Link>.
        </p>
      </Seccion>

      <Seccion titulo="Tu suscripción">
        <ul className="list-disc pl-5">
          <li>El acceso se vende por suscripción mensual o anual a través de Hotmart.</li>
          <li>Empiezas con 7 días de prueba gratis. Si no cancelas antes de que terminen, Hotmart hace el primer cobro y la suscripción se renueva automáticamente cada mes o cada año.</li>
          <li>Puedes cancelar cuando quieras desde tu cuenta de Hotmart (el correo de compra trae el enlace). Conservas el acceso hasta el final del periodo ya pagado.</li>
          <li>Si un pago falla, tienes unos días de gracia antes de que se pause el acceso.</li>
          <li>Reembolsos: ver la <Link href="/reembolsos" className="underline underline-offset-4">política de reembolsos</Link>.</li>
        </ul>
      </Seccion>

      <Seccion titulo="Uso aceptable">
        <ul className="list-disc pl-5">
          <li>Tu cuenta es personal: no la compartas ni la revendas.</li>
          <li>Los audios y textos de Vínculo son propiedad de su titular: no los copies, redistribuyas ni publiques.</li>
          <li>No intentes acceder a cuentas ajenas ni vulnerar la seguridad del servicio.</li>
        </ul>
        <p>Podemos suspender cuentas que incumplan estas reglas.</p>
      </Seccion>

      <Seccion titulo="Responsabilidad">
        <p>
          Las prácticas son orientación general y tú decides si y cómo las haces. Si una práctica te incomoda, puedes parar en cualquier momento. En la medida que la ley lo permite, no somos responsables por decisiones que tomes a partir del contenido. Hacemos lo posible por que el servicio esté siempre disponible, pero no garantizamos que no habrá interrupciones.
        </p>
      </Seccion>

      <Seccion titulo="Cambios en el servicio">
        <p>Podemos mejorar, agregar o reorganizar contenido. Si hay un cambio importante en estos términos, te avisaremos por correo.</p>
      </Seccion>

      <Seccion titulo="Ley aplicable y contacto">
        <p>
          Estos términos se rigen por las leyes de {RESPONSABLE.pais}. Si tienes un problema, escríbenos primero a {RESPONSABLE.correo} y buscamos resolverlo contigo.
        </p>
      </Seccion>
    </LegalPage>
  );
}
