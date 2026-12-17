---
name: Angel Olivera · Dibujos
description: Portafolio de dibujo como taller de grabado, solo tinta y papel.
colors:
  ink: "#0d0d0d"
  paper: "#f3f3f1"
  graphite: "#5c5c5c"
  paper-dim: "#b6b6b3"
  rule: "rgba(243, 243, 241, 0.18)"
typography:
  display:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "clamp(3.5rem, 7.6vw, 8.25rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  display-stacked:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "clamp(3rem, 15.5vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  colophon:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "clamp(1.75rem, 8.2vw, 11rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "clamp(2.25rem, 8.5vw, 7.25rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline-mobile:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "10.4vw"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "clamp(2.25rem, 8cqi, 4.25rem)"
    fontWeight: 400
    lineHeight: 0.9
    fontFeature: "\"tnum\" 1"
  sheet-letter:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "clamp(1.4rem, 7cqi, 3.75rem)"
    fontWeight: 400
    lineHeight: 0.9
  menu:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.1
  counter:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "\"tnum\" 1"
  step:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.3
  brand:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1
  button:
    fontFamily: "Ultra, Rockwell Extra Bold, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  lead-hero:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.55vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.4
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  input:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  note:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  price-usd:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  sheet-price:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(0.75rem, 2.3cqi, 1rem)"
    fontWeight: 600
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
  label-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.14em"
  meta:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontFeature: "\"tnum\" 1"
  inscription-hero:
    fontFamily: "Reenie Beanie, Bradley Hand, cursive"
    fontSize: "clamp(1.75rem, 2.2vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1
  inscription-viewer:
    fontFamily: "Reenie Beanie, Bradley Hand, cursive"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1
  inscription-title:
    fontFamily: "Reenie Beanie, Bradley Hand, cursive"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
  inscription:
    fontFamily: "Reenie Beanie, Bradley Hand, cursive"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
  inscription-sm:
    fontFamily: "Reenie Beanie, Bradley Hand, cursive"
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1
  inscription-sign:
    fontFamily: "Reenie Beanie, Bradley Hand, cursive"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1
  inscription-sign-sm:
    fontFamily: "Reenie Beanie, Bradley Hand, cursive"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
spacing:
  pad: "clamp(1.25rem, 4vw, 4rem)"
  gap: "clamp(1rem, 2vw, 2rem)"
  bar: "4rem"
  section: "clamp(5rem, 11vw, 10rem)"
  platemark: "7px"
components:
  taco-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "1.05rem 1.5rem 0.95rem"
  taco-paper-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  taco-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "1.05rem 1.5rem 0.95rem"
  taco-ink-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  taco-line:
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "1.05rem 1.5rem 0.95rem"
  taco-line-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.paper-dim}"
    typography: "{typography.label}"
    padding: "0.5rem 0 0.6rem"
  nav-link-active:
    textColor: "{colors.paper}"
  filter:
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    padding: "0.5rem 0 0.65rem"
  filter-active:
    textColor: "{colors.ink}"
  proof:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(0.6rem, 1.1vw, 1rem) clamp(0.6rem, 1.1vw, 1rem) clamp(0.5rem, 0.8vw, 0.75rem)"
  proof-sheet-item:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1rem, 2vw, 1.75rem)"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(0.5rem, 2cqi, 1rem)"
  sheet-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  field-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.none}"
    padding: "0.8rem 0.95rem"
    height: "3rem"
  viewer-btn:
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    size: "3rem"
  viewer-btn-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
---

# Design System: Angel Olivera · Dibujos

## Overview

**Creative North Star: "El taller de grabado"**

La página es un taller de grabado. Los bloques negros son planchas talladas a gubia: llevan el nombre y las acciones del inicio, el formulario de contacto (con la gubia apagada por un velo de tinta) y el visor. La obra y las comisiones viven sobre papel, como la mesa donde se tienden las pruebas. Cada dibujo entra como estampa con huella de plancha y una inscripción a lápiz debajo, como una prueba de artista firmada. La interfaz habla solo en tinta y papel; el único color de la página es el de la obra, que se muestra tal cual, sin filtros.

El material manda sobre la decoración: los cortes en V de la gubia agrupados hacia los bordes de la plancha (`assets/gouge.svg`), los bordes desgarrados (`edge-v.svg`, `edge-h.svg`), el filo cortado de los tacos (`taco-mask.svg`) y el filtro SVG de talla (`#carve`, `#carve-soft`) son la textura entera del sistema. Las letras de madera se tallan, los botones son tacos recortados, el estado activo es un trazo de lápiz. Nada brilla, nada se redondea.

