import { GitHub, GitHubError } from "./github.js";
import { prepararImagen } from "./imagenes.js";
import { TECNICAS, applyToIndex, validate, uniqueId, esc, visibles } from "../shared/obras-render.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const TOKEN_KEY = "ao-admin-token";
const DATA_PATH = "data/obras.json";
const IMG_DIR = "imagenes/web/";

const state = {
  gh: null,
  headSha: "",
  treeSha: "",
  jsonSha: "",
  existing: new Set(), // rutas que ya están en GitHub dentro de imagenes/web/
  baseline: null, // datos tal como están publicados
  data: null, // copia de trabajo
  blobs: new Map(), // ruta -> Blob de imágenes nuevas sin publicar
  previews: new Map(), // ruta -> URL local para ver imágenes nuevas
  editing: null, // { id } o { id: null } para una obra nueva
  image: null, // imagen preparada en el editor
  altTouched: false,
  busy: false,
  lastDeleted: null,
};

const clone = (v) => JSON.parse(JSON.stringify(v));
const byId = (id, data = state.data) => data.obras.find((o) => o.id === id);
const imgUrl = (path) => state.previews.get(path) || `../${path}`;
const label = (o) => `«${o.titulo}»`;

/* ---------- Acceso ---------- */

function storedToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
}

function showLogin(message) {
  $("#loading").hidden = true;
  $("#app").hidden = true;
  $("#login").hidden = false;
  const err = $("#login-error");
  err.textContent = message || "";
  err.hidden = !message;
  $("#token").focus();
}

$("#login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const token = $("#token").value.trim();
  if (!token) return showLogin("Pega tu token de GitHub para entrar.");
  const button = $("#login-submit");
  button.disabled = true;
  button.textContent = "Comprobando…";
  try {
    await start(token);
    (($("#remember").checked) ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
    $("#token").value = "";
  } catch (err) {
    showLogin(err.message);
  } finally {
    button.disabled = false;
    button.textContent = "Entrar";
  }
});

$("#logout").addEventListener("click", () => {
  if (isDirty() && !confirm("Tienes cambios sin publicar. Si sales, se pierden. ¿Salir igualmente?")) return;
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  state.data = state.baseline;
  location.reload();
});

async function start(token) {
  const gh = new GitHub(token);
  await gh.checkAccess();
  const head = await gh.headSha();
  let file;
  try {
    file = await gh.readText(DATA_PATH, head);
  } catch (err) {
    if (err.status === 404) throw new GitHubError("En GitHub todavía no está el archivo data/obras.json. Sube primero la versión nueva del sitio y vuelve a entrar.", 404);
    throw err;
  }
  const listing = await gh.listPaths(head, IMG_DIR);
  Object.assign(state, {
    gh,
    headSha: head,
    treeSha: listing.treeSha,
    jsonSha: file.sha,
    existing: listing.paths,
    baseline: JSON.parse(file.text),
  });
  state.baseline.portada ??= { principal: "", laterales: [] };
  state.data = clone(state.baseline);
  $("#login").hidden = true;
  $("#loading").hidden = true;
  $("#app").hidden = false;
  render();
}

/* ---------- Cambios pendientes ---------- */

function changes() {
  const before = new Map(state.baseline.obras.map((o) => [o.id, o]));
  const after = new Map(state.data.obras.map((o) => [o.id, o]));
  const added = state.data.obras.filter((o) => !before.has(o.id));
  const removed = state.baseline.obras.filter((o) => !after.has(o.id));
  const edited = state.data.obras.filter((o) => before.has(o.id) && JSON.stringify(o) !== JSON.stringify(before.get(o.id)));
  const order = (list) => list.filter((o) => before.has(o.id) && after.has(o.id)).map((o) => o.id).join("|");
  const reordered = order(state.baseline.obras) !== order(state.data.obras);
  const cover = JSON.stringify(state.baseline.portada) !== JSON.stringify(state.data.portada);
  const total = added.length + removed.length + edited.length + (reordered ? 1 : 0) + (cover ? 1 : 0);
  const flipped = edited.filter((o) => Boolean(o.oculta) !== Boolean(before.get(o.id).oculta));
  const hidden = flipped.filter((o) => o.oculta);
  const shown = flipped.filter((o) => !o.oculta);
  const strip = ({ oculta, ...rest }) => JSON.stringify(rest);
  const onlyFlip = (o) => strip(o) === strip(before.get(o.id));
  const otherEdits = edited.filter((o) => !flipped.includes(o) || !onlyFlip(o));
  return { added, removed, edited, otherEdits, hidden, shown, reordered, cover, total };
}

