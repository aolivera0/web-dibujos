---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: index.html (portafolio de una página)

Scope: rediseño completo de la página única (inicio, galería, comisiones, contacto, pie).
Mode: Experience. La obra manda desde el primer viewport.
Audience: personas que llegan desde redes a ver los dibujos y decidir si encargan un retrato (ES, con EN).
Job: ver la obra rápido, entender técnicas y disponibilidad, ver tamaños y precios, escribir para encargar.
Proof: 30 dibujos reales en imagenes/; precios vigentes A5/A4/A3. Sin testimonios.
Constraints: estático HTML/CSS/JS; bilingüe data-es/data-en; formulario y redes como marcadores; solo blanco y negro en la interfaz (pin del usuario: "No uses colores, solo blanco y negro"); la obra se muestra con su color original sin filtros.
Open decisions: backend del formulario; URLs de redes.

## Direction contract

THESIS: La página es un taller de grabado: un bloque negro tallado a gubia lleva el nombre y la acción, y cada dibujo se presenta como estampa sobre papel con su inscripción a lápiz. Rechaza la galería negra con cuadrícula masonry y texto fino que trae cualquier portafolio.

OWN-WORLD: Tres valores: tinta #0d0d0d, papel #f3f3f1 (neutro; el detector rechazó el crema #f2f0eb), grafito #5c5c5c. Bloques negros con marcas de gubia trazadas en SVG; estampas en papel con huella de plancha (marco hundido) y inscripción fija: título a lápiz a la izquierda y estado o firma a la derecha en una línea, técnica · tamaño · año centrada debajo. Letra de madera Ultra con filtro de talla para títulos; Archivo para texto y UI; Reenie Beanie solo para inscripciones a lápiz. Botones = tacos tallados de borde irregular; activo = subrayado a lápiz.

STORY: El visitante ve el Joker como estampa grande, entiende "retratos y terror a grafito, bolígrafo y digital, comisiones abiertas", recorre la hoja de pruebas por técnica, abre una obra en el visor (07 / 30), compara A5/A4/A3 a escala real con precio, y escribe por el formulario.

FIRST VIEWPORT: Escritorio: bloque negro tallado ocupa ~58% izquierdo a toda altura con ANGEL OLIVERA apilado en letra de madera (~8.5rem), una línea de oficio y dos tacos: "Pide tu retrato" (primario, papel sobre negro) y "Ver obra". La estampa del Joker (retrato vertical) monta sobre el borde del bloque; a la derecha, dos estampas pequeñas apiladas. Navegación en la cabecera del bloque. Móvil: bloque arriba con nombre y acciones, estampa del Joker debajo solapando el borde.

FORM: Candidato 5 de la lista ordenada (taller de grabado), tirada de re-roll 2. seed:57244ba05c4b76fa. Señal: rodillo de tinta que entinta el bloque una sola vez al cargar; visor con contador; tamaños a escala real.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
