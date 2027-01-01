'use client';

import { useEffect, useState } from 'react';
import { enMonedaLocal, USD, type Cambio } from '@/lib/moneda';

/** Textos de precio listos para pintar: en la moneda local si se conoce, si no en dólares. */
export function usePrecios() {
  const [cambio, setCambio] = useState<Cambio | null>(null);

  useEffect(() => {
    fetch('/api/moneda')
      .then((r) => r.json())
      .then((d) => setCambio(d.cambio ?? null))
      .catch(() => {});
  }, []);

  const local = (usd: number) => (cambio ? enMonedaLocal(usd, cambio) : null);

  return {
    mensual: local(USD.mensual) ?? 'US$8.99',
    anualPorMes: local(USD.anualPorMes) ?? 'US$4.17',
    porDia: local(USD.anualPorDia) ?? 'US$0.15',
    totalAnual: cambio ? `${local(USD.anual)} al año (US$49.99)` : 'Se cobra US$49.99/año',
    cobroMensual: local(USD.mensual) ?? 'US$8.99',
    cobroAnual: local(USD.anual) ?? 'US$49.99',
    nota: cambio ? 'Valor aproximado. Hotmart muestra el precio exacto antes de pagar.' : null,
  };
}