const isDirty = () => state.data && changes().total > 0;

function commitMessage(c) {
  const parts = [];
  const names = (list) => list.map((o) => `«${o.titulo}»`).join(", ");
  if (c.added.length) parts.push(`añade ${names(c.added)}`);
  if (c.otherEdits.length) parts.push(`edita ${names(c.otherEdits)}`);
  if (c.hidden.length) parts.push(`oculta ${names(c.hidden)}`);
  if (c.shown.length) parts.push(`muestra ${names(c.shown)}`);
  if (c.removed.length) parts.push(`quita ${names(c.removed)}`);
  if (c.reordered) parts.push("cambia el orden");
  if (c.cover) parts.push("cambia la portada");
  const text = parts.join("; ");
  return `Panel: ${text.length > 180 ? `${c.total} cambios en la galería` : text}`;
}

function renderPending() {
  const c = changes();
  const pending = $("#pending");
  pending.textContent = c.total === 0 ? "Sin cambios" : c.total === 1 ? "1 cambio sin publicar" : `${c.total} cambios sin publicar`;
  pending.classList.toggle("is-dirty", c.total > 0);
  $("#publish").disabled = c.total === 0 || state.busy;
  $("#discard").disabled = c.total === 0 || state.busy;
}

addEventListener("beforeunload", (e) => {
  if (isDirty()) e.preventDefault();
});

/* ---------- Avisos ---------- */

function banner(kind, html, action) {
  const el = $("#banner");
  el.className = `banner banner-${kind}`;
  el.innerHTML = html;
  if (action) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "link-btn";
    btn.textContent = action.text;
    btn.addEventListener("click", () => {
      el.hidden = true;
      action.run();
    });
    el.append(" ", btn);
  }
  el.hidden = false;
}

/* ---------- Lista de obras ---------- */

function metaText(o) {
  return [TECNICAS[o.tecnica]?.es, o.tamano, o.anio].filter(Boolean).join(" · ");
}

