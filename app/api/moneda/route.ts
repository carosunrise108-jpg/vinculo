import { NextRequest, NextResponse } from 'next/server';
import { MONEDA_POR_PAIS } from '@/lib/moneda';

export const dynamic = 'force-dynamic';

// El país lo calcula Vercel a partir de la conexión; no se guarda ni se envía a terceros (al
// servicio de tasas solo se le pide la tabla del dólar).
export async function GET(req: NextRequest) {
  const pais = req.headers.get('x-vercel-ip-country') ?? '';
  const moneda = MONEDA_POR_PAIS[pais];
  if (!moneda) return NextResponse.json({ cambio: null });
  try {
    const r = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', {
      next: { revalidate: 86400 },
    });
    const tasa: unknown = (await r.json())?.usd?.[moneda.toLowerCase()];
    if (typeof tasa !== 'number' || tasa <= 0) return NextResponse.json({ cambio: null });
    return NextResponse.json({ cambio: { pais, moneda, tasa } });
  } catch (e) {
    console.error('moneda: no se pudo leer la tasa de cambio', String(e));
    return NextResponse.json({ cambio: null }); // se muestran los precios en dólares
  }
}
