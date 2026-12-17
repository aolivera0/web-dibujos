const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Idioma ---------- */
const STORE_KEY = "ao-lang";
let lang = "es";

function readStoredLang() {
  try {
    return localStorage.getItem(STORE_KEY);
  } catch {
    return null;
  }
}

function setLang(next) {
  lang = next === "en" ? "en" : "es";
  root.lang = lang;
  document.querySelectorAll("[data-es]").forEach((el) => {
    const text = el.dataset[lang];
    if (text != null) el.textContent = text;
  });
  document.querySelectorAll("[data-es-label]").forEach((el) => {
    el.setAttribute("aria-label", lang === "es" ? el.dataset.esLabel : el.dataset.enLabel);
  });
  document.querySelectorAll("[data-es-ph]").forEach((el) => {
    el.placeholder = lang === "es" ? el.dataset.esPh : el.dataset.enPh;
  });
  try {
    localStorage.setItem(STORE_KEY, lang);
  } catch {
    /* sin almacenamiento: el idioma vale solo para esta visita */
  }
  renderSize();
  if (viewer.open) renderViewer();
}

document.querySelector(".lang-toggle").addEventListener("click", () => {
  setLang(lang === "es" ? "en" : "es");
});

/* ---------- Menú móvil ---------- */
const nav = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");

function setMenu(open) {
  nav.toggleAttribute("data-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  const label = open
    ? { es: "Cerrar menú", en: "Close menu" }
    : { es: "Abrir menú", en: "Open menu" };
  navToggle.dataset.esLabel = label.es;
  navToggle.dataset.enLabel = label.en;
  navToggle.setAttribute("aria-label", label[lang]);
}

navToggle.addEventListener("click", () => setMenu(!nav.hasAttribute("data-open")));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.hasAttribute("data-open")) {
    setMenu(false);
    navToggle.focus();
  }
});

/* ---------- Sección activa ---------- */
const navLinks = [...document.querySelectorAll(".nav-link")];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const on = link.getAttribute("href") === `#${entry.target.id}`;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
["inicio", "obra", "comisiones", "contacto"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) spy.observe(el);
});

/* ---------- Filtros de la galería ---------- */
const items = [...document.querySelectorAll(".sheet-item")];
const filters = [...document.querySelectorAll(".filter")];
items.forEach((item, i) => {
  item.style.viewTransitionName = `estampa-${i}`;
});

function applyFilter(tec) {
  filters.forEach((f) => f.setAttribute("aria-pressed", String(f.dataset.filter === tec)));
  items.forEach((item) => {
    item.hidden = tec !== "todo" && item.dataset.tec !== tec;
  });
}

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tec = btn.dataset.filter;
    if (document.startViewTransition && !reduceMotion.matches) {
      document.startViewTransition(() => applyFilter(tec));
    } else {
      applyFilter(tec);
    }
  });
});

/* ---------- Visor ---------- */
const viewer = document.getElementById("viewer");
const viewerStage = viewer.querySelector(".viewer-stage");
const viewerImg = document.createElement("img");
viewerImg.className = "viewer-img";
viewerImg.decoding = "async";
viewerStage.append(viewerImg);
const viewerTitle = viewer.querySelector(".viewer-title");
const viewerMeta = viewer.querySelector(".viewer-meta");
const viewerI = viewer.querySelector(".viewer-i");
const viewerN = viewer.querySelector(".viewer-n");
let viewList = [];
let viewIndex = 0;

const pad2 = (n) => String(n).padStart(2, "0");

function pieceData(item) {
  const img = item.querySelector("img");
  const meta = item.querySelector(".ins-meta");
  const state = item.querySelector(".ins-state, .stamp");
  return {
    src: img.dataset.full || img.currentSrc || img.src,
    alt: img.alt,
    title: item.querySelector(".ins-title").textContent,
    meta: [meta?.textContent.trim(), state?.textContent.trim()].filter(Boolean).join(" · "),
  };
}

function renderViewer() {
  const data = pieceData(viewList[viewIndex]);
  viewerImg.src = data.src;
  viewerImg.alt = data.alt;
  viewerTitle.textContent = data.title;
  viewerMeta.textContent = data.meta;
  viewerI.textContent = pad2(viewIndex + 1);
  viewerN.textContent = pad2(viewList.length);
}

function showPiece(index) {
  viewIndex = (index + viewList.length) % viewList.length;
  renderViewer();
  viewerImg.classList.remove("is-entering");
  void viewerImg.offsetWidth;
  viewerImg.classList.add("is-entering");
}

function openViewer(id) {
  const visible = items.filter((item) => !item.hidden);
  const find = (list) => list.findIndex((item) => item.querySelector(".proof-open").dataset.id === id);
  viewList = find(visible) > -1 ? visible : items;
  viewer.showModal();
  document.body.style.overflow = "hidden";
  showPiece(Math.max(find(viewList), 0));
}