function render() {
  const { data } = state;
  const c = changes();
  const addedIds = new Set(c.added.map((o) => o.id));
  const editedIds = new Set(c.edited.map((o) => o.id));
  const cover = [data.portada.principal, ...(data.portada.laterales || [])];
  const query = $("#search").value.trim().toLowerCase();
  const visible = data.obras.filter((o) => !query || o.titulo.toLowerCase().includes(query));
  const filtering = Boolean(query);

  const hiddenCount = data.obras.length - visibles(data).length;
  $("#works-count").textContent = hiddenCount ? `${data.obras.length} · ${hiddenCount} ${hiddenCount === 1 ? "oculta" : "ocultas"}` : data.obras.length;
  $("#work-list").innerHTML = visible
    .map((o) => {
      const i = data.obras.indexOf(o);
      const t = esc(o.titulo);
      const tag = addedIds.has(o.id) ? '<span class="tag">Nuevo</span>' : editedIds.has(o.id) ? '<span class="tag">Editado</span>' : "";
      const coverIdx = cover.indexOf(o.id);
      const coverTag = coverIdx === 0 ? '<span class="cover-tag">Portada</span>' : coverIdx > 0 ? '<span class="cover-tag">Portada lateral</span>' : "";
      const selected = state.editing?.id === o.id ? " is-selected" : "";
      const hiddenCls = o.oculta ? " is-hidden" : "";
      return `<li class="work${selected}${hiddenCls}" data-id="${esc(o.id)}" draggable="${!filtering}">
        <span class="grip" aria-hidden="true"><svg class="icon"><use href="#i-grip"/></svg></span>
        <button type="button" class="work-open" data-act="edit" aria-label="Editar ${t}">
          <img class="work-thumb" src="${esc(imgUrl(o.imagen.chico))}" alt="" width="${o.imagen.ancho}" height="${o.imagen.alto}" loading="lazy" decoding="async">
          <span class="work-text">
            <span class="work-title">${t} ${tag}</span>
            <span class="work-meta">${esc(metaText(o))}</span>
          </span>
        </button>
        <span class="work-flags">
          <button type="button" class="state-toggle" role="switch" aria-checked="${o.disponible}" data-act="toggle" aria-label="${t}: disponible">${o.disponible ? "Disponible" : "No disponible"}</button>
          ${o.oculta ? '<span class="hidden-tag">Oculta en la web</span>' : coverTag}
        </span>
        <span class="work-actions">
          <button type="button" class="icon-btn icon-btn-eye" data-act="hide" aria-label="${o.oculta ? "Mostrar" : "Ocultar"} ${t} en la web" title="${o.oculta ? "Mostrar en la web" : "Ocultar en la web"}"><svg class="icon" aria-hidden="true"><use href="#${o.oculta ? "i-eye-off" : "i-eye"}"/></svg></button>
          <button type="button" class="icon-btn" data-act="up" aria-label="Subir ${t}" ${filtering || i === 0 ? "disabled" : ""}><svg class="icon" aria-hidden="true"><use href="#i-up"/></svg></button>
          <button type="button" class="icon-btn" data-act="down" aria-label="Bajar ${t}" ${filtering || i === data.obras.length - 1 ? "disabled" : ""}><svg class="icon" aria-hidden="true"><use href="#i-down"/></svg></button>
          <button type="button" class="icon-btn icon-btn-danger" data-act="delete" aria-label="Quitar ${t}"><svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg></button>
        </span>
      </li>`;
    })
    .join("");

  const empty = $("#empty");
  empty.hidden = visible.length > 0;
  if (!visible.length) {
    empty.textContent = data.obras.length ? `Ninguna obra se llama «${$("#search").value.trim()}».` : "La galería está vacía. Pulsa «Añadir dibujo» para subir el primero.";
  }
  $(".list-hint").hidden = filtering;
  renderCover();
  renderPending();
}

function renderCover() {
  const { portada } = state.data;
  const obras = visibles(state.data);
  const ids = [portada.principal, portada.laterales?.[0], portada.laterales?.[1]];
  $$(".cover select").forEach((select) => {
    const slot = Number(select.dataset.slot);
    select.innerHTML = obras.map((o) => `<option value="${esc(o.id)}">${esc(o.titulo)}</option>`).join("");
    select.value = ids[slot] && obras.some((o) => o.id === ids[slot]) ? ids[slot] : "";
    const thumb = $(`.cover-thumb[data-slot="${slot}"]`);
    const obra = byId(select.value);
    thumb.replaceChildren();
    if (obra) {
      const img = new Image();
      img.src = imgUrl(obra.imagen.chico);
      img.alt = "";
      thumb.append(img);
    }
  });
}

$(".cover").addEventListener("change", (e) => {
  const select = e.target.closest("select");
  if (!select) return;
  const slot = Number(select.dataset.slot);
  const p = state.data.portada;
  const ids = [p.principal, p.laterales?.[0], p.laterales?.[1]];
  const other = ids.indexOf(select.value);
  if (other !== -1 && other !== slot) ids[other] = ids[slot]; // intercambia si ya estaba en otro hueco
  ids[slot] = select.value;
  state.data.portada = { principal: ids[0], laterales: [ids[1], ids[2]].filter(Boolean) };
  render();
});

$("#search").addEventListener("input", render);

$("#work-list").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const id = btn.closest(".work").dataset.id;
  const act = btn.dataset.act;
  if (act === "edit") openEditor(id);
  if (act === "up" || act === "down") move(id, act === "up" ? -1 : 1, act);
  if (act === "delete") remove(id);
  if (act === "toggle") toggleAvailable(id);
  if (act === "hide") toggleHidden(id);
});

