'use client';

// Pantalla completa de respiración: elegir ritmo y minutos → respirar guiada → guardar el día.
// Fondo "Amanecer", el mismo de la Práctica (FICHA-ARTE v2).

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/components/useReducedMotion';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  faseEn, minutosSugeridos, vozIntro, MINUTOS_MAX, MINUTOS_MIN, TECNICAS, VOZ_CIERRE, type TecnicaId,
} from '@/lib/respiracion';
import { useVozRespiracion } from '@/components/app/useVozRespiracion';

const BOTON_CLARO =
  'flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--surface)] text-[15px] font-semibold text-[var(--text-primary)] [touch-action:manipulation]';

function reloj(seg: number): string {
  return `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`;
}

export function PantallaRespiracion({
  diasRespirados,
  onGuardar,
  onCerrar,
}: {
  diasRespirados: number;
  onGuardar: (tecnica: TecnicaId, segundos: number) => Promise<boolean>;
  onCerrar: () => void;
}) {
  const sugeridos = minutosSugeridos(diasRespirados);
  const [tecnicaId, setTecnicaId] = useState<TecnicaId>('pareja');
  const [minutos, setMinutos] = useState(sugeridos);
  const [paso, setPaso] = useState<'elegir' | 'intro' | 'respirar' | 'fin'>('elegir');
  const [segundo, setSegundo] = useState(0);
  const [errorGuardado, setErrorGuardado] = useState(false);
  const hechos = useRef(0);
  const reduce = useReducedMotion();

  const tecnica = TECNICAS.find((t) => t.id === tecnicaId)!;
  const total = minutos * 60;
  const { decir, callar } = useVozRespiracion([vozIntro(tecnicaId), ...tecnica.fases.map((f) => f.voz), VOZ_CIERRE]);

  const guardar = async () => {
    setErrorGuardado(!(await onGuardar(tecnicaId, hechos.current)));
  };

  const terminar = (segundos: number) => {
    hechos.current = segundos;
    setPaso('fin');
    decir(VOZ_CIERRE);
    void guardar();
  };

  // El tiempo se calcula contra el reloj (no contando ticks): no se atrasa si el celular frena la página.
  useEffect(() => {
    if (paso !== 'respirar') return;
    const inicio = Date.now();
    const id = setInterval(() => {
      const s = Math.floor((Date.now() - inicio) / 1000);
      if (s >= total) {
        clearInterval(id);
        terminar(total);
      } else setSegundo(s);
    }, 200);
    // Que la pantalla no se apague mientras respira (si el navegador lo permite).
    const bloqueo = navigator.wakeLock?.request('screen').catch(() => null);
    return () => {
      clearInterval(id);
      void bloqueo?.then((b) => b?.release());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paso, total]);

  const { fase, cuenta } = faseEn(tecnica, segundo);

  // La voz marca cada cambio de fase.
  const numeroFase = segundo - cuenta + 1;
  useEffect(() => {
    if (paso === 'respirar') decir(fase.voz);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paso, numeroFase]);

  // Si hay introducción grabada, el conteo empieza cuando termina.
  const empezar = () => {
    setSegundo(0);
    setPaso(decir(vozIntro(tecnicaId), () => setPaso('respirar')) ? 'intro' : 'respirar');
  };

  // Si respiró al menos un minuto y se detiene antes, ese minuto cuenta.
  const detener = () => {
    callar();
    if (segundo >= 60) terminar(segundo);
    else {
      setPaso('elegir');
      setSegundo(0);
    }
  };

  return (
    <div
      className="flex min-h-dvh flex-col [font-family:var(--font-body)]"
      style={{ background: 'var(--gradient-amanecer)', color: 'var(--surface)' }}
    >
      <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col px-4 pb-8">
        <div className="flex h-14 items-center justify-between">
          <button type="button" onClick={() => { callar(); onCerrar(); }} aria-label="Cerrar" className="-ml-2 flex size-11 items-center justify-center">
            <X size={20} strokeWidth={2.2} />
          </button>
        </div>

        {paso === 'elegir' && (
          <div className="flex flex-1 flex-col gap-5">
            <div>
              <h1 className="text-[28px] font-bold leading-[1.15] [font-family:var(--font-display)]">Solo respira</h1>
              <p className="mt-2 text-[14px] opacity-85">Un rato de aire también es volver a ti.</p>
            </div>

            <div role="radiogroup" aria-label="Ritmo de respiración" className="flex flex-col gap-2">
              {TECNICAS.map((t) => {
                const activo = t.id === tecnicaId;
                return (
                  <motion.button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={activo}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setTecnicaId(t.id)}
                    className={`rounded-[var(--radius-card)] border p-4 text-left [touch-action:manipulation] ${
                      activo
                        ? 'border-[var(--surface)] bg-[color-mix(in_oklab,var(--surface)_20%,transparent)]'
                        : 'border-[color-mix(in_oklab,var(--surface)_25%,transparent)]'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-[16px] font-semibold">{t.nombre}</span>
                      {activo && <Check size={18} strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <span className="mt-1 block text-[13px] opacity-80">
                      {t.para} · {t.sanscrito}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="flex items-center justify-between rounded-[var(--radius-card)] bg-[color-mix(in_oklab,var(--surface)_12%,transparent)] p-3">
              <button
                type="button"
                aria-label="Menos tiempo"
                disabled={minutos <= MINUTOS_MIN}
                onClick={() => setMinutos((m) => Math.max(MINUTOS_MIN, m - 1))}
                className="flex size-12 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--surface)_40%,transparent)] disabled:opacity-35"
              >
                <Minus size={20} />
              </button>
              <p className="text-center" aria-live="polite">
                <span className="block text-[28px] font-bold tabular-nums [font-family:var(--font-display)]">{minutos} min</span>
                <span className="text-[13px] opacity-80">
                  {minutos === sugeridos ? 'Tu tiempo sugerido' : `Sugerido: ${sugeridos} min`}
                </span>
              </p>
              <button
                type="button"
                aria-label="Más tiempo"
                disabled={minutos >= MINUTOS_MAX}
                onClick={() => setMinutos((m) => Math.min(MINUTOS_MAX, m + 1))}
                className="flex size-12 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--surface)_40%,transparent)] disabled:opacity-35"
              >
                <Plus size={20} />
              </button>
            </div>

            <p className="text-[13px] opacity-80">
              {tecnica.como} Respira suave, sin forzar. Si te mareas, vuelve a tu respiración normal. No la hagas manejando
              ni en el agua.
            </p>

            <button
              type="button"
              onClick={empezar}
              className={`mt-auto ${BOTON_CLARO}`}
            >
              Empezar a respirar
            </button>
          </div>
        )}

        {paso === 'intro' && (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <p className="text-[22px] font-bold [font-family:var(--font-display)]">Escucha y acomódate</p>
            <p className="text-[14px] opacity-85">{tecnica.como}</p>
            <button
              type="button"
              onClick={() => {
                callar();
                setPaso('respirar');
              }}
              className="flex h-12 items-center px-4 text-[15px] font-medium underline"
            >
              Saltar introducción
            </button>
          </div>
        )}

        {paso === 'respirar' && (
          <div className="flex flex-1 flex-col items-center justify-between gap-6">
            <p className="text-[13px] opacity-80">{tecnica.nombre}</p>
            <div className="relative flex size-72 items-center justify-center">
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, var(--accent-2) 0%, var(--accent-3) 45%, color-mix(in oklab, var(--accent-cielo) 50%, transparent) 68%, transparent 74%)',
                }}
                initial={{ scale: 0.55 }}
                animate={{ scale: reduce ? 0.8 : fase.abre ? 1 : 0.55 }}
                transition={{ duration: reduce ? 0 : fase.segundos, ease: 'easeInOut' }}
              />
              <div className="relative flex max-w-44 flex-col items-center text-center text-[var(--text-primary)] [font-family:var(--font-display)]">
                <p aria-live="assertive" className="text-[20px] font-bold leading-tight">
                  {fase.texto}
                </p>
                <p aria-hidden="true" className="mt-2 text-[40px] font-bold leading-none tabular-nums">
                  {cuenta}
                </p>
              </div>
            </div>
            <div className="flex w-full flex-col items-center gap-4">
              <p className="text-[28px] font-bold tabular-nums [font-family:var(--font-display)]">{reloj(total - segundo)}</p>
              <button type="button" onClick={detener} className="flex h-11 items-center px-4 text-[15px] font-medium opacity-85">
                Detener
              </button>
            </div>
          </div>
        )}

        {paso === 'fin' && (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <motion.span
              initial={{ scale: reduce ? 1 : 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="flex size-20 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--accent)]"
            >
              <Check size={32} strokeWidth={3} aria-hidden="true" />
            </motion.span>
            <h1 className="text-[28px] font-bold [font-family:var(--font-display)]">Hoy respiraste</h1>
            <p className="text-[14px] opacity-85">Volviste a ti. Con eso basta por hoy.</p>
            {errorGuardado && (
              <p className="text-[13px]" role="alert">
                No pudimos guardar tu respiración.{' '}
                <button type="button" onClick={guardar} className="h-11 font-semibold underline">
                  Reintentar
                </button>
              </p>
            )}
            <button type="button" onClick={onCerrar} className={`mt-4 ${BOTON_CLARO}`}>
              Volver
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
