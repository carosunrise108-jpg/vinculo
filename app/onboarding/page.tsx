'use client';

// RECORRIDO DE INICIO — Vínculo (reenfoque aprobado 2026-11-23): Bienvenida → 7 preguntas
// sobre el punto de partida → resultado con la primera semilla del Mapa, antes de la
// pantalla de planes. Contenido: lib/punto-de-partida.ts.
//
// Modelo 2 anónimo (ESTADO.md): sin registro aquí — las respuestas viven en
// localStorage (components/funnel/storage.ts) hasta el login post-paywall.

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Clock, Play, Sprout } from 'lucide-react';
import { IconChip } from '@/components/landing/ui';
import { VinculoSimbolo } from '@/components/brand/simbolo';
import { MapaProgreso } from '@/components/brand/mapa-progreso';
import { CartaConexion } from '@/components/brand/carta-conexion';
import { FunnelHeader, BarraProgreso, ChipOpcion, PantallaPregunta, FunnelCta } from '@/components/funnel/ui';
import { guardarRespuestasInicio } from '@/components/funnel/storage';
import {
  PREGUNTAS,
  motivoDe,
  TITULAR_RESULTADO,
  FRASE_MOMENTO,
  RESPUESTA_OBSTACULO,
  type RespuestasInicio,
} from '@/lib/punto-de-partida';
import { practicaDe } from '@/lib/practicas';

type Paso = 'bienvenida' | number | 'resultado'; // number = índice de pregunta (0-6)

export default function Onboarding() {
  const router = useRouter();
  const [paso, setPaso] = useState<Paso>('bienvenida');
  const [respuestas, setRespuestas] = useState<RespuestasInicio>({});
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [errorGuardado, setErrorGuardado] = useState(false);

  const elegir = (idPregunta: string, valor: string) => {
    if (seleccion !== null) return; // evita el doble toque mientras avanza
    setSeleccion(valor);
    setTimeout(() => {
      const nuevas = { ...respuestas, [idPregunta]: valor };
      setRespuestas(nuevas);
      setSeleccion(null);
      if (typeof paso === 'number' && paso < PREGUNTAS.length - 1) {
        setPaso(paso + 1);
      } else {
        setErrorGuardado(!guardarRespuestasInicio(nuevas));
        setPaso('resultado');
      }
    }, 300);
  };

  const atras = () => {
    setSeleccion(null);
    if (typeof paso === 'number' && paso > 0) setPaso(paso - 1);
  };

  return (
    <div className="min-h-dvh bg-[var(--bg)] [font-family:var(--font-body)]">
      {paso !== 'bienvenida' && paso !== 'resultado' && (
        <div className="mx-auto flex min-h-dvh w-full max-w-[520px] flex-col px-4">
          <FunnelHeader
            onCerrar={() => {
              if (window.confirm('¿Seguro que quieres salir? Vas a perder tus respuestas de hoy.')) {
                router.push('/');
              }
            }}
          />
          <BarraProgreso
            pct={((paso + 1) / PREGUNTAS.length) * 100}
            onAtras={paso > 0 ? atras : undefined}
            label={`${paso + 1}/${PREGUNTAS.length}`}
          />
          <AnimatePresence mode="wait">
            {PREGUNTAS.map((p, i) =>
              i === paso ? (
                <PantallaPregunta
                  key={p.id}
                  pregunta={p.texto}
                  acento={p.acento}
                  kicker="Tu punto de partida"
                  piePersonalizado="No hay respuestas correctas. Elige la que más se parezca a ti."
                >
                  {p.opciones.map((op, oi) => (
                    <ChipOpcion
                      key={op.valor}
                      index={oi}
                      label={op.label}
                      seleccionado={seleccion === op.valor}
                      onClick={() => elegir(p.id, op.valor)}
                    />
                  ))}
                </PantallaPregunta>
              ) : null
            )}
          </AnimatePresence>
        </div>
      )}

      {paso === 'bienvenida' && <PantallaBienvenida onComenzar={() => setPaso(0)} />}

      {paso === 'resultado' && (
        <PantallaResultado
          respuestas={respuestas}
          errorGuardado={errorGuardado}
          onEmpezarCamino={() => router.push('/paywall')}
        />
      )}
    </div>
  );
}

