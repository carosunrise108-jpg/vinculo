// Precios en la moneda de quien visita. El cobro real lo hace Hotmart en USD convertido con SU
// tasa, así que todo valor local se muestra como aproximado ("≈").

export const MONEDA_POR_PAIS: Record<string, string> = {
  AR: 'ARS', BO: 'BOB', BR: 'BRL', CL: 'CLP', CO: 'COP', CR: 'CRC', DO: 'DOP', GT: 'GTQ',
  HN: 'HNL', MX: 'MXN', NI: 'NIO', PE: 'PEN', PY: 'PYG', UY: 'UYU', VE: 'VES',
  CA: 'CAD', GB: 'GBP', CH: 'CHF', AU: 'AUD',
  AT: 'EUR', BE: 'EUR', DE: 'EUR', ES: 'EUR', FI: 'EUR', FR: 'EUR', GR: 'EUR', IE: 'EUR',
  IT: 'EUR', NL: 'EUR', PT: 'EUR',
};
// Ecuador, El Salvador, Panamá, Puerto Rico y EE. UU. usan dólar: no están en la lista a propósito.

export interface Cambio {
  pais: string;
  moneda: string;
  tasa: number;
}

export function enMonedaLocal(usd: number, c: Cambio): string {
  const valor = usd * c.tasa;
  return `≈ ${new Intl.NumberFormat(`es-${c.pais}`, {
    style: 'currency',
    currency: c.moneda,
    currencyDisplay: 'code',
    maximumFractionDigits: valor >= 100 ? 0 : 2,
    minimumFractionDigits: valor >= 100 ? 0 : 2,
  }).format(valor)}`;
}

export const USD = { mensual: 8.99, anual: 49.99, anualPorMes: 4.17, anualPorDia: 0.15 };
