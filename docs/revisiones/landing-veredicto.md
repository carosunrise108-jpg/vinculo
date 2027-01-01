# VEREDICTO revisor-visual — landing
Fecha: 2027-01-01 00:00
Screenshot: docs/revisiones/landing-375.png
Usabilidad: 29/40
Craft: 13/20
Copy (si vende): 13/20
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos: 1. [Mockup del hero] La captura del Mapa reducida deja textos y leyenda ilegibles, cinco etiquetas "pronto" y un bloque vacío bajo la espiral -> recortar a la espiral con sus tres cifras, ampliada, y quitar la leyenda de etapas no disponibles. 2. [Oferta: título, precios y botones] "Sigue por US$0.15 al día" solo vale para el plan anual y no lo dice; la garantía no aparece junto a los botones de compra -> añadir "con el plan anual" y bajo cada botón "7 días gratis · Garantía de 30 días". 3. [El mecanismo, píldora "tu Mapa"] Parece un botón o un campo y no hace nada (Solucion.tsx, Hairline w-fit) -> integrarlo como palabra destacada en el párrafo o quitarlo. 4. [Hero, "¿Te suena?", agitación] Dolores genéricos sin escena concreta, el hero no nombra el Mapa y el copy no se puede trazar a FICHA-AVATAR.md, que sigue con el enfoque de soledad -> actualizar la ficha al enfoque aprobado y proponer a la dueña los ajustes de copy. 5. [Planes y footer] Las dos tarjetas repiten las mismas cinco viñetas y los separadores del footer quedan huérfanos al inicio de línea -> listar lo incluido una sola vez y quitar los puntos separadores en móvil.

Notas: la captura mide 360px de ancho, no 375px. La dueña aprobó textos y diseño; el puntaje no cambia por esa aprobación. Corregido desde la primera pasada: FAQ y CTA final visibles, sin aviso "1 Issue", negrita sintética desactivada, logo en el footer, botón Mensual en píldora, botón Anual en una línea. Movimiento (verificado en código): entrada escalonada, tap 0.97 y reduced-motion; no hay conteo de cifras ni dibujado del Mapa. Garantía nombrada junto al CTA de compra: falla. Message-match: sin dato del anuncio de origen.