Se rechaza la galería negra con cuadrícula masonry de tarjetas y texto fino que trae cualquier portafolio, y se rechaza cualquier acento de color en la interfaz (pin del usuario: solo blanco y negro).

**Key Characteristics:**
- Dos materiales: plancha negra entintada y papel claro; grafito como tercer valor para lo secundario.
- Letra de madera Ultra tallada para títulos; Archivo para todo lo que se lee; Reenie Beanie solo para inscripciones a lápiz.
- La galería es una hoja de pruebas sobre papel: hojas del mismo ancho, derechas y alineadas por filas, con la huella de plancha ceñida a cada imagen.
- Esquinas rectas en todo; la irregularidad la ponen los SVG de corte y el filtro de talla, no el radio.
- Un solo gesto de entrada: el rodillo entinta el bloque una vez al cargar.

## Colors

Monocromo estricto: tres valores de taller más un papel apagado para texto secundario sobre negro.

### Neutral
- **Tinta de grabado** (#0d0d0d): fondo de los bloques (`.block`: inicio y contacto, este último con un velo de tinta al 60% sobre la gubia), cabecera, visor y su telón, hoja de tamaño elegida; texto sobre papel; filetes de 1.5px entre secciones de papel, ficha de tamaño y colofón.
- **Papel de estampa** (#f3f3f1): fondo de la página (obra, comisiones, colofón), cuerpo de cada estampa y hoja de tamaño, campos del formulario, tacos primarios sobre negro, trazo de los cortes de gubia y del lápiz claro.
- **Grafito** (#5c5c5c): firma y estado a lápiz, metadatos de inscripción, filtros en reposo, notas, precio en USD, etiquetas de definición, filete fino de las hojas de tamaño, placeholders.
- **Papel apagado** (#b6b6b3): texto secundario y enlaces en reposo sobre bloque negro (navegación, redes, etiquetas de campo, texto de contacto, metadatos del visor).
- **Filete** (rgba(243, 243, 241, 0.18)): línea divisoria fina sobre negro (barra del visor, menú móvil).

### Named Rules
**The Tinta y Papel Rule.** La interfaz no tiene ni un tono fuera de estos valores; el color solo existe dentro de las imágenes de la obra, que nunca se filtran ni se desaturan.

**The Plancha Invertida Rule.** Sobre plancha negra el texto es papel o papel apagado; sobre papel, tinta o grafito. Un estado activo o elegido invierte el par (papel sobre tinta ↔ tinta sobre papel) o sube de grafito a tinta; no se introduce un tercer color para marcarlo.

## Typography

**Display Font:** Ultra (fallback Rockwell Extra Bold, serif), letra de madera de serifa gruesa, siempre en mayúsculas; los títulos pasan por el filtro de talla `#carve` para que parezcan impresos desde un bloque.
**Body Font:** Archivo (variable 100–900, fallback system-ui), grotesca sobria para lectura, etiquetas y UI.
**Pencil Font:** Reenie Beanie (fallback Bradley Hand, cursive), letra a lápiz reservada a inscripciones bajo las estampas, rótulo de tamaños, título del visor y mensaje del formulario.

### Hierarchy
La escala no es modular: cada paso responde a un objeto del taller. Estos son todos los tamaños que se usan; un tamaño nuevo entra aquí antes que en el CSS.

**Madera (Ultra 400, mayúsculas)**
- **Display** (clamp(3.5rem, 7.6vw, 8.25rem), interlínea 0.86, tracking −0.01em): el nombre apilado en el bloque del inicio. **Display apilado** (clamp(3rem, 15.5vw, 7rem)) por debajo de 860px.
- **Colofón** (clamp(1.75rem, 8.2vw, 11rem), 0.86): el nombre de una línea en el pie.
- **Headline** (clamp(2.25rem, 8.5vw, 7.25rem), 0.86): títulos de sección tallados, `text-wrap: balance`; **Headline móvil** (10.4vw) por debajo de 760px.
- **Numeral** (clamp(2.25rem, 8cqi, 4.25rem), 0.9, cifras tabulares): precio grande en COP. **Letra de hoja** (clamp(1.4rem, 7cqi, 3.75rem), 0.9): A5/A4/A3.
- **Menú** (2.5rem, 1.1): enlaces del menú móvil, tallados con `#carve-soft`.
- **Contador** (1.5rem, 1, tabulares): "07 / 30" del visor. **Paso** (1.25rem, 1.3): números de los pasos de comisión. **Marca** (1.05rem): "A. Olivera" en la cabecera.
- **Button** (1rem, 1, tracking 0.02em): todos los tacos.

**Texto (Archivo)**
- **Lead del inicio** (400, clamp(1.125rem, 1.55vw, 1.4rem), 1.4, máx. 34ch): línea de oficio en el bloque.
- **Lead** (400, clamp(1.125rem, 1.6vw, 1.35rem), 1.45, máx. 34ch): entrada de cada sección.
- **Body** (400, 1.0625rem, 1.6): texto corrido. **Input** (1rem): texto de los campos. **Nota** (0.9375rem, grafito, máx. 52ch).
- **Precio USD** (600, 0.875rem, tracking 0.08em, grafito). **Precio de hoja** (600, clamp(0.75rem, 2.3cqi, 1rem), tabulares).
- **Label** (600, 0.8125rem, tracking 0.14em, mayúsculas): navegación, filtros, redes, colofón, "COP". **Label pequeño** (600, 0.75rem, tracking 0.14em): etiquetas de campo y selector de idioma.
- **Meta** (600, 0.6875rem, tracking 0.08em, mayúsculas, tabulares, sin cortes de línea): técnica · tamaño · año bajo la estampa; también términos de la ficha de tamaño, sellos y metadatos del visor (tracking 0.12–0.14em).

**Lápiz (Reenie Beanie 400)**
- **Inscripción del inicio** (clamp(1.75rem, 2.2vw, 2.1rem), 1): título bajo el Joker. **Inscripción del visor** (1.9rem, 1).
- **Título de inscripción** (1.75rem, 1, sin cortes y con elipsis): título de cada estampa de la hoja de pruebas.
- **Inscription** (1.5rem, 1): título de estampa entre 901px y 1200px y en las dos estampas laterales del inicio; rótulo de tamaños y mensaje del formulario (1.1).
- **Inscripción pequeña** (1.4rem, admite cortes, `text-wrap: balance`): título de estampa por debajo de 600px; baja a 1.3rem por debajo de 420px.
- **Firma** (1.3rem, 1, grafito): firma y estado; **Firma pequeña** (1.15rem) por debajo de 420px.

### Named Rules
**The Lápiz Solo Inscribe Rule.** Reenie Beanie escribe lo que un grabador escribiría a lápiz en el margen de una prueba: título, firma, estado, una nota. Nunca un titular, un botón ni texto corrido.

**The Madera Tallada Rule.** Ultra va siempre en mayúsculas; los títulos llevan `#carve` y las letras de hoja, sellos y menú móvil llevan `#carve-soft`. Los tacos ya no se filtran: su talla es el recorte de `taco-mask.svg`.

## Layout

Página única de flujo vertical: inicio partido (plancha), obra y comisiones (papel), contacto (plancha), colofón (papel). Margen lateral fluido `--pad` (clamp(1.25rem, 4vw, 4rem)); cabecera fija de `--bar` (4rem) que también fija `scroll-padding-top`. Secciones con aire generoso: clamp(5rem, 11vw, 10rem) vertical en comisiones y contacto, clamp(5rem, 10vw, 9rem) arriba en la obra.

- **Inicio:** rejilla 57fr / 43fr a altura de viewport menos la barra. El bloque negro ocupa la izquierda con nombre arriba y un pie (línea de oficio + tacos) separado 2rem; su borde derecho e inferior (escritorio) es desgarrado. La pared de estampas (Joker grande a dos filas, dos estampas pequeñas apiladas y giradas entre −1.2° y +1.4°) se monta sobre el borde con un solape `--overlap` de clamp(6rem, 10vw, 10.5rem).
- **Obra:** hoja de pruebas en rejilla alineada de 3 columnas desde 901px y 2 columnas por debajo, también en móvil, con separación clamp(2rem, 4vw, 4rem) vertical y clamp(1.5rem, 3vw, 3rem) horizontal (1.5rem / 0.75rem por debajo de 600px). Las estampas de una fila tienen el mismo ancho y alto; la imagen llena el ancho de la hoja con su altura natural, así que solo varía el margen vertical de papel. Los filtros se desplazan en horizontal por debajo de 520px.
- **Comisiones y contacto:** rejilla 5fr / 7fr con el título a todo el ancho; una sola columna desde 1100px. Un filete de tinta de 1.5px, dentro de `--pad`, separa obra y comisiones.
- **Tamaños:** contenedor con `container-type: inline-size`; las hojas A5/A4/A3 se dibujan a escala real entre sí con una unidad `--u` derivada del ancho del contenedor.

Puntos de corte observados: 1200px (título de inscripción a 1.5rem entre 901px y 1200px), 1100px (comisiones y contacto en una columna), 900px (obra en 2 columnas), 860px (inicio en una columna, borde del bloque pasa a horizontal), 760px (menú móvil, títulos a 10.4vw), 600px (inscripción apilada, hoja de pruebas compacta), 520px (filtros desplazables), 420px.

### Named Rules
**The Estampa Monta el Borde Rule.** En el inicio, la obra se superpone al borde de la plancha; nunca queda encerrada dentro de una caja alineada con ella.

**The Hoja de Pruebas Rule.** En la galería las estampas de una fila comparten ancho, alto y orientación, y la imagen siempre llena el ancho de la hoja; la diferencia de proporción entre obras se absorbe solo en el margen vertical de papel, nunca recortando la obra ni girando la hoja.

## Elevation & Depth

La profundidad es física: papel apoyado sobre la mesa o sobre la plancha, y planchas hundidas en el papel. Solo las estampas y la imagen del visor proyectan sombra, siempre difusa y en tinta; los tacos y campos son planos y marcan su borde con una línea interior.

**Shadow Vocabulary**
- **Estampa sobre papel** (`0 1px 2px rgba(13,13,13,0.22), 0 14px 30px -14px rgba(13,13,13,0.5)`): estampa en reposo.
- **Estampa levantada** (`0 2px 4px rgba(13,13,13,0.18), 0 28px 44px -18px rgba(13,13,13,0.6)`): al pasar el cursor, junto con rotación 0 y −6px.
- **Estampa sobre plancha** (`0 1px 0 rgba(243,243,241,0.08), 0 18px 36px -16px rgba(0,0,0,0.9)`): estampa dentro de un `.block`.
- **Huella de plancha** (marco a 7px: borde 1px rgba(13,13,13,0.2) con `inset 1px 1px 2px rgba(13,13,13,0.16), 1px 1px 0 rgba(255,255,255,0.7)`; en la hoja de pruebas se dibuja ceñida a la imagen con `0 0 0 7px paper, 0 0 0 8px rgba(13,13,13,0.2), 1px 1px 0 8px rgba(255,255,255,0.7)`, que se reduce a 5px sin luz por debajo de 600px).
- **Hoja hundida** (`inset 0 0 0 5px paper, inset 0 0 0 6px rgba(13,13,13,0.16), inset 2px 2px 4px 5px rgba(13,13,13,0.06)`): huella interior de las hojas de tamaño sin elegir.
- **Prueba en el visor** (`0 24px 50px -20px rgba(0,0,0,0.9)`).
- **Borde de taco** (`inset 0 0 0 2px`): contorno interior del taco al invertirse o del taco de línea; 1px–1.5px en el selector de idioma y botones del visor.

**The Huella de Plancha Rule.** Toda estampa lleva un marco hundido de 1px en tinta al 20% a 7px de la imagen, con luz de 1px abajo a la derecha; es la presión de la plancha, no un borde decorativo, y siempre ciñe la imagen, nunca la tarjeta.

## Shapes

Esquinas rectas en todo (0px); los campos fuerzan `border-radius: 0`. La forma irregular viene solo de estas fuentes: el borde desgarrado de la plancha (SVG `edge-v` / `edge-h`, 24px, sangrando 22px fuera del bloque), el filo cortado de los tacos (máscara `taco-mask.svg` estirada al 100% × 100%), el filtro de desplazamiento que tuerce títulos, letras de hoja, sellos y menú, y el subrayado a lápiz (`pencil-line.svg` / `pencil-line-ink.svg`, 0.55em de alto bajo el texto). Las hojas de tamaño llevan filete sólido de 1px grafito (tinta al pasar, 1.5px tinta elegidas); los sellos ("No disponible") borde sólido de 1.5px girado −4°.

## Components

### Tacos (botones)
Tacos de madera de filo recortado por `taco-mask.svg`, sin filtro.
- **Taco papel** (primario sobre negro): papel sobre tinta, padding 1.05rem 1.5rem 0.95rem. Hover: se invierte a tinta con contorno interior de papel de 2px.
- **Taco tinta** (primario sobre papel): tinta con texto papel. Hover: papel con contorno interior de tinta.
- **Taco de línea** (secundario sobre negro): transparente, contorno interior papel de 2px. Hover: relleno papel.
- Activo: baja 2px. Foco: contorno de 2px en `currentColor`, discontinuo, separado 4px.

### Navegación
Cabecera de tinta fija, 4rem. Marca "A. Olivera" en Ultra; enlaces en Label con papel apagado, papel al pasar o en la sección actual (`aria-current`), más subrayado a lápiz. Selector de idioma: caja de contorno interior 1px papel apagado. En móvil el menú cubre la pantalla sobre plancha con gubia y los enlaces pasan a Ultra 2.5rem tallado.

### Filtros de técnica
Botones de texto en Label sobre papel, en grafito, sin cortes de línea, con contador tabular en peso 400. El elegido (`aria-pressed="true"`) pasa a tinta con subrayado a lápiz en tinta; la hoja de pruebas cambia con View Transition (0.45s).

### Estampa (signature)
Papel con padding fluido, imagen dentro de un botón que abre el visor (cursor zoom-in), huella de plancha e inscripción en rejilla de dos columnas: en la primera línea, título a lápiz a la izquierda y estado o firma a lápiz en grafito a la derecha; en la segunda, técnica · tamaño · año en Meta, centrados y sin cortes. Por debajo de 600px la inscripción se apila en una columna alineada a la izquierda: título, estado, técnica, y tamaño · año (spans `.m-tec`, `.m-sep` oculto, `.m-rest`). Las obras vendidas llevan un sello "No disponible" en lugar del estado. En la hoja de pruebas la estampa es derecha, la imagen llena el ancho dentro de un margen de 8px y el padding es clamp(1rem, 2vw, 1.75rem) (0.6rem y huella de 5px por debajo de 600px); en el inicio va girada. Hover: se endereza y sube 6px. Foco: contorno discontinuo en tinta a 8px.

### Hojas de tamaño (signature)
Radiogrupo de tres hojas a escala real con letra en Ultra y precio tabular. Reposo: papel sólido con filete de 1px grafito y huella hundida interior. Hover: filete en tinta, −4px. Elegida: plancha de tinta con gubia, sin huella, texto papel. Debajo, una ficha separada por filete de 1.5px tinta con el precio en Numeral, USD en grafito, medidas sin cortes y un taco tinta "Pedir A4".

### Campos
Papel sobre la plancha negra de contacto (gubia apagada por un velo de tinta al 60%), sin borde ni radio, mínimo 3rem de alto (textarea 9rem), etiquetas en Label pequeño papel apagado. Foco: contorno sólido de papel a 3px. Error tras intento de envío: contorno discontinuo de papel. El select usa una flecha SVG en tinta. El mensaje de estado se escribe a lápiz en papel.

### Visor
Diálogo a pantalla completa sobre plancha con gubia: la prueba en papel con sombra en el centro, barra inferior con contador "07 / 30" en Ultra, título a lápiz, metadatos y tres botones cuadrados de 3rem (contorno interior papel apagado; hover papel con icono tinta). La imagen entra con `proof-pull`.

### Movimiento
Una sola curva, `--ease` cubic-bezier(0.16, 1, 0.3, 1). Al cargar: `ink-roll` (0.95s) descubre el bloque de izquierda a derecha, el contenido sube (0.7s, 0.4–0.5s de retardo) y las estampas del inicio caen sobre la mesa con `proof-pull` (0.8s, escalonadas 0.45/0.6/0.7s). Todo queda anulado con `prefers-reduced-motion: reduce`.

## Do's and Don'ts

### Do:
- **Do** limitar la interfaz a tinta (#0d0d0d), papel (#f3f3f1), grafito (#5c5c5c) y papel apagado (#b6b6b3).
- **Do** mostrar cada obra con su color original, sin filtros, sobre una estampa de papel con huella de plancha ceñida a la imagen e inscripción a lápiz.
- **Do** escribir Ultra siempre en mayúsculas y tallar los títulos con `#carve`.
- **Do** marcar el estado activo con el subrayado a lápiz o invirtiendo tinta y papel.
- **Do** mantener la hoja de pruebas alineada por filas, con estampas derechas e imágenes a todo el ancho de la hoja.
- **Do** mantener esquinas rectas (0px) en botones, campos, hojas y estampas.
- **Do** usar solo los tamaños de la escala tipográfica; un tamaño nuevo se documenta aquí primero.

### Don't:
- **Don't** añadir ningún color de acento a la interfaz, ni siquiera para errores o enlaces.
- **Don't** construir la galería como cuadrícula negra de tarjetas con texto fino ni como masonry de alturas desiguales.
- **Don't** usar Reenie Beanie para titulares, botones o párrafos.
- **Don't** redondear esquinas ni simular irregularidad con `border-radius`; la irregularidad viene de los SVG de corte y del filtro.
- **Don't** usar sombras duras desplazadas ni sombras proyectadas en tacos y campos.
- **Don't** repetir el rodillo de tinta ni añadir animaciones de entrada por sección; el gesto ocurre una vez.