function toggleAvailable(id) {
  const obra = byId(id);
  obra.disponible = !obra.disponible;
  if (state.editing?.id === id) f.disponible.checked = obra.disponible;
  render();
  $(`.work[data-id="${CSS.escape(id)}"] [data-act="toggle"]`)?.focus();
}

function move(id, delta, focusAct) {
  const list = state.data.obras;
  const from = list.findIndex((o) => o.id === id);
  const to = Math.max(0, Math.min(list.length - 1, from + delta));
  if (from === to) return;
  list.splice(to, 0, list.splice(from, 1)[0]);
  render();
  if (focusAct) {
    const row = $(`.work[data-id="${CSS.escape(id)}"]`);
    const target = $(`[data-act="${focusAct}"]`, row);
    (target.disabled ? $('[data-act="edit"]', row) : target).focus();
  }
}

/* Si la obra estaba en la portada, ocupa su hueco la primera obra visible que no esté ya en ella. */
function dropFromCover(id) {
  const p = state.data.portada;
  const ids = [p.principal, ...(p.laterales || [])];
  if (!ids.includes(id)) return;
  const replacement = visibles(state.data).find((o) => o.id !== id && !ids.includes(o.id));
  const next = ids.map((x) => (x === id ? replacement?.id : x)).filter(Boolean);
  state.data.portada = { principal: next[0] || "", laterales: next.slice(1) };
}

function toggleHidden(id) {
  const obra = byId(id);
  const portada = clone(state.data.portada);
  if (obra.oculta) delete obra.oculta;
  else {
    obra.oculta = true;
    dropFromCover(id);
  }
  if (state.editing?.id === id) f.oculta.checked = Boolean(obra.oculta);
  render();
  $(`.work[data-id="${CSS.escape(id)}"] [data-act="hide"]`)?.focus();
  const coverMoved = JSON.stringify(portada) !== JSON.stringify(state.data.portada);
  banner(
    "info",
    obra.oculta
      ? `Ocultaste ${esc(label(obra))}. Deja de verse en la web cuando publiques, pero sigue aquí para mostrarla otra vez.${coverMoved ? " También salió de la portada." : ""}`
      : `${esc(label(obra))} vuelve a verse en la web cuando publiques.`,
  );
}

function remove(id) {
  const list = state.data.obras;
  const index = list.findIndex((o) => o.id === id);
  const obra = list[index];
  const portada = clone(state.data.portada);
  list.splice(index, 1);
  dropFromCover(id);
  if (state.editing?.id === id) closeEditor();
  state.lastDeleted = { obra, index, portada };
  render();
  banner("info", `Quitaste ${esc(label(obra))}. Se borra de la web cuando publiques.`, {
    text: "Deshacer",
    run: () => {
      const d = state.lastDeleted;
      if (!d) return;
      state.data.obras.splice(Math.min(d.index, state.data.obras.length), 0, d.obra);
      state.data.portada = d.portada;
      state.lastDeleted = null;
      render();
    },
  });
  $("#add").focus();
}

/* Arrastrar para ordenar */
let dragId = null;
const list = $("#work-list");
list.addEventListener("dragstart", (e) => {
  const row = e.target.closest(".work");
  if (!row || row.getAttribute("draggable") !== "true") return;
  dragId = row.dataset.id;
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", dragId);
  requestAnimationFrame(() => row.classList.add("is-dragging"));
});
list.addEventListener("dragover", (e) => {
  if (!dragId) return;
  const row = e.target.closest(".work");
  if (!row) return;
  e.preventDefault();
  const after = e.clientY > row.getBoundingClientRect().top + row.offsetHeight / 2;
  $$(".drop-before, .drop-after", list).forEach((el) => el.classList.remove("drop-before", "drop-after"));
  if (row.dataset.id !== dragId) row.classList.add(after ? "drop-after" : "drop-before");
});
list.addEventListener("drop", (e) => {
  e.preventDefault();
  const row = e.target.closest(".work");
  if (!dragId || !row || row.dataset.id === dragId) return endDrag();
  const items = state.data.obras;
  const moving = items.splice(items.findIndex((o) => o.id === dragId), 1)[0];
  let to = items.findIndex((o) => o.id === row.dataset.id);
  if (row.classList.contains("drop-after")) to += 1;
  items.splice(to, 0, moving);
  endDrag();
  render();
});
list.addEventListener("dragend", endDrag);
function endDrag() {
  dragId = null;
  $$(".is-dragging, .drop-before, .drop-after", list).forEach((el) => el.classList.remove("is-dragging", "drop-before", "drop-after"));
}

