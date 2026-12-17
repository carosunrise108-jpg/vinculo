// Respiraciones (pranayama) para los días sin meditación. Solo ritmos suaves y SIN retener el
// aire: la retención tiene contraindicaciones que la app no puede evaluar.

export type TecnicaId = 'pareja' | 'exhalacion' | 'alterna';

export interface Fase {
  texto: string;
  segundos: number;
  /** El círculo queda grande (inhalar) o pequeño (exhalar). */
  abre: boolean;
}

export interface Tecnica {
  id: TecnicaId;
  nombre: string;
  sanscrito: string;
  para: string;
  como: string;
  fases: Fase[];
}

export const TECNICAS: Tecnica[] = [
  {
    id: 'pareja',
    nombre: 'Respiración pareja',
    sanscrito: 'Sama Vritti',
    para: 'Para encontrar tu centro',
    como: 'Inhala y exhala por la nariz durante el mismo tiempo.',
    fases: [
      { texto: 'Inhala', segundos: 4, abre: true },
      { texto: 'Exhala', segundos: 4, abre: false },
    ],
  },
  {
    id: 'exhalacion',
    nombre: 'Exhalación larga',
    sanscrito: 'Visama Vritti',
    para: 'Para soltar el día',
    como: 'Inhala por la nariz y deja que el aire salga más despacio.',
    fases: [
      { texto: 'Inhala', segundos: 4, abre: true },
      { texto: 'Exhala', segundos: 6, abre: false },
    ],
  },
  {
    id: 'alterna',
    nombre: 'Fosas alternas',
    sanscrito: 'Nadi Shodhana',
    para: 'Para ordenar la mente',
    como: 'Con el pulgar y el anular, tapa una fosa de la nariz a la vez.',
    fases: [
      { texto: 'Inhala por la izquierda', segundos: 4, abre: true },
      { texto: 'Exhala por la derecha', segundos: 4, abre: false },
      { texto: 'Inhala por la derecha', segundos: 4, abre: true },
      { texto: 'Exhala por la izquierda', segundos: 4, abre: false },
    ],
  },
];

export const MINUTOS_MIN = 1;
export const MINUTOS_MAX = 15;

/** Empieza en 1 minuto y suma uno por cada 5 días respirados, hasta 10. Desde ahí, a mano. */
export function minutosSugeridos(diasRespirados: number): number {
  return Math.min(10, 1 + Math.floor(diasRespirados / 5));
}

export function faseEn(tecnica: Tecnica, segundo: number): Fase {
  const ciclo = tecnica.fases.reduce((t, f) => t + f.segundos, 0);
  let resto = segundo % ciclo;
  for (const fase of tecnica.fases) {
    if (resto < fase.segundos) return fase;
    resto -= fase.segundos;
  }
  return tecnica.fases[0];
}
