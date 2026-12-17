import type { Metadata } from 'next';
import { LegalPage, Seccion, RESPONSABLE } from '@/components/legal/LegalPage';
import { NOTA_NO_TERAPIA } from '@/lib/practicas';

export const metadata: Metadata = { title: 'Aviso importante — Vínculo' };

export default function AvisoImportante() {
  return (
    <LegalPage
      titulo="Aviso importante"
      intro="Queremos acompañarte bien, y eso incluye ser claras con lo que Vínculo es y lo que no es."
    >
      <Seccion titulo="Vínculo no es terapia">
        <p>{NOTA_NO_TERAPIA}</p>
      </Seccion>

      <Seccion titulo="Si te sientes mal de verdad">
        <p>
          Si tienes pensamientos de hacerte daño, o sientes que no puedes más, busca ayuda ahora: habla con una persona de confianza, acude a urgencias o llama a la línea de atención en crisis de tu país. No tienes que pasar por esto a solas.
        </p>
        <ul className="list-disc pl-5">
          <li>Colombia: Línea 106 (salud mental, Bogotá) o 123.</li>
          <li>México: Línea de la Vida, 800 911 2000.</li>
          <li>Argentina: Centro de Asistencia al Suicida, 135 (desde Buenos Aires) o (011) 5275-1135.</li>
          <li>Chile: *4141 (salud mental) o 600 360 7777.</li>
          <li>España: 024.</li>
        </ul>
        <p className="text-[13px]">Estos números pueden cambiar; confírmalos en la web oficial de salud de tu país.</p>
      </Seccion>

      <Seccion titulo="Si una práctica te remueve">
        <p>
          Es normal sentir emociones al quedarte en silencio o al escribir. Pero puedes parar en cualquier momento. Escucharte también incluye cuidarte. Si algo se vuelve muy pesado, pausa y busca compañía profesional.
        </p>
      </Seccion>

      <Seccion titulo="Sobre el contenido">
        <p>
          Las prácticas están pensadas para personas adultas en un momento de su vida en que buscan conocerse y conectar. No sustituyen un diagnóstico ni un tratamiento. Para dudas, escríbenos a {RESPONSABLE.correo}.
        </p>
      </Seccion>
    </LegalPage>
  );
}
