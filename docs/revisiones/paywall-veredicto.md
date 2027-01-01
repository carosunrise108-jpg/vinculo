# VEREDICTO revisor-visual — paywall
Fecha: 2027-01-01 00:00
Screenshot: docs/revisiones/paywall-375.png
Usabilidad: 29/40
Craft: 14/20
Copy (si vende): 12/20
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. [Botón "Empezar mis 7 días gratis"] Al tocar solo cambia window.location: no hay spinner, texto de carga ni bloqueo de doble toque (irAlPago, page.tsx) → estado "Abriendo el pago seguro..." con spinner, deshabilitado solo desde que arranca la salida y restablecido al volver (pageshow).
2. [Encabezado y lista de beneficios] La pantalla no muestra el símbolo de dos círculos ni el nombre Vínculo (dispositivo ownable de FICHA-ARTE); se ve como una plantilla crema de suscripción → poner VinculoSimbolo + "Vínculo" en la barra junto a la X y usarlo como marcador del timeline o de los beneficios.
3. [Titular, subtítulo y beneficios] Sin escena de dolor, deseo ni prueba trazables a la ficha; "Quietud", "Mapa" y "Camino" no se explican y "Tu Mapa y tu Diario" se repite en el timeline → subtítulo con la escena del avatar al enfoque aprobado, beneficios en lenguaje de resultado, mencionar Mujer Divina como respaldo y actualizar FICHA-AVATAR.md (textos nuevos requieren aprobación de la dueña).
4. [Bajo el botón] "Cancela cuando quieras · Garantía de 30 días" cae bajo la primera vista de 812px, sin nombre ni condición, y sus enlaces miden unos 18px de alto → compactar timeline (quitar el relleno sobrante del último ítem) y espacios para que suba, redactar "Garantía de 30 días: te devolvemos tu dinero" y ampliar el área táctil de los enlaces.
5. [Borde derecho de la captura y tarjeta del timeline] La captura mide 360px, no 375, y corta el margen derecho (16px a la izquierda, unos 2px a la derecha); el timeline tiene bastante más aire abajo que arriba → capturar a 375px completos y quitar pb-3 en el último TimelineItem.
