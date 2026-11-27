// El recorrido de inicio de Vínculo — 7 preguntas sobre el PUNTO DE PARTIDA para aprender a
// meditar (reenfoque aprobado 2026-11-23, docs/copy/nuevo-enfoque-borrador.md). Reemplaza al
// test de 12 preguntas en 5 categorías. No puntúa ni diagnostica: con las respuestas se arma
// la primera semilla del Mapa, un resumen del plan y una carta.
//
// Regla de honestidad: cada cosa que se le devuelve a la persona sale de lo que respondió y
// solo promete lo que la app hace hoy (no hay recordatorios ni prácticas a la medida todavía).

export type IdPregunta = 'motivo' | 'experiencia' | 'obstaculo' | 'tarde' | 'voz' | 'momento' | 'deseo';

export interface Opcion {
  valor: string;
  label: string;
}

export interface Pregunta {
  id: IdPregunta;
  texto: string;
  acento?: string;
  opciones: Opcion[];
}

export const PREGUNTAS: Pregunta[] = [
  {
    id: 'motivo',
    texto: '¿Qué te trae hoy a meditar?',
    acento: 'a meditar',
    opciones: [
      { valor: 'mente', label: 'Mi mente no para' },
      { valor: 'descanso', label: 'Necesito bajar el ritmo' },
      { valor: 'sola', label: 'Quiero sentirme bien estando sola' },
      { valor: 'emociones', label: 'Quiero entender lo que siento' },
    ],
  },
  {
    id: 'experiencia',
    texto: '¿Has meditado antes?',
    acento: 'antes',
    opciones: [
      { valor: 'nunca', label: 'Nunca' },
      { valor: 'abandone', label: 'Lo intenté y lo dejé' },
      { valor: 'aveces', label: 'A veces' },
      { valor: 'seguido', label: 'Sí, con frecuencia' },
    ],
  },
  {
    id: 'obstaculo',
    texto: '¿Qué es lo que más te frena para sostenerlo?',
    acento: 'te frena',
    opciones: [
      { valor: 'olvido', label: 'Se me olvida' },
      { valor: 'distraigo', label: 'Me distraigo mucho' },
      { valor: 'tiempo', label: 'Siento que no tengo tiempo' },
      { valor: 'dudas', label: 'No sé si lo hago bien' },
    ],
  },
  {
    id: 'tarde',
    texto: 'Cuando pasas una tarde a solas, ¿qué sientes con más frecuencia?',
    acento: '¿qué sientes con más frecuencia?',
    opciones: [
      { valor: 'calma', label: 'Calma, me hace bien' },
      { valor: 'depende', label: 'Depende mucho del día' },
      { valor: 'inquietud', label: 'Inquietud, busco distraerme' },
      { valor: 'vacio', label: 'Vacío, como si faltara algo' },
    ],
  },
  {
    id: 'voz',
    texto: 'Cuando algo te sale mal, ¿cómo te hablas a ti misma?',
    acento: '¿cómo te hablas a ti misma?',
    opciones: [
      { valor: 'paciencia', label: 'Con paciencia, como a alguien que quiero' },
      { valor: 'mezcla', label: 'A veces duro, a veces suave' },
      { valor: 'duro', label: 'Casi siempre duro' },
      { valor: 'evito', label: 'Prefiero no pensarlo' },
    ],
  },
  {
    id: 'momento',
    texto: '¿Cuál sería tu momento para practicar?',
    acento: 'tu momento',
    opciones: [
      { valor: 'manana', label: 'Al despertar' },
      { valor: 'mediodia', label: 'En una pausa del día' },
      { valor: 'tarde', label: 'Al terminar mi jornada' },
      { valor: 'noche', label: 'Antes de dormir' },
    ],
  },
  {
    id: 'deseo',
    texto: '¿Qué te gustaría empezar a sentir?',
    acento: 'empezar a sentir',
    opciones: [
      { valor: 'calma', label: 'Más calma' },
      { valor: 'compania', label: 'Gusto por estar conmigo' },
      { valor: 'carino', label: 'Que me hablo con más cariño' },
      { valor: 'constancia', label: 'Que por fin lo sostengo' },
    ],
  },
];

export type Motivo = 'mente' | 'descanso' | 'sola' | 'emociones';

/** id de pregunta -> valor de la opción elegida. */
export type RespuestasInicio = Partial<Record<IdPregunta, string>>;

export function motivoDe(r: RespuestasInicio): Motivo {
  const m = r.motivo;
  return m === 'mente' || m === 'descanso' || m === 'emociones' ? m : 'sola';
}

