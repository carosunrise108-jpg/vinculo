import type { Metadata } from 'next';
import { LegalPage, Seccion, RESPONSABLE } from '@/components/legal/LegalPage';

export const metadata: Metadata = { title: 'Privacidad — Vínculo' };

export default function Privacidad() {
  return (
    <LegalPage
      titulo="Política de privacidad"
      intro="Lo que escribes en Vínculo es íntimo. Aquí te explicamos, sin palabras raras, qué guardamos, para qué, quién lo toca y cómo puedes pedir que lo borremos."
    >
      <Seccion titulo="Quién es responsable">
        <p>
          {RESPONSABLE.nombre}, desde {RESPONSABLE.pais}. Para cualquier tema de tus datos escríbenos a {RESPONSABLE.correo}.
        </p>
      </Seccion>

      <Seccion titulo="Qué datos guardamos">
        <ul className="list-disc pl-5">
          <li>Tu correo y tu nombre (cuando compras o entras con Google).</li>
          <li>Tus respuestas del recorrido de inicio (por qué quieres meditar, tu momento y cómo te sientes).</li>
          <li>Tu avance en el Camino: etapa, vuelta, prácticas hechas y los días en que las hiciste.</li>
          <li>Los días en que haces una respiración, con qué ritmo y cuánto tiempo.</li>
          <li>Lo que escribes en tu Diario.</li>
          <li>El estado de tu suscripción (activa, en prueba, cancelada…). Los datos de tu tarjeta nunca pasan por nosotras: los maneja Hotmart.</li>
        </ul>
      </Seccion>

      <Seccion titulo="Para qué los usamos">
        <p>
          Solo para que Vínculo funcione: mostrarte tu Mapa, recordar en qué práctica vas, guardar tu Diario y darte acceso mientras tu suscripción esté vigente. No vendemos tus datos ni los usamos para publicidad. Vínculo no usa inteligencia artificial para leer tu Diario ni tus respuestas.
        </p>
      </Seccion>

      <Seccion titulo="Quién más interviene">
        <ul className="list-disc pl-5">
          <li><strong>Supabase</strong> — guarda tu cuenta y tus datos de forma protegida.</li>
          <li><strong>Vercel</strong> — aloja la aplicación.</li>
          <li><strong>Hotmart</strong> — cobra la suscripción y nos avisa si está activa, cancelada o reembolsada.</li>
          <li><strong>Google</strong> — solo si eliges entrar con tu cuenta de Google.</li>
        </ul>
        <p>Para mostrarte los precios en tu moneda miramos el país desde el que te conectas. No lo guardamos.</p>
        <p>Estos servicios pueden procesar datos en servidores fuera de tu país. Los usamos porque ofrecen medidas de seguridad estándar de la industria.</p>
      </Seccion>

      <Seccion titulo="Tu Diario es tuyo">
        <p>
          Tu Diario solo se muestra a tu cuenta. Aplicamos reglas de seguridad en la base de datos para que nadie más que tú pueda leerlo desde la aplicación. Por la naturaleza del servicio, quien administra la plataforma técnicamente podría acceder a la base de datos; nos comprometemos a no hacerlo salvo que tú lo pidas para resolver un problema.
        </p>
      </Seccion>

      <Seccion titulo="Cookies">
        <p>
          Usamos únicamente cookies necesarias para mantener tu sesión iniciada. No usamos cookies de publicidad ni de seguimiento.
        </p>
      </Seccion>

      <Seccion titulo="Tus derechos">
        <p>
          Puedes pedirnos ver, corregir o borrar tus datos, o cerrar tu cuenta, escribiendo a {RESPONSABLE.correo}. Respondemos en un máximo de 15 días hábiles. Si borramos tu cuenta, se elimina también tu Diario y tu avance. Cancelar la suscripción en Hotmart no borra tus datos por sí sola: pídenos el borrado si lo quieres.
        </p>
      </Seccion>

      <Seccion titulo="Edad">
        <p>Vínculo es para personas mayores de 18 años.</p>
      </Seccion>

      <Seccion titulo="Cambios">
        <p>Si cambiamos esta política de forma importante, te avisaremos por correo antes de que aplique.</p>
      </Seccion>
    </LegalPage>
  );
}
