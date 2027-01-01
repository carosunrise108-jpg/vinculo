'use client';

// El Mapa como mapa de PROGRESO (reenfoque aprobado 2026-11-23, docs/copy/nuevo-enfoque-borrador.md):
// una espiral que nace en "Tú" y crece nodo a nodo con cada práctica. Cada etapa del Camino es un
// tramo de la espiral con su color; cada vuelta completada suma un anillo alrededor del centro.
// La cámara se aleja sola cuando se abren más etapas: el mapa literalmente "se extiende".
// Sale solo de datos que ya existen (RegistroApp + prácticas por etapa): sin tablas nuevas.

import { motion } from 'motion/react';
import { useReducedMotion } from '@/components/useReducedMotion';
import { ETAPAS, type RegistroApp } from '@/components/app/storage';
import { ETAPAS_DISPONIBLES, practicasDeEtapa } from '@/lib/practicas';

const COLOR_ETAPA: Record<number, string> = {
  1: 'var(--accent)', // Quietud — Noche
  2: 'var(--accent-cielo)', // Presencia — Cielo
  3: 'var(--accent-2)', // Raíz — Alba
  4: 'var(--accent-3)', // Apertura — Lila
  5: 'var(--accent-luz)', // Vínculo — Luz
};

const POR_ETAPA = 7;
const PASO_ANGULO = 0.62;
const RADIO_INICIAL = 50;
const AVANCE_RADIAL = 3.4;

type EstadoNodo = 'hecho' | 'hoy' | 'pendiente' | 'proximo';

interface Nodo {
  t: number;
  etapa: number;
  estado: EstadoNodo;
}

const posicion = (t: number) => {
  const theta = t * PASO_ANGULO - Math.PI / 2;
  const r = RADIO_INICIAL + t * AVANCE_RADIAL;
  // Redondeado: Math.cos/sin pueden diferir en el último decimal entre servidor y navegador (hidratación).
  const redondear = (v: number) => Math.round(v * 100) / 100;
  return { x: redondear(r * Math.cos(theta)), y: redondear(r * Math.sin(theta)), r };
};

/** Solo se dibujan las etapas abiertas y, tenue, la siguiente (la promesa de lo que viene). */
function construirNodos(registro: RegistroApp | null): Nodo[] {
  const etapaActual = registro?.etapaActual ?? 1;
  const hechoHoy = registro?.pasoHoyEstado === 'hecho';
  const hechasEnVuelta = registro ? Math.max(0, registro.practicaActual - 1) + (hechoHoy ? 1 : 0) : 0;
  const ultimaAbierta = Math.max(...Array.from(ETAPAS_DISPONIBLES));

  const nodos: Nodo[] = [];
  ETAPAS.forEach((e) => {
    if (e.numero > ultimaAbierta + 1) return;
    const total = practicasDeEtapa(e.numero).length || POR_ETAPA;
    for (let i = 0; i < POR_ETAPA; i++) {
      const t = (e.numero - 1) * POR_ETAPA + i;
      let estado: EstadoNodo;
      if (!ETAPAS_DISPONIBLES.has(e.numero)) estado = 'proximo';
      else if (e.numero < etapaActual) estado = 'hecho';
      else if (e.numero > etapaActual) estado = 'pendiente';
      else if (i < Math.min(hechasEnVuelta, total)) estado = 'hecho';
      else if (i === Math.min(hechasEnVuelta, total - 1) && !hechoHoy) estado = 'hoy';
      else estado = 'pendiente';
      nodos.push({ t, etapa: e.numero, estado });
    }
  });
  return nodos;
}

export function resumenProgreso(registro: RegistroApp | null) {
  const nodos = construirNodos(registro).filter((n) => n.estado !== 'proximo');
  return {
    hechos: nodos.filter((n) => n.estado === 'hecho').length,
    total: nodos.length,
    vueltas: Math.max(0, (registro?.vuelta ?? 1) - 1),
  };
}