export const TITULAR_RESULTADO: Record<Motivo, { antes: string; acento: string }> = {
  mente: { antes: 'Empezamos por darle a tu mente', acento: 'un lugar donde parar' },
  descanso: { antes: 'Empezamos por regalarte', acento: 'una pausa de verdad' },
  sola: { antes: 'Empezamos por que estar contigo', acento: 'se sienta bien' },
  emociones: { antes: 'Empezamos por escuchar', acento: 'lo que sientes' },
};

export const FRASE_MOMENTO: Record<string, string> = {
  manana: 'Al despertar, antes de mirar el celular.',
  mediodia: 'En una pausa de tu día.',
  tarde: 'Al terminar tu jornada, para cerrar el día.',
  noche: 'Antes de dormir.',
};

export const RESPUESTA_OBSTACULO: Record<string, string> = {
  olvido: 'Pégalo a algo que ya haces todos los días: así no dependes de acordarte.',
  distraigo: 'Distraerte es parte de meditar. Volver, una y otra vez, es la práctica.',
  tiempo: 'Tu primera práctica dura 5 minutos. No necesitas más para empezar.',
  dudas: 'No hay una forma perfecta. Si te sentaste a intentarlo, lo estás haciendo.',
};

export interface Carta {
  titulo: string;
  porQue: string;
  beneficios: string[];
  invitacion: string;
}

export const POR_QUE_MEDITAR =
  'Meditar no es dejar la mente en blanco ni volverte otra persona. Es practicar, un rato cada día, el volver a ti. Al principio cuesta, como todo lo que se aprende, y está bien.';

export const CARTAS: Record<Motivo, Carta> = {
  mente: {
    titulo: 'Para tu mente que no para',
    porQue:
      'Pensar mucho no es un defecto: tu mente intenta cuidarte. El problema es cuando no encuentras dónde descansar de ella. No vamos a pelear con tus pensamientos; vamos a aprender a mirarlos pasar.',
    beneficios: [
      'Notar cuándo te fuiste con un pensamiento y saber volver.',
      'Tener la respiración como un lugar al que regresar.',
      'Un momento del día que no le pertenece a la lista de pendientes.',
    ],
    invitacion: 'Querida tú: no tienes que callar nada. Solo siéntate un rato conmigo.',
  },
  descanso: {
    titulo: 'Para bajar el ritmo',
    porQue:
      'Cuando los días van corriendo, parar puede sentirse raro, casi como perder el tiempo. Pero la pausa también se aprende. Aquí no tienes que rendir ni lograr nada.',
    beneficios: [
      'Un rato sin pantallas que es solo tuyo.',
      'Notar dónde estás cargando el día en el cuerpo y soltar lo que puedas.',
      'Cerrar o abrir tu día con intención.',
    ],
    invitacion: 'Querida tú: ya hiciste bastante. Este rato no se tiene que ganar.',
  },
  sola: {
    titulo: 'Para volver a ti',
    porQue:
      'A veces la soledad que más pesa no es la de estar sin gente, sino la de sentirse lejos de una misma. Meditar es una forma de acompañarte, sin llenar el silencio con ruido.',
    beneficios: [
      'Practicar estar a solas sin salir corriendo a distraerte.',
      'Escuchar lo que sientes y lo que de verdad quieres.',
      'Ir conociendo tu propia compañía, a tu ritmo.',
    ],
    invitacion: 'Querida tú: hay alguien que te está esperando, y eres tú. Aquí te acompaño.',
  },
  emociones: {
    titulo: 'Para escuchar lo que sientes',
    porQue:
      'Muchas aprendimos a seguir adelante sin preguntarnos cómo estamos. Antes de entender una emoción hay que poder quedarse un momento con ella, con curiosidad y sin juzgarte.',
    beneficios: [
      'Hacer una pausa antes de reaccionar.',
      'Ponerle nombre a lo que hay en ti y escribirlo en tu Diario.',
      'Tratarte con más paciencia cuando lo que sientes es incómodo.',
    ],
    invitacion: 'Querida tú: todo lo que sientes puede llegar aquí. Vamos despacio.',
  },
};

/** Línea de la pantalla de planes: retoma el motivo con el que llegó, sin dramatizar. */
export const FRASE_PLANES: Record<Motivo, string> = {
  mente: 'Llegaste porque tu mente no para. Tu primera práctica es de 5 minutos.',
  descanso: 'Llegaste porque necesitas bajar el ritmo. Tu primera práctica es de 5 minutos.',
  sola: 'Llegaste porque quieres sentirte bien contigo. Tu primera práctica es de 5 minutos.',
  emociones: 'Llegaste porque quieres entender lo que sientes. Tu primera práctica es de 5 minutos.',
};
