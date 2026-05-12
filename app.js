const QUESTS = [
  // Físicas
  { id: 1,  cat: "fisicas",  text: "Correr 5K sin parar" },
  { id: 2,  cat: "fisicas",  text: "Completar 100 flexiones en una sola sesión" },
  { id: 3,  cat: "fisicas",  text: "Aprender a nadar correctamente" },
  { id: 4,  cat: "fisicas",  text: "Probar un deporte de combate durante 30 días" },
  { id: 5,  cat: "fisicas",  text: "Hacer una caminata a una montaña y llegar a la cima" },
  { id: 6,  cat: "fisicas",  text: "Hacer un baño de agua fría durante 30 días seguidos" },
  { id: 7,  cat: "fisicas",  text: "Entrenar para y completar un desafío físico" },
  { id: 8,  cat: "fisicas",  text: "Ayunar durante 24 horas y observar tu mente" },
  { id: 9,  cat: "fisicas",  text: "Aprender a hacer un pino" },
  { id: 10, cat: "fisicas",  text: "Caminar 10K pasos todos los días durante 90 días" },

  // Mentales
  { id: 11, cat: "mentales", text: "Leer 12 libros en un año" },
  { id: 12, cat: "mentales", text: "Aprender un nuevo idioma hasta nivel conversacional" },
  { id: 13, cat: "mentales", text: "Meditar durante 30 días sin faltar ni uno" },
  { id: 14, cat: "mentales", text: "Escribir en un diario todas las mañanas durante 90 días" },
  { id: 15, cat: "mentales", text: "Pasar un día completo completamente solo en silencio" },
  { id: 16, cat: "mentales", text: "Hacer una semana completa sin redes sociales" },
  { id: 17, cat: "mentales", text: "Aprender ajedrez y realmente volverse bueno en él" },
  { id: 18, cat: "mentales", text: "Estudiar un tema del que no sepas absolutamente nada" },
  { id: 19, cat: "mentales", text: "Escribir tu propia historia desde el principio hasta ahora" },
  { id: 20, cat: "mentales", text: "Memorizar 10 poemas o citas que te conmuevan" },

  // Sociales
  { id: 21, cat: "sociales", text: "Ten una conversación real con un extraño" },
  { id: 22, cat: "sociales", text: "Reconéctate con alguien con quien perdiste el contacto" },
  { id: 23, cat: "sociales", text: "Dile a alguien exactamente cuánto significa para ti" },
  { id: 24, cat: "sociales", text: "Pídele disculpas a alguien a quien le debes una disculpa" },
  { id: 25, cat: "sociales", text: "Haz un amigo en un campo completamente diferente" },
  { id: 26, cat: "sociales", text: "Pasa un día completo con tu padre o tu madre" },
  { id: 27, cat: "sociales", text: "Escribe una carta a alguien que te formó" },
  { id: 28, cat: "sociales", text: "Sé mentor de alguien más joven que tú" },
  { id: 29, cat: "sociales", text: "Organiza una cena para personas que te importan" },
  { id: 30, cat: "sociales", text: "Construye una hermandad genuina con otras personas" },

  // Aventura
  { id: 31, cat: "aventura", text: "Viajar a algún lugar completamente solo" },
  { id: 32, cat: "aventura", text: "Dormir bajo las estrellas al menos una vez" },
  { id: 33, cat: "aventura", text: "Visitar un país donde nadie te conozca" },
  { id: 34, cat: "aventura", text: "Probar algo que de verdad te dé pavor" },
  { id: 35, cat: "aventura", text: "Conducir a algún lugar sin un destino planeado" },
  { id: 36, cat: "aventura", text: "Nadar en el océano de noche" },
  { id: 37, cat: "aventura", text: "Perderte en una ciudad donde nunca hayas estado" },
  { id: 38, cat: "aventura", text: "Ver el amanecer desde algún lugar hermoso" },
  { id: 39, cat: "aventura", text: "Comer una comida completamente solo en un restaurante en el extranjero" },
  { id: 40, cat: "aventura", text: "Hacer algo que tu yo más joven encontraría increíble" },

  // Creativas
  { id: 41, cat: "creativas", text: "Aprende a cocinar 10 comidas desde cero correctamente" },
  { id: 42, cat: "creativas", text: "Aprende un instrumento y toca una canción completa" },
  { id: 43, cat: "creativas", text: "Construye o repara algo con tus propias manos" },
  { id: 44, cat: "creativas", text: "Escribe algo honesto y compártelo públicamente" },
  { id: 45, cat: "creativas", text: "Toma fotos de tu vida durante un año completo" },
  { id: 46, cat: "creativas", text: "Aprende a dibujar aunque sea mal y sigue intentándolo" },
  { id: 47, cat: "creativas", text: "Inicia un proyecto sin audiencia ni objetivo" },
  { id: 48, cat: "creativas", text: "Grábate hablando y escúchalo de verdad" },
  { id: 49, cat: "creativas", text: "Diseña algo de la nada aunque sea pequeño" },
  { id: 50, cat: "creativas", text: "Crea algo que no existía antes de que lo hicieras" },
];

