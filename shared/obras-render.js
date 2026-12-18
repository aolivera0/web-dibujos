/*
 * Genera el HTML de la galería, los filtros y la portada a partir de data/obras.json.
 * Lo usan el panel de administración (navegador) y tools/build.mjs (Node).
 * No depende del DOM.
 */

export const TECNICAS = {
  grafito: { es: "Grafito", en: "Graphite" },
  boligrafo: { es: "Bolígrafo", en: "Ballpoint" },
  digital: { es: "Digital", en: "Digital" },
};

export const TAMANOS = ["A5", "A4", "A3"];

export const MARKERS = {
  portada: ["<!-- obras:portada -->", "<!-- /obras:portada -->"],
  filtros: ["<!-- obras:filtros -->", "<!-- /obras:filtros -->"],
  galeria: ["<!-- obras:galeria -->", "<!-- /obras:galeria -->"],
};

export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function slugify(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "obra";
}

export function uniqueId(base, taken) {
  let id = slugify(base);
  let n = 2;
  const set = new Set(taken);
  while (set.has(id)) id = `${slugify(base)}-${n++}`;
  return id;
}

function metaHTML(obra) {
  const tec = TECNICAS[obra.tecnica] || TECNICAS.grafito;
  const rest = [obra.tamano, obra.anio].filter(Boolean).join(" · ");
  let html = `<span class="ins-meta"><span class="m-tec" data-es="${esc(tec.es)}" data-en="${esc(tec.en)}">${esc(tec.es)}</span>`;
  if (rest) html += `<span class="m-sep"> · </span><span class="m-rest">${esc(rest)}</span>`;
  return `${html}</span>`;
}

function stateHTML(obra) {
  return obra.disponible
    ? '<span class="ins-state" data-es="disponible" data-en="available">disponible</span>'
    : '<span class="stamp" data-es="No disponible" data-en="Not available">No disponible</span>';
}

function srcset(img) {
  const parts = [`${img.chico} ${img.ancho}w`];
  if (img.grande && img.anchoGrande > img.ancho) parts.push(`${img.grande} ${img.anchoGrande}w`);
  return parts.join(", ");
}

function openButton(obra, inner) {
  const t = esc(obra.titulo);
  return `<button type="button" class="proof-open" data-id="${esc(obra.id)}" aria-label="Ampliar ${t}" data-es-label="Ampliar ${t}" data-en-label="Enlarge ${t}">${inner}</button>`;
}

export function galleryItemHTML(obra, ind = "        ") {
  const img = obra.imagen;
  const full = img.grande || img.chico;
  return `${ind}<li class="sheet-item" data-tec="${esc(obra.tecnica)}">
${ind}  <figure class="proof">
${ind}    ${openButton(obra, `
${ind}      <img src="${esc(img.chico)}" srcset="${esc(srcset(img))}" sizes="(max-width: 900px) 46vw, 28vw" width="${img.ancho}" height="${img.alto}" alt="${esc(obra.alt)}" loading="lazy" decoding="async" data-full="${esc(full)}">
${ind}    `)}
${ind}    <figcaption class="inscription">
${ind}      <span class="ins-title">${esc(obra.titulo)}</span>
${ind}      ${metaHTML(obra)}
${ind}      ${stateHTML(obra)}
${ind}    </figcaption>
${ind}  </figure>
${ind}</li>`;
}

/* Obras que se ven en la web: las marcadas con «oculta» se quedan en los datos pero no se publican. */
export function visibles(data) {
  return data.obras.filter((o) => !o.oculta);
}

export function galleryHTML(data) {
  return visibles(data).map((o) => galleryItemHTML(o)).join("\n");
}

export function filtersHTML(data) {
  const shown = visibles(data);
  const count = (tec) => shown.filter((o) => o.tecnica === tec).length;
  const ind = "          ";
  const btn = (key, es, en, n, on) =>
    `${ind}<button type="button" class="filter" data-filter="${key}" aria-pressed="${on}"><span data-es="${es}" data-en="${en}">${es}</span> <span class="count">${n}</span></button>`;
  return [
    btn("todo", "Todo", "All", shown.length, true),
    ...Object.entries(TECNICAS).map(([k, t]) => btn(k, t.es, t.en, count(k), false)),
  ].join("\n");
}

