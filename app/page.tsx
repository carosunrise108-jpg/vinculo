'use client';

// Página de ventas de Vínculo — compuesta desde el KIT CANÓNICO (plantillas-codigo/landing/
// → components/landing/), en el orden de la ESTRUCTURA CANÓNICA de 19-PAGINA-DE-VENTAS.md.
// Copy MARCADO trazado a FICHA-AVATAR.md — fuente completa en docs/copy/landing.md.
// Tokens tematizados desde FICHA-ARTE.md v2 (rebrand 2026-09-29) en components/landing/tokens.css.
//
// Modelo de monetización: MODELO 2, variante anónima (02C/ESTADO.md) — el CTA lleva a
// /onboarding, nunca al checkout desde el hero.

import { Compass, RotateCcw, Wind, Clock } from 'lucide-react';
import { Hero } from '@/components/landing/Hero';
import { Problema } from '@/components/landing/Problema';
import { Agitacion } from '@/components/landing/Agitacion';
import { Solucion } from '@/components/landing/Solucion';
import { AppPorDentro } from '@/components/landing/AppPorDentro';
import { Oferta } from '@/components/landing/Oferta';
import { Garantia } from '@/components/landing/Garantia';
import { Faq } from '@/components/landing/Faq';
import { CtaFinal } from '@/components/landing/CtaFinal';
import { FooterLegal } from '@/components/landing/FooterLegal';
import { StickyCtaMobile } from '@/components/landing/ui';
import { VinculoSimbolo } from '@/components/brand/simbolo';
import { usePrecios } from '@/components/usePrecios';

const CTA_HREF = '/onboarding';
const CTA_LABEL = 'Encontrar mi punto de partida';