const CATEGORIES = {
  fisicas:   { label: "Físicas",   icon: "💪", color: "var(--c-fisicas)"   },
  mentales:  { label: "Mentales",  icon: "🧠", color: "var(--c-mentales)"  },
  sociales:  { label: "Sociales",  icon: "🤝", color: "var(--c-sociales)"  },
  aventura:  { label: "Aventura",  icon: "🧭", color: "var(--c-aventura)"  },
  creativas: { label: "Creativas", icon: "🎨", color: "var(--c-creativas)" },
};

const RANKS = [
  { min: 0,  label: "Aventurero Novato" },
  { min: 5,  label: "Buscador de Caminos" },
  { min: 10, label: "Explorador" },
  { min: 20, label: "Caballero del Camino" },
  { min: 30, label: "Maestro de Sí Mismo" },
  { min: 40, label: "Sabio Errante" },
  { min: 50, label: "Leyenda Viva" },
];

const STORAGE_KEY = "side-quests-state-v1";
const CLIENT_ID_KEY = "side-quests-client-id";
const UPDATED_AT_KEY = "side-quests-updated-at";

const clientId = ensureClientId();
const state = loadState();

function ensureClientId() {
  let id = localStorage.getItem(CLIENT_ID_KEY);
  if (!id) {
    id = (crypto.randomUUID && crypto.randomUUID()) || fallbackUuid();
    localStorage.setItem(CLIENT_ID_KEY, id);
  }
  return id;
}

function fallbackUuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { done: {}, notes: {} };
    const parsed = JSON.parse(raw);
    return { done: parsed.done || {}, notes: parsed.notes || {} };
  } catch {
    return { done: {}, notes: {} };
  }
}

function saveState() {
  const stamp = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  localStorage.setItem(UPDATED_AT_KEY, stamp);
  scheduleSync();
}

function isDone(id) { return !!state.done[id]; }
function totalDone() { return Object.values(state.done).filter(Boolean).length; }
function countDoneByCat(cat) {
  return QUESTS.filter(q => q.cat === cat && isDone(q.id)).length;
}

function rankFor(total) {
  let current = RANKS[0].label;
  for (const r of RANKS) if (total >= r.min) current = r.label;
  return current;
}

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

let activeFilter = "all";

function render() {
  const main = $("#quests");
  main.innerHTML = "";

  const cats = activeFilter === "all"
    ? Object.keys(CATEGORIES)
    : [activeFilter];

  for (const cat of cats) {
    const info = CATEGORIES[cat];
    const section = document.createElement("section");
    section.className = "category-section";
    section.dataset.cat = cat;

    const done = countDoneByCat(cat);

    section.innerHTML = `
      <div class="category-header">
        <h2 class="category-title">
          <span class="dot" style="background:${info.color}; color:${info.color};"></span>
          ${info.icon} Misiones ${info.label}
        </h2>
        <span class="category-progress">${done} / 10 completadas</span>
      </div>
      <div class="quest-grid"></div>
    `;

    const grid = $(".quest-grid", section);
    QUESTS.filter(q => q.cat === cat).forEach(q => {
      grid.appendChild(renderQuest(q));
    });

    main.appendChild(section);
  }

  updateStats();
}