document.querySelectorAll(".proof-open").forEach((btn) => {
  btn.addEventListener("click", () => openViewer(btn.dataset.id));
});

viewer.querySelector(".viewer-prev").addEventListener("click", () => showPiece(viewIndex - 1));
viewer.querySelector(".viewer-next").addEventListener("click", () => showPiece(viewIndex + 1));
viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewerStage.addEventListener("click", (e) => {
  if (e.target !== viewerImg) viewer.close();
});
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showPiece(viewIndex - 1);
  if (e.key === "ArrowRight") showPiece(viewIndex + 1);
});
viewer.addEventListener("close", () => {
  document.body.style.overflow = "";
  viewerImg.removeAttribute("src");
});

/* ---------- Tamaños de comisión ---------- */
const SIZES = {
  A5: {
    cm: { es: "21 × 14,8 cm", en: "21 × 14.8 cm" },
    inch: { es: "8,3 × 5,8 in", en: "8.3 × 5.8 in" },
    cop: "$50.000",
    usd: "12",
    fit: {
      es: "Cabeza y hombros de un solo sujeto.",
      en: "Head and shoulders of a single subject.",
    },
  },
  A4: {
    cm: { es: "29,7 × 21 cm", en: "29.7 × 21 cm" },
    inch: { es: "11,7 × 8,3 in", en: "11.7 × 8.3 in" },
    cop: "$80.000",
    usd: "20",
    fit: {
      es: "Cabeza y hombros de uno o dos sujetos.",
      en: "Head and shoulders of one or two subjects.",
    },
  },
  A3: {
    cm: { es: "42 × 29,7 cm", en: "42 × 29.7 cm" },
    inch: { es: "16,5 × 11,7 in", en: "16.5 × 11.7 in" },
    cop: "$125.000",
    usd: "32",
    fit: {
      es: "Cabeza y hombros de uno a tres sujetos, o un sujeto de cuerpo entero.",
      en: "Head and shoulders of one to three subjects, or one full-body subject.",
    },
  },
};

const sheets = [...document.querySelectorAll(".sheet")];
let currentSize = "A4";

function renderSize() {
  const s = SIZES[currentSize];
  document.querySelector(".size-cop-val").textContent = s.cop;
  document.querySelector(".size-usd-val").textContent = s.usd;
  document.querySelector(".size-cm").textContent = s.cm[lang];
  document.querySelector(".size-in").textContent = s.inch[lang];
  document.querySelector(".size-fit").textContent = s.fit[lang];
  document.querySelector(".size-cta-size").textContent = currentSize;
}

function selectSize(size, focus = false) {
  currentSize = size;
  sheets.forEach((sheet) => {
    const on = sheet.dataset.size === size;
    sheet.setAttribute("aria-checked", String(on));
    sheet.tabIndex = on ? 0 : -1;
    if (on && focus) sheet.focus();
  });
  renderSize();
}

sheets.forEach((sheet, i) => {
  sheet.addEventListener("click", () => selectSize(sheet.dataset.size));
  sheet.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = sheets[(i + step + sheets.length) % sheets.length];
    selectSize(next.dataset.size, true);
  });
});

/* ---------- Formulario ---------- */
const form = document.getElementById("order-form");
const status = form.querySelector(".form-status");
const sizeSelect = form.querySelector("#f-tamano");
const subject = form.querySelector("#f-asunto");
let autoSubject = "";

document.querySelector(".size-cta").addEventListener("click", (e) => {
  e.preventDefault();
  sizeSelect.value = currentSize;
  if (!subject.value || subject.value === autoSubject) {
    autoSubject = lang === "es" ? `Encargo de retrato ${currentSize}` : `Portrait commission ${currentSize}`;
    subject.value = autoSubject;
  }
  const target = document.getElementById("contacto");
  target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
  window.setTimeout(() => form.querySelector("#f-nombre").focus({ preventScroll: true }), reduceMotion.matches ? 0 : 700);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.classList.add("tried");
  const invalid = [...form.elements].filter((el) => el.willValidate && !el.checkValidity());
  if (invalid.length) {
    const names = invalid.map((el) => form.querySelector(`label[for="${el.id}"]`).textContent.toLowerCase());
    status.textContent = lang === "es" ? `Falta completar: ${names.join(", ")}.` : `Please fill in: ${names.join(", ")}.`;
    invalid[0].focus();
    return;
  }
  /* El formulario aún no tiene servicio de envío conectado. */
  status.textContent =
    lang === "es"
      ? "Este formulario aún no está conectado. Pronto podrás enviarlo desde aquí."
      : "This form isn't connected yet. You'll be able to send it from here soon.";
});

/* ---------- Inicio ---------- */
document.querySelector(".year").textContent = String(new Date().getFullYear());
setLang(readStoredLang() || "es");
selectSize("A4");
