# Nuevo enfoque de Vínculo — BORRADOR para aprobar (2026-11-23)

> Estado: PROPUESTA en papel. No se toca código hasta que la usuaria apruebe. Nace de la crítica honesta del 2026-11-23 (el mensaje hablaba de soledad, la app entrega meditación) y de dos ideas de la usuaria: (1) enfoque "aprender a meditar y volverlo hábito"; (2) el Mapa de conexión se queda, pero pasa a ser solo la parte personal y **crece por niveles** a medida que se practica (estilo Duolingo).

## 1. Promesa
- Principal: **"Aprende a meditar y haz que se vuelva tu hábito."**
- Apoyo: "Un camino guiado con voz humana, en español, para mujeres que quieren estar bien con ellas mismas." (se conserva el tono íntimo: es lo que no se copia).
- La soledad y el vacío pasan a ser UNO de los motivos para meditar, ya no el titular. "Primero tú. Luego, nosotros." se mantiene como lema.
- ⚠️ Plazo de la promesa = contenido real. Hoy habrá 14 prácticas (Quietud 7 + Presencia 7). Se promete **"tus primeras 2 semanas"/"14 días"**, NO "21 días", hasta que exista una tercera etapa grabada.

## 2. El Mapa como mapa de progreso (idea de la usuaria)
- Solo dimensión personal ("Contigo"). Las dimensiones Familia/Amistad/Comunidad/Propósito salen del Mapa.
- Centro = "tú". Cada práctica completada **enciende un nodo**; cada etapa (Quietud, Presencia, Raíz, Apertura, Vínculo) es una rama/nivel que se abre cuando se completa la anterior.
- La espiral (vueltas) se ve como capas: cada vuelta nueva suma un anillo/color, así el mapa nunca "se llena" y siempre hay crecimiento visible.
- Celebración sobria al completar una etapa. SIN rachas que castiguen, SIN XP, SIN ligas (decisión ya tomada, 24/56).
- Vive en la pestaña Mapa (completo) y como vista pequeña en Hoy.
- Cumple el test de retención: si se borra el historial, el mapa de mañana es distinto.

## 3. Recorrido de inicio (antes: test de 12 preguntas en 5 categorías)
- Se acorta y cambia de propósito: punto de partida de la meditación — por qué quiere meditar, experiencia previa, momento del día, minutos disponibles — más las preguntas de la categoría "Contigo" que ya existen.
- Resultado: tu **primera semilla del Mapa** + la primera práctica + carta amorosa (se conserva `CartaConexion`).
- DECISIÓN ABIERTA: ¿conservar las 12 preguntas completas o reducirlas? Recomendación: reducir a ~7.

## 4. Hábito
- Una práctica por día, a la hora que ella eligió en el inicio. Recordatorio suave (correo; las notificaciones push van después). Sin culpa si falta un día (ya implementado: "no pude" retoma la misma práctica).
- El Diario sigue como cierre de cada práctica.

## 5. Página de ventas — estructura nueva
1. Hero: promesa nueva + CTA "Empezar mis 14 días" (la prueba gratis de 7 días se mantiene).
2. ¿Te suena? — situaciones de **no poder sostener el hábito / no saber cómo empezar / mente que no para / vacío del domingo** (el vacío queda como una más).
3. Cómo funciona: elige tu punto de partida → práctica diaria con voz → tu mapa crece.
4. Mira el mapa crecer (visual del Mapa-progreso).
5. Quién la guía: tu historia + Mujer Divina (con foto real, pendiente).
6. Oferta y garantía (sin cambios de fondo).
- Se ELIMINAN promesas falsas actuales: "Prácticas nuevas cada semana" y "Mapa actualizado cada semana" (no existen). Solo se promete lo que hay; si luego hay lanzamientos mensuales, se escribe el calendario real.

## 6. Qué cambia en el código (cuando se apruebe)
- `lib/test-vinculo.ts`, `onboarding/page.tsx`, `components/brand/mapa-conexion.tsx` (reescribir como mapa de progreso), `app/app/page.tsx` (PantallaMapa + vista en Hoy), `app/page.tsx` (textos), `docs/copy/landing.md`, FICHA-AVATAR/FICHA-MODELO (ajuste de enfoque), Hotmart (descripción del producto).
- Datos: ya existen `pasosCompletados`, `vuelta`, `practicaActual`; el mapa se dibuja con eso, sin tablas nuevas.
- Cada pantalla tocada: captura 375px + revisor-visual (landing, onboarding, pantalla principal) y cierre del rebrand.

## 7. Orden de trabajo propuesto
1. Aprobar este borrador. 2. Mapa-progreso (diseño + captura). 3. Onboarding nuevo. 4. Landing nueva. 5. Hotmart. 6. Probar con 20–30 mujeres de Mujer Divina ANTES de anuncios.