/* ---------- Editor ---------- */

const form = $("#editor-form");
const f = {
  titulo: $("#f-titulo"),
  tamano: $("#f-tamano"),
  anio: $("#f-anio"),
  disponible: $("#f-disponible"),
  oculta: $("#f-oculta"),
  alt: $("#f-alt"),
};

function suggestedAlt() {
  const titulo = f.titulo.value.trim();
  if (!titulo) return "";
  const tec = form.elements.tecnica.value;
  if (tec === "digital") return `Ilustración digital de ${titulo}`;
  if (tec === "boligrafo") return `Dibujo a bolígrafo de ${titulo}`;
  return `Dibujo a grafito de ${titulo}`;
}

function setPreview(src) {
  const box = $("#drop-preview");
  box.replaceChildren();
  if (src) {
    const img = new Image();
    img.src = src;
    img.alt = "";
    box.append(img);
  }
  box.hidden = !src;
  $("#drop-empty").hidden = Boolean(src);
  $("#file-label").textContent = src ? "Cambiar imagen" : "Elegir imagen";
}

function openEditor(id) {
  const obra = id ? byId(id) : null;
  state.editing = { id: obra ? obra.id : null };
  state.image = null;
  state.altTouched = Boolean(obra);
  form.reset();
  clearErrors();
  $("#editor-title").textContent = obra ? `Editar ${label(obra)}` : "Nuevo dibujo";
  $("#editor-save").textContent = obra ? "Guardar cambios" : "Añadir a la galería";
  f.titulo.value = obra?.titulo || "";
  form.elements.tecnica.value = obra?.tecnica || "grafito";
  f.tamano.value = obra?.tamano || "";
  f.anio.value = obra?.anio || String(new Date().getFullYear());
  f.disponible.checked = obra ? obra.disponible : true;
  f.oculta.checked = Boolean(obra?.oculta);
  f.alt.value = obra?.alt || "";
  setPreview(obra ? imgUrl(obra.imagen.grande || obra.imagen.chico) : "");
  $("#drop-info").textContent = obra ? "" : "JPG, PNG o WebP. Se reduce sola para la web.";
  $("#editor-idle").hidden = true;
  form.hidden = false;
  document.body.classList.add("is-editing");
  render();
  (obra ? f.titulo : $("#file")).focus({ preventScroll: true });
  if (matchMedia("(max-width: 980px)").matches) scrollTo({ top: 0 });
}

function closeEditor() {
  const id = state.editing?.id;
  state.editing = null;
  state.image = null;
  form.hidden = true;
  $("#editor-idle").hidden = false;
  document.body.classList.remove("is-editing");
  render();
  const row = id && $(`.work[data-id="${CSS.escape(id)}"] .work-open`);
  if (row) row.focus({ preventScroll: false });
}

$("#add").addEventListener("click", () => openEditor(null));
$("#add-2").addEventListener("click", () => openEditor(null));
$("#editor-cancel").addEventListener("click", closeEditor);
$("#editor-back").addEventListener("click", closeEditor);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.editing && !state.busy) closeEditor();
});

f.alt.addEventListener("input", () => (state.altTouched = f.alt.value.trim() !== ""));
form.addEventListener("input", (e) => {
  if (e.target.getAttribute("aria-invalid") === "true") e.target.removeAttribute("aria-invalid");
});
const syncAlt = () => {
  if (!state.altTouched) f.alt.value = suggestedAlt();
};
f.titulo.addEventListener("input", syncAlt);
$("#f-tecnica").addEventListener("change", syncAlt);

