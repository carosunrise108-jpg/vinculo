'use client';

// PAYWALL — Vínculo. Sigue 50-DISENO-ONBOARDING-PAYWALL.md → C1 (blueprint) + C4
// (timeline del trial, el visual default con trial). Copy derivado de FICHA-AVATAR.md
// (57 §9): headline con el deseo #1, línea de pérdida con el dolor #1, CTA en 1ª
// persona, garantía con plazo real (FICHA-MERCADO §4).
//
// Precio y trial: FICHA-MERCADO.md §1/§4 + ESTADO.md → Estrategia de monetización.
// Hotmart aún no está conectado (Sesión 6) — el CTA simula el flujo con estado local
// y lleva a /login, honesto sobre su naturaleza (19 → mockups honestos, aplica igual aquí).

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/components/useReducedMotion';
import { X, ShieldCheck, Lock, Check } from 'lucide-react';
import { CheckCustom, Hairline } from '@/components/landing/ui';
import { FondoFunnel, FunnelCta } from '@/components/funnel/ui';
import { usePrecios } from '@/components/usePrecios';
import { leerRespuestasInicio } from '@/components/funnel/storage';
import { FRASE_PLANES, motivoDe, type Motivo } from '@/lib/punto-de-partida';

type PlanId = 'anual' | 'mensual';

const PLANES = {
  anual: {
    nombre: 'Anual', badge: 'MEJOR VALOR', precioMes: 'US$4.17',
    totalAnual: 'Se cobra US$49.99/año', ahorro: 'Más de la mitad de descuento vs. mensual',
    diaCobro: 'el día 8', montoCobro: 'US$49.99',
  },
  mensual: {
    nombre: 'Mensual', badge: null, precioMes: 'US$8.99',
    totalAnual: null, ahorro: null,
    diaCobro: 'el día 8', montoCobro: 'US$8.99',
  },
} as const;

// Links de pago de las dos ofertas de Hotmart (producto Vínculo, ID 8621182). Son públicos por
// diseño (los ve cualquier compradora). Las variables de entorno permiten cambiarlos sin tocar código.
const CHECKOUT = {
  anual: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_ANUAL ?? 'https://pay.hotmart.com/J107817683Q?off=xxfbnks4',
  mensual: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_MENSUAL ?? 'https://pay.hotmart.com/J107817683Q?off=ufay86p5',
};

