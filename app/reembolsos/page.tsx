import type { Metadata } from 'next';
import { LegalPage, Seccion, RESPONSABLE } from '@/components/legal/LegalPage';

export const metadata: Metadata = { title: 'Reembolsos — Vínculo' };

export default function Reembolsos() {
  return (
    <LegalPage
      titulo="Política de reembolsos"
      intro="Probar Vínculo no debería darte miedo. Por eso tienes una prueba gratis y, además, una garantía."
    >
      <Seccion titulo="1. Prueba gratis de 7 días">
        <p>
          Entras sin pagar durante 7 días. Si cancelas dentro de ese tiempo, no se te cobra nada. Antes del primer cobro, revisa la fecha exacta en el correo de Hotmart.
        </p>
      </Seccion>

      <Seccion titulo="2. Garantía de 30 días">
        <p>
          Si pagaste y Vínculo no es para ti, puedes pedir la devolución completa de tu dinero dentro de los 30 días siguientes a tu compra, sin tener que dar explicaciones largas.
        </p>
      </Seccion>

      <Seccion titulo="Cómo pedirlo">
        <p>
          Puedes solicitarlo directamente en Hotmart desde tu compra, o escribirnos a {RESPONSABLE.correo} con el correo con el que compraste y lo gestionamos por ti. La devolución la procesa Hotmart y llega por el mismo medio de pago; el tiempo en reflejarse depende de tu banco o tarjeta.
        </p>
      </Seccion>

      <Seccion titulo="Qué pasa con tu acceso">
        <p>
          Cuando el reembolso se confirma, tu acceso a la aplicación se cierra automáticamente. Tu Diario no se borra a menos que lo pidas.
        </p>
      </Seccion>

      <Seccion titulo="Cancelar vs. reembolsar">
        <p>
          Cancelar detiene los cobros futuros y conservas el acceso hasta el final del periodo pagado. Reembolsar devuelve el dinero y cierra el acceso. Puedes hacer lo que prefieras.
        </p>
      </Seccion>
    </LegalPage>
  );
}
