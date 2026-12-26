'use client';

// La voz de la respiración: descarga los audios cortos antes de empezar y los reproduce en UN solo
// elemento de audio (el iPhone solo deja sonar el que se activó con un toque). Si un audio aún no
// está grabado, la respiración sigue igual, guiada por el conteo en pantalla.

import { useCallback, useEffect, useRef, useState } from 'react';

export function useVozRespiracion(claves: string[]) {
  const [urls, setUrls] = useState<Record<string, string>>({});
  const audio = useRef<HTMLAudioElement | null>(null);
  const pedidas = useRef(new Set<string>());
  const lista = claves.join(',');

  useEffect(() => {
    for (const clave of lista.split(',')) {
      if (pedidas.current.has(clave)) continue;
      pedidas.current.add(clave);
      void (async () => {
        try {
          const r = await fetch('/api/practicas/audio?clave=' + encodeURIComponent(clave));
          if (!r.ok) return; // sin grabar todavía
          const { url } = await r.json();
          const blob = await (await fetch(url)).blob();
          setUrls((u) => ({ ...u, [clave]: URL.createObjectURL(blob) }));
        } catch {
          pedidas.current.delete(clave); // sin conexión: se vuelve a intentar
        }
      })();
    }
  }, [lista]);

  /** Reproduce el audio; devuelve false si no existe. `alTerminar` corre al acabar. */
  const decir = useCallback(
    (clave: string, alTerminar?: () => void) => {
      const src = urls[clave];
      if (!src) return false;
      const a = (audio.current ??= new Audio());
      a.onended = alTerminar ?? null;
      a.src = src;
      void a.play().catch(() => alTerminar?.());
      return true;
    },
    [urls],
  );

  const callar = useCallback(() => {
    if (!audio.current) return;
    audio.current.onended = null;
    audio.current.pause();
  }, []);

  useEffect(() => callar, [callar]);

  return { decir, callar };
}