function heroProofHTML(obra, kind) {
  const ind = "        ";
  const img = obra.imagen;
  const isMain = kind === "main";
  const cls = isMain ? "proof proof-hero" : `proof proof-side proof-side-${kind}`;
  const imgTag = isMain
    ? `<img src="${esc(img.chico)}" srcset="${esc(srcset(img))}" sizes="(max-width: 760px) 86vw, 30vw" width="${img.ancho}" height="${img.alto}" alt="${esc(obra.alt)}" fetchpriority="high">`
    : `<img src="${esc(img.chico)}" width="${img.ancho}" height="${img.alto}" sizes="16vw" alt="${esc(obra.alt)}">`;
  const caption = isMain
    ? `<span class="ins-title">${esc(obra.titulo)}</span>
${ind}    ${metaHTML(obra)}
${ind}    <span class="ins-sign">A. Olivera</span>`
    : `<span class="ins-title">${esc(obra.titulo)}</span>
${ind}    <span class="ins-sign">A.O.</span>`;
  return `${ind}<figure class="${cls}">
${ind}  ${openButton(obra, `
${ind}    ${imgTag}
${ind}  `)}
${ind}  <figcaption class="inscription">
${ind}    ${caption}
${ind}  </figcaption>
${ind}</figure>`;
}

export function portadaHTML(data) {
  const shown = visibles(data);
  const byId = new Map(shown.map((o) => [o.id, o]));
  const slots = [
    [data.portada?.principal, "main"],
    [data.portada?.laterales?.[0], "a"],
    [data.portada?.laterales?.[1], "b"],
  ];
  const used = new Set();
  const fallback = () => shown.find((o) => !used.has(o.id));
  return slots
    .map(([id, kind]) => {
      let obra = byId.get(id);
      if (!obra || used.has(obra.id)) obra = fallback();
      if (!obra) return "";
      used.add(obra.id);
      return heroProofHTML(obra, kind);
    })
    .filter(Boolean)
    .join("\n");
}

function replaceBetween(html, [start, end], content) {
  const a = html.indexOf(start);
  const b = html.indexOf(end);
  if (a === -1 || b === -1 || b < a) throw new Error(`No se encontraron las marcas ${start} en index.html`);
  const endLine = html.lastIndexOf("\n", b) + 1;
  return `${html.slice(0, a + start.length)}\n${content}\n${html.slice(endLine)}`;
}

/* Devuelve index.html con portada, filtros y galería regenerados. */
export function applyToIndex(html, data) {
  let out = replaceBetween(html, MARKERS.portada, portadaHTML(data));
  out = replaceBetween(out, MARKERS.filtros, filtersHTML(data));
  out = replaceBetween(out, MARKERS.galeria, galleryHTML(data));
  return out;
}

/* Comprueba que los datos tienen la forma esperada; devuelve una lista de errores. */
export function validate(data) {
  const errors = [];
  if (!data || !Array.isArray(data.obras)) return ["Falta la lista de obras."];
  const ids = new Set();
  data.obras.forEach((o, i) => {
    const where = `Obra ${i + 1} (${o?.titulo || "sin título"})`;
    if (!o.id || ids.has(o.id)) errors.push(`${where}: id vacío o repetido.`);
    ids.add(o.id);
    if (!o.titulo?.trim()) errors.push(`${where}: falta el título.`);
    if (!TECNICAS[o.tecnica]) errors.push(`${where}: técnica no válida.`);
    if (!o.alt?.trim()) errors.push(`${where}: falta la descripción de la imagen.`);
    if (!o.imagen?.chico || !o.imagen?.ancho || !o.imagen?.alto) errors.push(`${where}: faltan los datos de la imagen.`);
  });
  return errors;
}