export default function LandingVinculo() {
  const precios = usePrecios();

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text-primary)] [font-family:var(--font-body)]">
      {/* 1. HERO */}
      <Hero
        appName="Vínculo"
        logo={<VinculoSimbolo size={22} color="var(--text-primary)" />}
        loginHref="/login"
        h1Marked="Aprende a meditar y haz que sea [acento]tu hábito[/acento]"
        subtitleMarked="Prácticas guiadas para volver a ti y descubrir [b]lo que cambia al ser constante[/b]"
        ctaLabel={CTA_LABEL}
        ctaHref={CTA_HREF}
        socialProof={<span>De la creadora de Mujer Divina</span>}
        visualPlaceholderSugerencia="captura de tu Mapa con tus primeras prácticas"
        visual={
          // Captura REAL de la pestaña Mapa con datos de ejemplo — mockup honesto (19 §5).
          <img
            src="/mockups/v3-mapa.png"
            alt="Tu Mapa: una espiral que enciende un punto con cada práctica"
            width={390}
            height={844}
            className="h-auto w-full"
          />
        }
      />

      {/* 2. PROBLEMA */}
      <Problema
        id="problema"
        titulo="¿Te suena?"
        preguntas={[
          { icon: Compass, textoMarked: 'Quieres meditar, pero no sabes por dónde empezar.' },
          { icon: RotateCcw, textoMarked: 'Empiezas con ganas y a la semana lo dejas.' },
          { icon: Wind, textoMarked: 'Cierras los ojos y tu mente no se calla.' },
          { icon: Clock, textoMarked: 'Sientes que no te queda un rato para ti.' },
        ]}
      />

      {/* 3. AGITACIÓN */}
      <Agitacion
        frases={[
          'Esperar a tener más tiempo suele ser [acento]no empezar nunca[/acento].',
          'Cada intento a medias te hace creer que [b]meditar no es para ti[/b].',
          'Otra lista enorme de audios no basta: [b]necesitas saber cuál sigue[/b].',
        ]}
        contraste={{
          labelHoy: 'Hoy',
          hoy: 'Meditaciones guardadas y ninguna constancia.',
          labelFuturo: 'En 6 meses, si nada cambia',
          futuro: 'Las mismas ganas de empezar, todavía pendientes.',
        }}
      />

      {/* 4. SOLUCIÓN */}
      <Solucion
        tituloMarked="Un camino que [acento]se ve crecer[/acento]"
        mecanismo="tu Mapa"
        bigIdeaMarked="Quizá no te falta disciplina: te faltaba [b]saber qué sigue y ver lo que avanzas[/b]. Cada práctica enciende un punto nuevo en tu Mapa."
        pasos={[
          { titulo: 'Encuentras tu punto de partida', detalle: '7 preguntas sobre por qué quieres meditar y qué te frena.' },
          { titulo: 'Haces tu práctica del día', detalle: 'Guiada y corta, con un espacio para escribir al terminar.' },
          { titulo: 'Ves crecer tu Mapa', detalle: 'Cada práctica enciende un punto; cada vuelta suma una capa.' },
        ]}
        antesDespues={{
          labelAntes: 'Antes',
          antes: 'Volver a empezar de cero cada vez que lo retomas.',
          labelDespues: 'Con Vínculo',
          despues: 'Sabes cuál es tu práctica de hoy y ves lo que ya recorriste.',
        }}
      />

      {/* 5. LA APP POR DENTRO — capturas REALES de las pantallas en código, con datos de ejemplo. */}
      <AppPorDentro
        tituloMarked="Tu proceso, [acento]paso a paso[/acento]"
        frames={[
          { src: '/mockups/v3-bienvenida.png', alt: 'Pantalla de bienvenida de Vínculo', label: 'Así empiezas' },
          { src: '/mockups/v3-camino.png', alt: 'Tu Camino, etapa por etapa', label: 'Tu Camino, etapa por etapa' },
          { src: '/mockups/v3-mapa.png', alt: 'Tu Mapa en espiral', label: 'Tu Mapa que crece' },
        ]}
        ctaLabel={CTA_LABEL}
        ctaHref={CTA_HREF}
      />

      {/* 6. OFERTA — trial simplificado a 7 días para ambos planes (el kit no separa
          trial por plan; decisión técnica anotada en ESTADO.md). Sin "stack de valor":
          no hay precios por separado que respalden un total tachado. */}
      <Oferta
        tituloMarked={`Empieza gratis. Sigue por [acento]${precios.porDia} al día[/acento]`}
        trialDias={7}
        anual={{
          nombre: 'Anual',
          badge: 'MEJOR VALOR',
          precioMes: precios.anualPorMes,
          totalAnual: precios.totalAnual,
          ahorro: 'Más de la mitad de descuento vs. mensual',
          descomposicionDia: precios.nota ?? 'menos de $0.15 al día',
          ctaLabel: CTA_LABEL,
          ctaHref: CTA_HREF,
          features: [
            'Prácticas guiadas, empezando por la etapa Quietud',
            'Tu Mapa, que crece con cada práctica',
            'Tu Diario privado para escribir lo que descubres',
            'Sin rachas que te castiguen si faltas un día',
            'Cancelas cuando quieras',
          ],
        }}
        mensual={{
          nombre: 'Mensual',
          precioMes: precios.mensual,
          descomposicionDia: precios.nota ?? undefined,
          ctaLabel: CTA_LABEL,
          ctaHref: CTA_HREF,
          features: [
            'Prácticas guiadas, empezando por la etapa Quietud',
            'Tu Mapa, que crece con cada práctica',
            'Tu Diario privado para escribir lo que descubres',
            'Sin rachas que te castiguen si faltas un día',
            'Cancelas cuando quieras',
          ],
        }}
      />

      {/* 7. GARANTÍA — coherente con /reembolsos y la garantía configurada en Hotmart. */}
      <Garantia
        nombre="Garantía de 30 días"
        condicionMarked="Si pagas y Vínculo no es para ti, pides la devolución dentro de los 30 días. [b]Sin explicaciones largas[/b]."
        pisoLegal="La devolución la procesa Hotmart"
      />

      {/* 8. FAQ */}
      <Faq
        items={[
          {
            pregunta: 'Nunca he meditado. ¿Es para mí?',
            respuestaMarked:
              'Sí. Empiezas por la etapa Quietud, con prácticas guiadas paso a paso. [b]No necesitas experiencia[/b].',
          },
          {
            pregunta: 'Ya lo intenté y lo dejé. ¿Qué cambia aquí?',
            respuestaMarked:
              'Cada día sabes cuál es tu práctica y ves tu avance en el Mapa. Si un día no puedes, [b]retomas la misma, sin castigo[/b].',
          },
          {
            pregunta: '¿Cuánto tiempo necesito?',
            respuestaMarked: 'Las prácticas de la primera etapa duran [b]entre 3 y 15 minutos[/b].',
          },
          {
            pregunta: '¿Cuánto contenido hay hoy?',
            respuestaMarked:
              'Está abierta la primera etapa, [b]Quietud, con 7 prácticas[/b] que puedes volver a recorrer. Las siguientes se abren cuando estén listas.',
          },
          {
            pregunta: '¿Es terapia?',
            respuestaMarked:
              'No. Vínculo es acompañamiento personal y [b]no reemplaza a un profesional[/b]. Si estás en un momento muy difícil, busca ayuda profesional.',
          },
          {
            pregunta: '¿Y si no es para mí?',
            respuestaMarked:
              'Puedes cancelar en tus 7 días de prueba. Y si ya pagaste, tienes [b]30 días de garantía[/b].',
          },
          {
            pregunta: '¿Cómo se paga?',
            respuestaMarked: 'El pago lo procesa Hotmart. Cancelas cuando quieras desde tu cuenta de Hotmart.',
          },
        ]}
      />

      {/* 9. CTA FINAL EMOCIONAL — aquí vive el lema de la marca. */}
      <CtaFinal
        h2Marked="Primero [acento]tú[/acento]"
        futurePacingMarked="Una noche cualquiera te sientas, sabes cuál es tu práctica y ves un punto nuevo encenderse."
        ctaLabel={CTA_LABEL}
        ctaHref={CTA_HREF}
        recap="7 días gratis · 30 días de garantía"
        psMarked="PS: Empiezas con 7 preguntas y la semilla de tu Mapa. Después, una práctica guiada a la vez, con 7 días gratis para probarlo."
      />

      {/* 10. FOOTER LEGAL */}
      <FooterLegal
        appName="Vínculo"
        soporteEmail="soportevinculo@gmail.com"
        enlaces={[
          { label: 'Privacidad', href: '/privacidad' },
          { label: 'Términos y Condiciones', href: '/terminos' },
          { label: 'Reembolsos', href: '/reembolsos' },
          { label: 'Aviso importante', href: '/aviso-importante' },
        ]}
      />

      <StickyCtaMobile labelComercial={CTA_LABEL} href={CTA_HREF} />
    </div>
  );
}
