import Link from 'next/link';
import type { ReactNode } from 'react';

// Datos del responsable: se completan una sola vez aquí y se reflejan en las 4 páginas legales.
// PENDIENTE de la dueña (ver ESTADO.md): nombre o razón social, país y correo de contacto reales.
export const RESPONSABLE = {
  nombre: 'Angie Carolina Pereira Melo (titular de Vínculo)',
  pais: 'Colombia',
  correo: 'soportevinculo@gmail.com',
};

export const ULTIMA_ACTUALIZACION = '4 de noviembre de 2026';

export function LegalPage({ titulo, intro, children }: { titulo: string; intro: string; children: ReactNode }) {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-[640px] px-4 pb-16 pt-8">
      <Link href="/" className="text-[13px] font-medium text-[var(--text-secondary)] underline-offset-4 hover:underline">
        ← Volver a Vínculo
      </Link>
      <h1 className="mt-6 text-[32px] leading-[1.1] text-[var(--text-primary)] [font-family:var(--font-display)]">{titulo}</h1>
      <p className="mt-2 text-[12px] text-[var(--text-tertiary)]">Última actualización: {ULTIMA_ACTUALIZACION}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">{intro}</p>
      <div className="mt-8 flex flex-col gap-8">{children}</div>
      <nav aria-label="Otras páginas legales" className="mt-12 flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--surface-2)] pt-6 text-[13px] text-[var(--text-secondary)]">
        <Link href="/privacidad" className="underline-offset-4 hover:underline">Privacidad</Link>
        <Link href="/terminos" className="underline-offset-4 hover:underline">Términos</Link>
        <Link href="/reembolsos" className="underline-offset-4 hover:underline">Reembolsos</Link>
        <Link href="/aviso-importante" className="underline-offset-4 hover:underline">Aviso importante</Link>
      </nav>
    </main>
  );
}

export function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[19px] leading-snug text-[var(--text-primary)] [font-family:var(--font-display)]">{titulo}</h2>
      <div className="mt-2 flex flex-col gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{children}</div>
    </section>
  );
}