async function takeFile(file) {
  if (!file) return;
  const info = $("#drop-info");
  const save = $("#editor-save");
  save.disabled = true;
  $("#drop").classList.add("is-working");
  info.textContent = "Preparando la imagen…";
  try {
    const img = await prepararImagen(file);
    state.image = img;
    setPreview(URL.createObjectURL(img.grande?.blob || img.chico.blob));
    const kb = Math.round(((img.chico.blob.size + (img.grande?.blob.size || 0)) / 1024));
    info.textContent = `Lista: ${img.original.ancho} × ${img.original.alto} px, se publica en ${img.grande ? `${img.ancho} y ${img.anchoGrande}` : img.ancho} px de ancho (${kb} KB).`;
    $("#drop").classList.remove("is-invalid");
  } catch (err) {
    info.textContent = err.message;
    $("#drop").classList.add("is-invalid");
  } finally {
    save.disabled = false;
    $("#drop").classList.remove("is-working");
  }
}

$("#file").addEventListener("change", (e) => takeFile(e.target.files[0]));
const drop = $("#drop");
drop.addEventListener("dragover", (e) => {
  if (![...e.dataTransfer.types].includes("Files")) return;
  e.preventDefault();
  drop.classList.add("is-over");
});
drop.addEventListener("dragleave", () => drop.classList.remove("is-over"));
drop.addEventListener("drop", (e) => {
  if (!e.dataTransfer.files.length) return;
  e.preventDefault();
  drop.classList.remove("is-over");
  takeFile(e.dataTransfer.files[0]);
});

function clearErrors() {
  $("#form-error").hidden = true;
  $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
  $("#drop").classList.remove("is-invalid");
}

function storeImage(id, img) {
  const stamp = Date.now().toString(36).slice(-6);
  const name = (size, ext) => `${IMG_DIR}${id}-${stamp}-${size}.${ext}`;
  const chico = name(720, img.chico.ext);
  state.blobs.set(chico, img.chico.blob);
  state.previews.set(chico, URL.createObjectURL(img.chico.blob));
  const out = { chico, ancho: img.ancho, alto: img.alto };
  if (img.grande) {
    const grande = name(1400, img.grande.ext);
    state.blobs.set(grande, img.grande.blob);
    state.previews.set(grande, URL.createObjectURL(img.grande.blob));
    Object.assign(out, { grande, anchoGrande: img.anchoGrande });
  }
  return out;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  const isNew = !state.editing.id;
  const problems = [];
  const mark = (el, text) => {
    el.setAttribute("aria-invalid", "true");
    problems.push([el, text]);
  };
  if (isNew && !state.image) {
    $("#drop").classList.add("is-invalid");
    problems.push([$("#file"), "Falta la imagen del dibujo."]);
  }
  if (!f.titulo.value.trim()) mark(f.titulo, "Escribe el título.");
  const anio = f.anio.value.trim();
  if (anio && !/^\d{4}$/.test(anio)) mark(f.anio, "El año debe tener cuatro cifras, por ejemplo 2026.");
  if (!f.alt.value.trim()) mark(f.alt, "Describe la imagen en una frase.");
  if (problems.length) {
    const box = $("#form-error");
    box.textContent = problems.map(([, t]) => t).join(" ");
    box.hidden = false;
    problems[0][0].focus();
    return;
  }

  const fields = {
    titulo: f.titulo.value.trim(),
    tecnica: form.elements.tecnica.value,
    tamano: f.tamano.value,
    anio,
    disponible: f.disponible.checked,
    alt: f.alt.value.trim(),
  };
  let obra;
  if (isNew) {
    const taken = [...state.data.obras, ...state.baseline.obras].map((o) => o.id);
    const id = uniqueId(fields.titulo, taken);
    obra = { id, ...fields, imagen: storeImage(id, state.image) };
    state.data.obras.unshift(obra);
  } else {
    obra = byId(state.editing.id);
    Object.assign(obra, fields);
    if (state.image) obra.imagen = storeImage(obra.id, state.image);
  }
  if (f.oculta.checked) {
    obra.oculta = true;
    dropFromCover(obra.id);
  } else {
    delete obra.oculta;
    if (!state.data.portada.principal) state.data.portada.principal = obra.id;
  }
  closeEditor();
  banner("info", `${isNew ? "Añadiste" : "Guardaste"} ${esc(label(obra))}. Sale en la web cuando pulses «Publicar cambios».`);
  const row = $(`.work[data-id="${CSS.escape(obra.id)}"]`);
  if (row) {
    row.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    row.classList.add("is-flash");
    setTimeout(() => row.classList.remove("is-flash"), 1600);
  }
});