export function MapaProgreso({ registro }: { registro: RegistroApp | null }) {
  const reducir = useReducedMotion();
  const nodos = construirNodos(registro);
  const vueltas = Math.min(3, Math.max(0, (registro?.vuelta ?? 1) - 1));
  const { hechos, total } = resumenProgreso(registro);

  const tMax = Math.max(...nodos.map((n) => n.t));
  const mitad = Math.max(104, posicion(tMax).r + 40); // media altura de la "cámara"
  const u = mitad / 171; // unidad: mantiene el tamaño en pantalla al acercar/alejar

  // El hilo de la espiral, muestreado fino (curva real, no una poligonal entre nodos).
  const hilo = Array.from({ length: Math.ceil(tMax / 0.15) + 1 }, (_, k) => {
    const p = posicion(Math.min(k * 0.15, tMax));
    return `${k === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox={`${-mitad} ${-mitad} ${mitad * 2} ${mitad * 2}`}
      width="100%"
      role="img"
      aria-label={`Tu mapa: ${hechos} de ${total} prácticas de las etapas abiertas, ${vueltas} vueltas completas.`}
      className="block h-auto w-full"
    >
      <path d={hilo} fill="none" stroke="var(--text-primary)" strokeOpacity="0.3" strokeWidth={1.2 * u} strokeDasharray={`${3 * u} ${5 * u}`} />

      {/* Un anillo por vuelta completada: el mapa nunca "se llena", siempre gana profundidad. */}
      {Array.from({ length: vueltas }).map((_, i) => (
        <circle key={i} cx={0} cy={0} r={(27 + i * 6) * u} fill="none" stroke="var(--accent-2)" strokeOpacity={0.9 - i * 0.25} strokeWidth={1.6 * u} />
      ))}
      <circle cx={0} cy={0} r={22 * u} fill="var(--accent-2)" />
      <text x={0} y={5 * u} textAnchor="middle" fontSize={14 * u} fontWeight="600" fill="var(--text-primary)">
        Tú
      </text>

      {nodos.map((n) => {
        const { x, y } = posicion(n.t);
        const color = COLOR_ETAPA[n.etapa];
        if (n.estado === 'proximo') {
          return <circle key={n.t} cx={x} cy={y} r={3.5 * u} fill={color} fillOpacity="0.35" />;
        }
        if (n.estado === 'pendiente') {
          return <circle key={n.t} cx={x} cy={y} r={6 * u} fill="var(--surface)" stroke={color} strokeWidth={1.6 * u} strokeDasharray={`${2 * u} ${3 * u}`} />;
        }
        if (n.estado === 'hoy') {
          return (
            <g key={n.t}>
              {!reducir && (
                <motion.circle
                  cx={x}
                  cy={y}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.6 * u}
                  initial={{ r: 9 * u, opacity: 0.8 }}
                  animate={{ r: 17 * u, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
              )}
              <circle cx={x} cy={y} r={9 * u} fill="var(--surface)" stroke={color} strokeWidth={3 * u} />
            </g>
          );
        }
        return (
          <motion.circle
            key={n.t}
            cx={x}
            cy={y}
            fill={color}
            initial={reducir ? { r: 8 * u } : { r: 0 }}
            animate={{ r: 8 * u }}
            transition={{ duration: 0.32, delay: reducir ? 0 : 0.05 * n.t, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}
    </svg>
  );
}

export function LeyendaEtapas() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] text-[var(--text-secondary)]">
      {ETAPAS.map((e) => {
        const abierta = ETAPAS_DISPONIBLES.has(e.numero);
        return (
          <li key={e.numero} className={`flex items-center gap-2 ${abierta ? '' : 'opacity-60'}`}>
            <span className="size-3 shrink-0 rounded-full" style={{ background: COLOR_ETAPA[e.numero], opacity: abierta ? 1 : 0.4 }} />
            {e.nombre}
            {!abierta && <span className="text-[12px] text-[var(--text-tertiary)]">· pronto</span>}
          </li>
        );
      })}
    </ul>
  );
}
