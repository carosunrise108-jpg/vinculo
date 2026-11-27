// Persistencia antes del login (Modelo 2 anónimo): las respuestas del recorrido de inicio viven
// en localStorage hasta que la persona entra a su cuenta y se suben a Supabase. Es solo texto
// que ella eligió: se trata como dato de interfaz, no como fuente de verdad de producción.

import type { RespuestasInicio } from '@/lib/punto-de-partida';

export const KEY_INICIO = 'vinculo_inicio_v3';

/** Devuelve false si localStorage no está disponible (modo privado, cupo lleno, etc.)
 * para que la pantalla que llama pueda mostrar un aviso en vez de fallar en silencio. */
export function guardarRespuestasInicio(r: RespuestasInicio): boolean {
  try {
    window.localStorage.setItem(KEY_INICIO, JSON.stringify(r));
    return true;
  } catch {
    return false;
  }
}

export function leerRespuestasInicio(): RespuestasInicio {
  try {
    const raw = window.localStorage.getItem(KEY_INICIO);
    return raw ? (JSON.parse(raw) as RespuestasInicio) : {};
  } catch {
    return {};
  }
}