/* ---------- Descartar y publicar ---------- */

$("#discard").addEventListener("click", () => {
  if (!confirm("¿Descartar todos los cambios sin publicar? La web se queda como está.")) return;
  state.data = clone(state.baseline);
  state.blobs.clear();
  state.lastDeleted = null;
  if (state.editing) closeEditor();
  $("#banner").hidden = true;
  render();
});

function setBusy(busy, text) {
  state.busy = busy;
  document.body.classList.toggle("is-busy", busy);
  $("#publish").textContent = busy ? text || "Publicando…" : "Publicar cambios";
  $$(".work-list button, .cover select, #add, #add-2, #editor-form button, #logout").forEach((el) => {
    if (busy) {
      el.dataset.wasDisabled = el.disabled;
      el.disabled = true;
    } else {
      el.disabled = el.dataset.wasDisabled === "true";
      delete el.dataset.wasDisabled;
    }
  });
  renderPending();
}

const imagePaths = (data) => new Set(data.obras.flatMap((o) => [o.imagen.chico, o.imagen.grande].filter(Boolean)));

$("#publish").addEventListener("click", async () => {
  const errors = validate(state.data);
  if (errors.length) return banner("error", esc(errors.join(" ")));
  const c = changes();
  setBusy(true, "Comprobando…");
  try {
    const { gh } = state;
    const head = await gh.headSha();
    let baseTree = state.treeSha;
    if (head !== state.headSha) {
      const remote = await gh.readText(DATA_PATH, head);
      if (remote.sha !== state.jsonSha) {
        throw new GitHubError("Alguien cambió las obras en GitHub mientras editabas. Recarga el panel para ver la versión nueva; tus cambios no se publicaron.", 409);
      }
      const listing = await gh.listPaths(head, IMG_DIR);
      state.existing = listing.paths;
      baseTree = listing.treeSha;
    }
    const index = await gh.readText("index.html", head);
    const html = applyToIndex(index.text, state.data);
    const json = `${JSON.stringify(state.data, null, 2)}\n`;
    const used = imagePaths(state.data);
    const blobs = Object.fromEntries([...state.blobs].filter(([path]) => used.has(path)));
    const deletes = [...imagePaths(state.baseline)]
      .filter((p) => !used.has(p))
      .flatMap((p) => [p, `${p}.json`])
      .filter((p) => state.existing.has(p));

    const commit = await gh.commit({
      parentSha: head,
      baseTreeSha: baseTree,
      texts: { [DATA_PATH]: json, "index.html": html },
      blobs,
      deletes,
      message: commitMessage(c),
      onProgress: (text) => ($("#publish").textContent = text),
    });

    state.headSha = commit.sha;
    state.treeSha = commit.tree.sha;
    state.jsonSha = (await gh.readText(DATA_PATH, commit.sha)).sha;
    deletes.forEach((p) => state.existing.delete(p));
    Object.keys(blobs).forEach((p) => state.existing.add(p));
    state.blobs.clear();
    state.baseline = clone(state.data);
    state.lastDeleted = null;
    const link = commit.html_url ? ` <a href="${esc(commit.html_url)}" target="_blank" rel="noopener">Ver el cambio en GitHub</a>` : "";
    banner("ok", `Publicado. La web se actualiza en uno o dos minutos.${link}`);
  } catch (err) {
    banner("error", esc(err.message || "No se pudo publicar. Inténtalo otra vez."));
  } finally {
    setBusy(false);
    render();
  }
});

/* ---------- Arranque ---------- */

const token = storedToken();
if (token) {
  start(token).catch((err) => {
    if (err.status === 401 || err.status === 404 || err.status === 403) {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
    }
    showLogin(err.message);
  });
} else {
  showLogin();
}
