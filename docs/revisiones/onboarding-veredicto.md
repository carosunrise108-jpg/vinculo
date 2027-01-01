# VEREDICTO revisor-visual — onboarding
Fecha: 2027-01-01 00:00
Screenshot: docs/revisiones/onboarding-375.png
Usabilidad: 28/40
Craft: 12/20
Copy (si vende): 12/20
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. [Resultado, primera vista] El CTA fijo corta "Tu momento" por la mitad y la tarjeta del Mapa gasta cerca de 380px, con vacío arriba y abajo del dibujo -> ajustar el viewBox al dibujo real o limitar el SVG a unos 200px, y poner un degradado sobre la franja del CTA.
2. [Bienvenida] Entra estática, sin hairline degradado, sin grano (lo pide FICHA-ARTE), sin palabra clave en acento y con "hábito." sola en la segunda línea -> entrada escalonada de 50-80ms con reduced-motion, text-balance, 1-3 palabras destacadas, un hairline y capa de grano.
3. [Preguntas, mitad inferior] Unos 265px vacíos entre el cuarto chip y el pie, y el pie queda pegado al borde inferior con "a ti." huérfano -> añadir pb-6 y text-balance al pie, y repartir el alto (bloque de pregunta centrado).
4. [Encabezado y márgenes, las tres vistas] Margen lateral de 16px en preguntas y 24px en bienvenida y resultado; en la 1/7 la barra queda corrida por el hueco del botón Atrás; el resultado no tiene salida ni el mismo encabezado -> un solo margen de 24px, barra a todo el ancho con Atrás en el encabezado, y el mismo encabezado en el resultado.
5. [Navegación, verificado en código] El paso vive solo en estado local: el botón atrás del teléfono sale de todo el recorrido y recargar vuelve a la bienvenida -> guardar el paso en la URL (historial) y retomarlo al recargar.

Detalle usabilidad: h1:3 h2:3 h3:3 h4:3 h5:3 h6:3 h7:2 h8:2 h9:3 h10:3
Detalle craft: jerarquía:3 profundidad:3 identidad:2 movimiento:2 encaje:2
Detalle copy: idea:3 especificidad:2 emoción:2 oferta:2 acción:3
Notas de copy: "Ver mi plan para empezar" lleva a la pantalla de planes de pago y "plan" se lee como el plan de práctica. FICHA-AVATAR describe el enfoque anterior; la traza del copy solo es parcial hasta actualizarla. Los textos están aprobados por la dueña; cambiarlos requiere su visto bueno.