export default function Paywall() {
  const router = useRouter();
  const [plan, setPlan] = useState<PlanId>('anual');
  // null = llegó sin hacer el recorrido: no se le atribuye un motivo que no eligió.
  const [motivo, setMotivo] = useState<Motivo | null>(null);
  const [sinAcceso, setSinAcceso] = useState(false);

  useEffect(() => {
    // La compuerta de /app manda aquí a quien tiene cuenta pero no suscripción vigente.
    setSinAcceso(new URLSearchParams(window.location.search).has('sin_acceso'));
    const r = leerRespuestasInicio();
    if (r.motivo) setMotivo(motivoDe(r));
  }, []);

  const precios = usePrecios();
  const planes = {
    anual: { ...PLANES.anual, precioMes: precios.anualPorMes, totalAnual: precios.totalAnual, montoCobro: precios.cobroAnual },
    mensual: { ...PLANES.mensual, precioMes: precios.mensual, montoCobro: precios.cobroMensual },
  };
  const seleccionado = planes[plan];

  const [abriendo, setAbriendo] = useState(false);
  // Al volver con el botón atrás, el navegador restaura la página: se libera el botón.
  useEffect(() => {
    const volver = () => setAbriendo(false);
    window.addEventListener('pageshow', volver);
    return () => window.removeEventListener('pageshow', volver);
  }, []);

  // Links de checkout de Hotmart (públicos por diseño). Mientras no estén configurados en
  // Vercel (NEXT_PUBLIC_HOTMART_CHECKOUT_ANUAL / _MENSUAL) el botón sigue yendo a /login.
  const irAlPago = () => {
    const destino = plan === 'anual' ? CHECKOUT.anual : CHECKOUT.mensual;
    setAbriendo(true);
    if (destino) window.location.href = destino;
    else router.push('/login');
  };
  const reduce = useReducedMotion();

  return (
    <div className="min-h-dvh bg-[var(--bg)] [font-family:var(--font-body)]">
      <FondoFunnel />
      <div className="mx-auto flex min-h-dvh w-full max-w-[520px] flex-col px-4 pb-8">
        {/* (1) Cierre — 44px, visible desde el frame 1 */}
        <div className="flex h-14 items-center justify-between">
          <button
            type="button"
            onClick={() => router.push('/')}
            aria-label="Cerrar"
            className="flex size-11 -ml-2 items-center justify-center text-[var(--text-secondary)]"
          >
            <X size={20} strokeWidth={2.2} />
          </button>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: reduce ? 0 : 0.07 } } }}
          className="flex flex-col gap-6"
        >
          {/* (2) Headline con el deseo real (acento recortado a 2-3 palabras) + inversión visible (costo hundido) */}
          <motion.div variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, visible: { opacity: 1, y: 0 } }}>
            <h1 className="text-balance text-[28px] font-bold leading-[1.15] text-[var(--text-primary)] [font-family:var(--font-display)]">
              Tu camino para <span className="italic text-[var(--accent)]">aprender a meditar</span>
            </h1>
            <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
              {motivo ? FRASE_PLANES[motivo] : 'Tu primera práctica es de 5 minutos.'}
            </p>
            {sinAcceso && (
              <p role="status" className="mt-4 rounded-[var(--radius-button)] bg-[color-mix(in_oklab,var(--accent-2)_35%,transparent)] p-3 text-[13px] text-[var(--text-primary)]">
                Todavía no vemos una suscripción activa con tu correo. Elige tu plan para entrar — y si ya pagaste, escríbenos a soportevinculo@gmail.com.
              </p>
            )}
          </motion.div>

          <motion.ul variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, visible: { opacity: 1, y: 0 } }} className="flex flex-col gap-2">
            {['Prácticas guiadas, empezando por Quietud', 'Tu respiración de cada día', 'Tu Mapa y tu Diario privado'].map((b) => (
              <li key={b} className="flex items-start gap-3 text-[15px] text-[var(--text-primary)]">
                <CheckCustom />
                {b}
              </li>
            ))}
          </motion.ul>

          {/* (4)(5) Plan cards — anual primero en el DOM, pre-seleccionado */}
          <motion.div variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, visible: { opacity: 1, y: 0 } }} className="flex flex-col gap-3">
            <PlanCard activo={plan === 'anual'} onClick={() => setPlan('anual')} {...planes.anual} />
            <PlanCard activo={plan === 'mensual'} onClick={() => setPlan('mensual')} {...planes.mensual} />
            {precios.nota && <p className="text-center text-[13px] text-[var(--text-secondary)]">{precios.nota}</p>}
          </motion.div>

          {/* C4 — timeline del trial (el visual default de todo paywall CON trial) */}
          <motion.div variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, visible: { opacity: 1, y: 0 } }} className="flex flex-col">
            <Hairline className="flex flex-col gap-3 p-4">
            <TimelineItem activo index={0} label="Hoy — acceso completo" detalle="Tu Camino, tu Mapa y tu Diario" />
            <TimelineItem index={1} label="Tus 7 días de prueba" detalle="Practica y decide con calma si sigues" />
            <TimelineItem
              ultimo
              index={2}
              label={`El ${seleccionado.diaCobro.replace('el ', '')} — 1er cobro: ${seleccionado.montoCobro}`}
              detalle="Cancela antes sin costo"
            />
            </Hairline>
          </motion.div>

          {/* (6) CTA héroe — píldora "tinta" (FICHA-ARTE v2: el acento no es fondo de botón) */}
          <motion.div variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, visible: { opacity: 1, y: 0 } }}>
            <FunnelCta onClick={irAlPago} disabled={abriendo}>
              {abriendo ? 'Abriendo el pago seguro…' : 'Empezar mis 7 días gratis'}
            </FunnelCta>
            {/* (7) Reversibilidad — corta a propósito: el timeline de arriba ya es la
                verdad del puente (C4bis prohíbe duplicarla) */}
            <p className="mt-3 text-center text-[13px] text-[var(--text-secondary)]">
              Cancela cuando quieras ·{' '}
              <a href="/reembolsos" className="underline">Garantía de 30 días</a>
            </p>
            <p className="mt-1 text-center text-[13px] text-[var(--text-secondary)]">
              Al continuar aceptas los <a href="/terminos" className="underline">Términos</a>
            </p>
          </motion.div>

          {/* (8) Salida limpia */}
          <motion.div variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, visible: { opacity: 1, y: 0 } }} className="flex items-center justify-center gap-6 text-[16px] font-medium text-[var(--text-secondary)]">
            <button type="button" onClick={() => router.push('/')} className="flex h-11 items-center px-2">
              Ahora no
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => router.push('/login')} className="flex h-11 items-center px-2">
              Ya compré
            </button>
          </motion.div>

          {/* (9) Trust row */}
          <motion.div variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, visible: { opacity: 1, y: 0 } }} className="flex items-center justify-center gap-4 text-[13px] text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5"><Lock size={14} strokeWidth={2} /> Pago seguro con Hotmart</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} strokeWidth={2} /> Tus datos son privados</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function PlanCard({
  activo, onClick, nombre, badge, precioMes, totalAnual, ahorro,
}: {
  activo: boolean; onClick: () => void; nombre: string; badge: string | null;
  precioMes: string; totalAnual: string | null; ahorro: string | null;
}) {
  return (
    <div className="relative">
      {badge && (
        <span className="absolute -top-3 left-4 z-10 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.04em] text-[var(--bg)]">
          {badge}
        </span>
      )}
      <motion.button
        type="button"
        aria-pressed={activo}
        whileTap={{ scale: 0.97 }}
        onClick={onClick}
        className={`w-full rounded-[var(--radius-card)] border-2 p-4 text-left transition-colors [touch-action:manipulation] ${
          activo
            ? 'border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent-2)_18%,var(--surface))] shadow-[0_14px_28px_-12px_color-mix(in_oklab,var(--accent)_40%,transparent)]'
            : 'border-[color-mix(in_oklab,var(--text-tertiary)_28%,transparent)] bg-[var(--surface)]'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[16px] font-semibold text-[var(--text-primary)]">
            <span
              aria-hidden="true"
              className={`flex size-5 items-center justify-center rounded-full border-2 ${activo ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--text-tertiary)]'}`}
            >
              {activo && <Check size={12} strokeWidth={3} color="var(--bg)" />}
            </span>
            {nombre}
          </span>
          <span className="text-right text-[22px] tabular-nums text-[var(--text-primary)] [font-family:var(--font-display)]">
            {precioMes}<span className="text-[13px] font-medium text-[var(--text-secondary)]">/mes</span>
          </span>
        </div>
        {totalAnual && <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{totalAnual}</p>}
        {ahorro && <p className="mt-1 text-[13px] font-semibold text-[var(--accent)]">{ahorro}</p>}
      </motion.button>
    </div>
  );
}

function TimelineItem({
  activo, ultimo, index = 0, label, detalle,
}: { activo?: boolean; ultimo?: boolean; index?: number; label: string; detalle: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className={`size-3 rounded-full ${activo ? 'bg-[var(--accent)]' : 'border-2 border-[var(--text-tertiary)] bg-[var(--bg)]'}`} />
        {!ultimo && (
          <motion.span
            initial={{ scaleY: reduce ? 1 : 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1], delay: reduce ? 0 : 0.3 }}
            style={{ transformOrigin: 'top' }}
            className="mt-1 w-px flex-1 bg-[color-mix(in_oklab,var(--text-tertiary)_30%,transparent)]"
          />
        )}
      </div>
      <div className={ultimo ? '' : 'pb-3'}>
        <p className="text-[16px] font-semibold text-[var(--text-primary)]">{label}</p>
        <p className="text-[13px] text-[var(--text-secondary)]">{detalle}</p>
      </div>
    </div>
  );
}
