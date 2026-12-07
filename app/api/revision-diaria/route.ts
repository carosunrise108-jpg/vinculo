import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Revisión diaria (la llama el cron de vercel.json): hace una consulta mínima para que la base de
// datos gratuita registre actividad y no se pause por inactividad. Supabase no lo garantiza.
//
// Es pública a propósito: usa la clave pública (anon), RLS no le deja ver ninguna fila, no
// escribe nada y solo responde si la base contestó. Así no hay que configurar otro secreto.
export const dynamic = 'force-dynamic';

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    { auth: { persistSession: false } }
  );

  const { error } = await supabase.from('app_progreso').select('user_id').limit(1);

  if (error) {
    console.error('revisión diaria: la base de datos no respondió bien', { code: error.code });
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