function renderQuest(q) {
  const info = CATEGORIES[q.cat];
  const el = document.createElement("article");
  el.className = "quest" + (isDone(q.id) ? " done" : "");
  el.style.setProperty("--cat-color", info.color);
  el.dataset.id = q.id;

  const hasNote = !!state.notes[q.id];

  el.innerHTML = `
    <div class="checkbox" role="checkbox" aria-checked="${isDone(q.id)}" tabindex="0" aria-label="Marcar misión ${q.id} como completada">
      <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </div>
    <div class="quest-body">
      <div class="quest-id">Misión #${String(q.id).padStart(2, "0")}</div>
      <p class="quest-text">${q.text}</p>
      <div class="quest-actions">
        <span class="tag">${info.icon} ${info.label}</span>
        <button class="icon-btn note-btn ${hasNote ? "has-note" : ""}" type="button" aria-label="Agregar nota">
          📝 ${hasNote ? "Ver nota" : "Anotar"}
        </button>
      </div>
    </div>
  `;

  $(".checkbox", el).addEventListener("click", () => toggle(q.id));
  $(".checkbox", el).addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(q.id); }
  });
  $(".note-btn", el).addEventListener("click", () => openNote(q));

  return el;
}

function toggle(id) {
  const wasDone = isDone(id);
  state.done[id] = !wasDone;
  saveState();

  const el = document.querySelector(`.quest[data-id="${id}"]`);
  if (el) {
    if (!wasDone) {
      el.classList.add("done", "just-done");
      setTimeout(() => el.classList.remove("just-done"), 400);
      const q = QUESTS.find(q => q.id === id);
      toast(`✅ ¡Misión completada! +1 XP — ${q ? q.text : ""}`);
    } else {
      el.classList.remove("done");
    }
  }

  updateCategoryHeader(QUESTS.find(q => q.id === id).cat);
  updateStats();

  if (totalDone() === 50 && !wasDone) {
    setTimeout(() => toast("🏆 ¡Has completado las 50 misiones! Eres una LEYENDA VIVA."), 600);
  }
}

function updateCategoryHeader(cat) {
  const section = document.querySelector(`.category-section[data-cat="${cat}"]`);
  if (!section) return;
  const done = countDoneByCat(cat);
  const progress = $(".category-progress", section);
  if (progress) progress.textContent = `${done} / 10 completadas`;
}

function updateStats() {
  const total = totalDone();
  const pct = (total / 50) * 100;
  $("#xpFill").style.width = pct + "%";
  $("#xpText").textContent = `${total} / 50 XP`;
  $("#level").textContent = String(Math.max(1, Math.floor(total / 5) + 1));
  $("#rankText").textContent = `Rango: ${rankFor(total)}`;
  $("#count-all").textContent = `${total}/50`;
  for (const cat of Object.keys(CATEGORIES)) {
    $(`#count-${cat}`).textContent = `${countDoneByCat(cat)}/10`;
  }
}

function setFilter(cat) {
  activeFilter = cat;
  $$(".chip").forEach(c => c.classList.toggle("active", c.dataset.cat === cat));
  render();
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

// Notes dialog
let activeNoteId = null;
function openNote(q) {
  activeNoteId = q.id;
  $("#dialogQuest").textContent = `#${String(q.id).padStart(2,"0")} — ${q.text}`;
  $("#noteText").value = state.notes[q.id] || "";
  $("#noteDialog").showModal();
  setTimeout(() => $("#noteText").focus(), 50);
}

$("#noteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (activeNoteId == null) return;
  const val = $("#noteText").value.trim();
  if (val) state.notes[activeNoteId] = val;
  else delete state.notes[activeNoteId];
  saveState();
  $("#noteDialog").close();
  const btn = document.querySelector(`.quest[data-id="${activeNoteId}"] .note-btn`);
  if (btn) {
    btn.classList.toggle("has-note", !!state.notes[activeNoteId]);
    btn.innerHTML = `📝 ${state.notes[activeNoteId] ? "Ver nota" : "Anotar"}`;
  }
  activeNoteId = null;
});

$("#dialogCancel").addEventListener("click", () => $("#noteDialog").close());

// Filter chips
$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  setFilter(btn.dataset.cat);
});

// Toolbar
$("#resetBtn").addEventListener("click", () => {
  if (confirm("¿Reiniciar todo el progreso? Esta acción no se puede deshacer.")) {
    state.done = {};
    state.notes = {};
    saveState();
    render();
    toast("🔄 Progreso reiniciado. ¡Empieza una nueva aventura!");
  }
});