function PantallaBienvenida({ onComenzar }: { onComenzar: () => void }) {
  return (
    <div
      className="relative flex min-h-dvh flex-col overflow-hidden px-6 pt-16 pb-10"
      style={{ background: 'var(--gradient-amanecer)', color: 'var(--surface)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[14%] size-64 -translate-x-1/2 rounded-full blur-md"
        style={{
          background:
            'radial-gradient(circle at 42% 60%, var(--accent-2) 0%, var(--accent-3) 38%, color-mix(in oklab, var(--accent-cielo) 60%, transparent) 62%, transparent 75%)',
        }}
      />
      <div className="relative z-10 flex justify-center pt-14">
        <VinculoSimbolo size={56} color="var(--surface)" />
      </div>
      <div className="relative z-10 mt-auto flex flex-col items-center gap-4 pb-10 text-center">
        <h1 className="text-[64px] leading-none [font-family:var(--font-display)]">Vínculo</h1>
        <p className="max-w-[280px] text-[17px] font-light leading-relaxed">
          Aprende a meditar y haz que se vuelva tu hábito.
        </p>
      </div>
      <div className="relative z-10 flex flex-col gap-3.5">
        <FunnelCta onClick={onComenzar}>Encontrar mi punto de partida</FunnelCta>
        <a href="/login" className="flex h-11 items-center justify-center text-[15px] font-medium" style={{ color: 'var(--surface)' }}>
          Ya tengo cuenta
        </a>
      </div>
    </div>
  );
}

function PantallaResultado({
  respuestas,
  errorGuardado,
  onEmpezarCamino,
}: {
  respuestas: RespuestasInicio;
  errorGuardado: boolean;
  onEmpezarCamino: () => void;
}) {
  const reduce = useReducedMotion();
  const motivo = motivoDe(respuestas);
  const titular = TITULAR_RESULTADO[motivo];
  const primera = practicaDe(1, 1);
  const plan = [
    { icono: Play, titulo: 'Tu primera práctica', texto: primera ? `${primera.titulo} · ${primera.duracion}` : 'Quietud · 5 min' },
    { icono: Clock, titulo: 'Tu momento', texto: FRASE_MOMENTO[respuestas.momento ?? ''] ?? 'El que mejor te quede.' },
    { icono: Sprout, titulo: 'Para sostenerlo', texto: RESPUESTA_OBSTACULO[respuestas.obstaculo ?? ''] ?? RESPUESTA_OBSTACULO.dudas },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.3 }}
      className="mx-auto flex min-h-dvh w-full max-w-[520px] flex-col gap-6 px-6 pt-12 pb-8"
    >
      <div className="flex flex-col gap-2">
        <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)]">
          La semilla de tu Mapa
        </span>
        <h1 className="text-balance text-[32px] leading-[1.1] text-[var(--text-primary)] [font-family:var(--font-display)]">
          {titular.antes} <span className="italic text-[var(--accent)]">{titular.acento}</span>
        </h1>
      </div>

      <figure className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-[var(--surface)] p-4 shadow-[var(--shadow-1)]">
        <div className="mx-auto w-full max-w-[280px]">
          <MapaProgreso registro={null} />
        </div>
        <figcaption className="text-center text-[14px] leading-snug text-[var(--text-secondary)]">
          Empieza en ti. El punto que late es tu primera práctica: cada una que hagas enciende uno nuevo.
        </figcaption>
      </figure>

      <ul className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-[var(--surface)] p-5 shadow-[var(--shadow-1)]">
        {plan.map((p) => (
          <li key={p.titulo} className="flex items-start gap-3">
            <IconChip icon={p.icono} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-[var(--text-primary)]">{p.titulo}</p>
              <p className="mt-1 text-[14px] leading-snug text-[var(--text-secondary)]">{p.texto}</p>
            </div>
          </li>
        ))}
      </ul>

      <CartaConexion motivo={motivo} />

      {errorGuardado && (
        <p role="alert" className="text-center text-[13px] text-[var(--color-error)]">
          No pudimos guardar tus respuestas en este dispositivo — igual puedes seguir, solo tendrás que responder de
          nuevo si cierras la app.
        </p>
      )}

      <div className="flex-1" />
      <FunnelCta onClick={onEmpezarCamino}>Ver mi plan para empezar</FunnelCta>
    </motion.div>
  );
}
