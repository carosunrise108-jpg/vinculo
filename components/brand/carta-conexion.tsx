'use client';

// La carta íntima del resultado del recorrido de inicio (por qué meditar + lo que se practica
// + invitación), en tono de diario.

import { Check } from 'lucide-react';
import { CARTAS, POR_QUE_MEDITAR, type Motivo } from '@/lib/punto-de-partida';

export function CartaConexion({ motivo }: { motivo: Motivo }) {
  const carta = CARTAS[motivo];
  return (
    <article className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-[var(--surface)] p-5 shadow-[var(--shadow-1)]">
      <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]">
        Una carta para ti
      </span>
      <h2 className="text-[26px] italic leading-[1.15] text-[var(--text-primary)] [font-family:var(--font-display)]">
        {carta.titulo}
      </h2>

      <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{carta.porQue}</p>
      <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{POR_QUE_MEDITAR}</p>

      <div className="flex flex-col gap-3">
        <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]">
          Lo que vas a practicar
        </span>
        <ul className="flex flex-col gap-3">
          {carta.beneficios.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[15px] leading-snug text-[var(--text-primary)]">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--accent)_12%,transparent)]">
                <Check size={12} strokeWidth={3} color="var(--accent)" aria-hidden="true" />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-[19px] italic leading-snug text-[var(--text-primary)] [font-family:var(--font-display)]">
        {carta.invitacion}
      </p>
    </article>
  );
}