$("#exportBtn").addEventListener("click", () => {
  const data = JSON.stringify(state, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `misiones-secundarias-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast("⬇️ Progreso exportado.");
});

$("#changeIdBtn").addEventListener("click", async () => {
  const current = localStorage.getItem(CLIENT_ID_KEY) || "";
  const next = prompt(
    "Pega aquí el ID (UUID) del dispositivo que quieres usar para cargar su progreso.\n\nDeja vacío y cancela para conservar el actual.",
    current
  );
  if (!next || next === current) return;
  if (!/^[0-9a-fA-F-]{36}$/.test(next.trim())) {
    toast("⚠️ El ID debe ser un UUID válido.");
    return;
  }
  localStorage.setItem(CLIENT_ID_KEY, next.trim());
  toast("🔁 ID actualizado. Recargando…");
  setTimeout(() => location.reload(), 700);
});

$("#importBtn").addEventListener("click", () => $("#importFile").click());
$("#importFile").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    state.done = parsed.done || {};
    state.notes = parsed.notes || {};
    saveState();
    render();
    toast("⬆️ Progreso importado correctamente.");
  } catch {
    toast("⚠️ No se pudo leer el archivo.");
  }
  e.target.value = "";
});

render();
initClientIdUi();
bootstrapSync();

// ---- Sync layer ----------------------------------------------------------

function initClientIdUi() {
  const label = $("#clientIdLabel");
  if (!label) return;
  const short = clientId.slice(0, 8);
  label.textContent = `ID: ${short}…`;
  label.title = `Tu ID de dispositivo:\n${clientId}\n\nClic para copiar.`;
  label.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(clientId);
      toast(`📋 ID copiado: ${clientId}`);
    } catch {
      toast(clientId);
    }
  });
}

function setSyncStatus(stateName, text) {
  const el = $("#syncStatus");
  if (!el) return;
  el.dataset.state = stateName;
  $(".sync-text", el).textContent = text;
}

let syncTimer = null;
let syncing = false;
let pendingSync = false;

function scheduleSync() {
  if (!window.InsForge) return;
  setSyncStatus("idle", "Cambios pendientes…");
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(runSync, 800);
}

async function runSync() {
  if (!window.InsForge) return;
  if (syncing) { pendingSync = true; return; }
  syncing = true;
  setSyncStatus("syncing", "Sincronizando…");
  try {
    await window.InsForge.upsertState(clientId, state);
    setSyncStatus("synced", "Sincronizado");
  } catch (err) {
    console.warn("[sync] upsert failed", err);
    setSyncStatus("error", "Error al sincronizar");
  } finally {
    syncing = false;
    if (pendingSync) {
      pendingSync = false;
      scheduleSync();
    }
  }
}

async function bootstrapSync() {
  if (!window.InsForge) {
    setSyncStatus("offline", "Modo local");
    return;
  }
  setSyncStatus("syncing", "Cargando progreso…");
  try {
    const row = await window.InsForge.fetchState(clientId);
    if (row && row.state && typeof row.state === "object") {
      const localStamp = Date.parse(localStorage.getItem(UPDATED_AT_KEY) || "") || 0;
      const remoteStamp = Date.parse(row.updated_at || "") || 0;
      if (remoteStamp >= localStamp) {
        state.done = row.state.done || {};
        state.notes = row.state.notes || {};
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        localStorage.setItem(UPDATED_AT_KEY, row.updated_at || new Date().toISOString());
        render();
        setSyncStatus("synced", "Sincronizado");
        return;
      }
      await window.InsForge.upsertState(clientId, state);
      setSyncStatus("synced", "Sincronizado");
      return;
    }
    if (Object.keys(state.done).length || Object.keys(state.notes).length) {
      await window.InsForge.upsertState(clientId, state);
    }
    setSyncStatus("synced", "Sincronizado");
  } catch (err) {
    console.warn("[sync] bootstrap failed", err);
    const offline = /Failed to fetch|NetworkError|TypeError/i.test(String(err && err.message));
    setSyncStatus(offline ? "offline" : "error", offline ? "Sin conexión · modo local" : "Error de backend");
  }
}

window.addEventListener("online", () => bootstrapSync());
