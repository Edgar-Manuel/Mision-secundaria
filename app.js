/* ── State keys ── */
const STORAGE_KEY = "side-quests-state-v2";
const STORAGE_KEY_V1 = "side-quests-state-v1";
const CLIENT_ID_KEY = "side-quests-client-id";
const UPDATED_AT_KEY = "side-quests-updated-at";

const clientId = ensureClientId();
const state = loadState();

/* ── Identity ── */
function ensureClientId() {
  let id = localStorage.getItem(CLIENT_ID_KEY);
  if (!id) {
    id = (crypto.randomUUID && crypto.randomUUID()) || fallbackUuid();
    localStorage.setItem(CLIENT_ID_KEY, id);
  }
  return id;
}
function fallbackUuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

/* ── State management ── */
function loadState() {
  try {
    // Try v2 first
    let raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return { progress: p.progress || {}, notes: p.notes || {} };
    }
    // Migrate from v1
    raw = localStorage.getItem(STORAGE_KEY_V1);
    if (raw) {
      const old = JSON.parse(raw);
      const progress = {};
      if (old.done) {
        for (const [id, val] of Object.entries(old.done)) {
          if (val) {
            const q = QUESTS.find(q => q.id == id);
            progress[id] = q ? q.steps.length : 0;
          }
        }
      }
      return { progress, notes: old.notes || {} };
    }
  } catch { /* ignore */ }
  return { progress: {}, notes: {} };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  localStorage.setItem(UPDATED_AT_KEY, new Date().toISOString());
  scheduleSync();
}

/* ── Helpers ── */
function getProgress(id) { return state.progress[id] || 0; }
function getMaxSteps(id) { const q = QUESTS.find(q => q.id === id); return q ? q.steps.length : 0; }
function isDone(id) { return getProgress(id) >= getMaxSteps(id); }
function totalDone() { return QUESTS.filter(q => isDone(q.id)).length; }
function countDoneByCat(cat) { return QUESTS.filter(q => q.cat === cat && isDone(q.id)).length; }

// Cached total steps (invalidated on render)
let _totalStepsCache = null;
function totalStepsAll() {
  if (_totalStepsCache) return _totalStepsCache;
  let done = 0, max = 0;
  for (const q of QUESTS) { done += getProgress(q.id); max += q.steps.length; }
  _totalStepsCache = { done, max };
  return _totalStepsCache;
}
function invalidateStepsCache() { _totalStepsCache = null; }

function rankFor(total) {
  let current = RANKS[0].label;
  for (const r of RANKS) if (total >= r.min) current = r.label;
  return current;
}

// XSS-safe HTML escaping for any user-provided text
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
let activeFilter = "all";

/* ── Render ── */
function render() {
  invalidateStepsCache();
  const main = $("#quests");
  main.innerHTML = "";
  const cats = activeFilter === "all" ? Object.keys(CATEGORIES) : [activeFilter];
  for (const cat of cats) {
    const info = CATEGORIES[cat];
    const section = document.createElement("section");
    section.className = "category-section";
    section.dataset.cat = cat;
    const done = countDoneByCat(cat);
    section.innerHTML = `
      <div class="category-header">
        <h2 class="category-title">
          <span class="dot" style="background:${info.color};color:${info.color};"></span>
          ${info.icon} Misiones ${info.label}
        </h2>
        <span class="category-progress">${done} / 10 completadas</span>
      </div>
      <div class="quest-grid"></div>`;
    const grid = $(".quest-grid", section);
    QUESTS.filter(q => q.cat === cat).forEach(q => grid.appendChild(renderQuest(q)));
    main.appendChild(section);
  }
  updateStats();
}

function renderQuest(q) {
  const info = CATEGORIES[q.cat];
  const prog = getProgress(q.id);
  const max = q.steps.length;
  const done = prog >= max;
  const pct = max > 0 ? (prog / max) * 100 : 0;
  const circumference = 2 * Math.PI * 17;
  const offset = circumference * (1 - pct / 100);

  const el = document.createElement("article");
  el.className = "quest" + (done ? " done" : prog > 0 ? " in-progress" : "");
  el.style.setProperty("--cat-color", info.color);
  el.dataset.id = q.id;

  const hasNote = !!state.notes[q.id];
  const nextStep = !done && q.steps[prog] ? q.steps[prog] : "";

  el.innerHTML = `
    <div class="progress-ring" title="${prog}/${max} pasos">
      <svg viewBox="0 0 40 40">
        <circle class="ring-bg" cx="20" cy="20" r="17" fill="none"
                stroke="rgba(255,255,255,0.08)" stroke-width="3"/>
        <circle class="ring-fill" cx="20" cy="20" r="17" fill="none"
                stroke="${done ? '#06d6a0' : info.color}" stroke-width="3"
                stroke-linecap="round" stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"
                transform="rotate(-90 20 20)"/>
      </svg>
      ${done
        ? `<svg class="ring-check" viewBox="0 0 24 24" fill="none" stroke="#06d6a0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
        : `<span class="ring-label">${prog}/${max}</span>`}
    </div>
    <div class="quest-body">
      <div class="quest-id">Misión #${String(q.id).padStart(2, "0")}</div>
      <p class="quest-text">${q.text}</p>
      ${!done && nextStep ? `<div class="quest-next-step"><span class="next-arrow">→</span> ${nextStep}</div>` : ""}
      <div class="step-bar-mini"><div class="step-bar-mini-fill" style="width:${pct}%"></div></div>
      <div class="quest-actions">
        <span class="tag">${info.icon} ${info.label}</span>
        ${hasNote ? `<span class="icon-btn has-note">📝 Nota</span>` : ""}
      </div>
    </div>`;

  el.addEventListener("click", () => openQuestDialog(q));
  return el;
}

/* ── Stats ── */
function updateStats() {
  const done = totalDone();
  const { done: sDone, max: sMax } = totalStepsAll();
  const pct = sMax > 0 ? (sDone / sMax) * 100 : 0;
  $("#xpFill").style.width = pct + "%";
  $("#xpText").textContent = `${done}/50 misiones · ${sDone}/${sMax} pasos`;
  $("#level").textContent = String(Math.max(1, Math.floor(done / 5) + 1));
  $("#rankText").textContent = `Rango: ${rankFor(done)}`;
  $("#count-all").textContent = `${done}/50`;
  for (const cat of Object.keys(CATEGORIES)) {
    $(`#count-${cat}`).textContent = `${countDoneByCat(cat)}/10`;
  }
}

function updateCategoryHeader(cat) {
  const section = document.querySelector(`.category-section[data-cat="${cat}"]`);
  if (!section) return;
  $(".category-progress", section).textContent = `${countDoneByCat(cat)} / 10 completadas`;
}

/* ── Filters ── */
function setFilter(cat) {
  activeFilter = cat;
  $$(".chip").forEach(c => c.classList.toggle("active", c.dataset.cat === cat));
  render();
}
$("#filters").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (btn) setFilter(btn.dataset.cat);
});

/* ── Quest detail dialog ── */
let activeQuestId = null;

function openQuestDialog(q) {
  activeQuestId = q.id;
  const info = CATEGORIES[q.cat];
  const prog = getProgress(q.id);
  const max = q.steps.length;
  const done = prog >= max;

  $("#qdCat").innerHTML = `${info.icon} ${info.label}`;
  $("#qdCat").style.setProperty("--qd-color", info.color);
  $("#qdTitle").textContent = `Misión #${String(q.id).padStart(2, "0")}`;
  $("#qdText").textContent = q.text;
  $("#qdProgressLabel").textContent = done ? "¡Misión completada!" : `Paso ${prog} de ${max}`;
  $("#qdProgressFill").style.width = (max > 0 ? (prog / max) * 100 : 0) + "%";

  const stepsEl = $("#qdSteps");
  stepsEl.innerHTML = "";
  q.steps.forEach((s, i) => {
    const li = document.createElement("li");
    li.className = "qd-step" + (i < prog ? " completed" : i === prog ? " current" : "");
    li.innerHTML = `
      <span class="qd-step-marker">${i < prog ? "✓" : i + 1}</span>
      <span class="qd-step-text">${s}</span>`;
    stepsEl.appendChild(li);
  });

  $("#qdNote").value = state.notes[q.id] || "";

  const advBtn = $("#qdAdvance");
  const regBtn = $("#qdRegress");
  advBtn.style.display = done ? "none" : "";
  advBtn.textContent = `✓ Completar paso ${prog + 1}`;
  regBtn.style.display = prog > 0 ? "" : "none";

  $("#questDialog").showModal();
}

function advanceStep() {
  if (activeQuestId == null) return;
  const q = QUESTS.find(q => q.id === activeQuestId);
  if (!q) return;
  const prog = getProgress(q.id);
  if (prog >= q.steps.length) return;

  state.progress[q.id] = prog + 1;
  saveNote();
  saveState();

  const newProg = getProgress(q.id);
  const justDone = newProg >= q.steps.length;

  if (justDone) {
    toast(`🏆 ¡Misión #${String(q.id).padStart(2,"0")} completada!`);
    if (totalDone() === 50) {
      setTimeout(() => toast("👑 ¡Has completado las 50 misiones! Eres una LEYENDA VIVA."), 800);
    }
  } else {
    toast(`✅ Paso ${newProg}/${q.steps.length} completado`);
  }

  render();
  openQuestDialog(q);
}

function regressStep() {
  if (activeQuestId == null) return;
  const q = QUESTS.find(q => q.id === activeQuestId);
  if (!q) return;
  const prog = getProgress(q.id);
  if (prog <= 0) return;
  state.progress[q.id] = prog - 1;
  saveNote();
  saveState();
  render();
  openQuestDialog(q);
  toast(`↩ Paso deshecho`);
}

function saveNote() {
  if (activeQuestId == null) return;
  const val = $("#qdNote").value.trim();
  if (val) state.notes[activeQuestId] = val;
  else delete state.notes[activeQuestId];
}

$("#qdAdvance").addEventListener("click", advanceStep);
$("#qdRegress").addEventListener("click", regressStep);
$("#qdClose").addEventListener("click", () => { saveNote(); saveState(); render(); $("#questDialog").close(); });
$("#qdCloseX").addEventListener("click", () => { saveNote(); saveState(); render(); $("#questDialog").close(); });

/* ── Toast ── */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ── Toolbar ── */
$("#resetBtn").addEventListener("click", () => {
  if (confirm("¿Reiniciar todo el progreso? Esta acción no se puede deshacer.")) {
    state.progress = {};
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

$("#changeIdBtn").addEventListener("click", () => {
  const current = localStorage.getItem(CLIENT_ID_KEY) || "";
  const next = prompt("Pega aquí el ID (UUID) del dispositivo que quieres usar.\nDeja vacío para conservar el actual.", current);
  if (!next || next === current) return;
  if (!/^[0-9a-fA-F-]{36}$/.test(next.trim())) { toast("⚠️ El ID debe ser un UUID válido."); return; }
  localStorage.setItem(CLIENT_ID_KEY, next.trim());
  toast("🔁 ID actualizado. Recargando…");
  setTimeout(() => location.reload(), 700);
});

$("#importBtn").addEventListener("click", () => $("#importFile").click());
$("#importFile").addEventListener("change", async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    // Support both v1 and v2 imports
    if (parsed.progress) {
      // Validate: clamp progress values to actual step counts
      const cleanProgress = {};
      for (const [id, val] of Object.entries(parsed.progress)) {
        const numId = Number(id);
        const q = QUESTS.find(q => q.id === numId || q.id == id);
        if (q) cleanProgress[id] = Math.min(Math.max(0, Number(val) || 0), q.steps.length);
      }
      state.progress = cleanProgress;
    } else if (parsed.done) {
      state.progress = {};
      for (const [id, val] of Object.entries(parsed.done)) {
        if (val) {
          const q = QUESTS.find(q => q.id == id);
          state.progress[id] = q ? q.steps.length : 0;
        }
      }
    }
    // Sanitize notes: only keep strings
    const cleanNotes = {};
    if (parsed.notes && typeof parsed.notes === "object") {
      for (const [id, val] of Object.entries(parsed.notes)) {
        if (typeof val === "string" && val.trim()) cleanNotes[id] = val.trim();
      }
    }
    state.notes = cleanNotes;
    saveState();
    render();
    // Force immediate sync so the imported data reaches the backend
    runSync();
    toast("⬆️ Progreso importado correctamente.");
  } catch { toast("⚠️ No se pudo leer el archivo."); }
  e.target.value = "";
});

/* ── Init ── */
render();
initClientIdUi();
initAuth();

/* ── Auth layer ── */
async function initAuth() {
  if (!window.InsForge) { setSyncStatus("offline", "Modo local"); updateAuthUi(); return; }

  // Check for existing session
  try {
    const user = await window.InsForge.checkSession();
    if (user) {
      // Migrate anon data to user account
      await window.InsForge.migrateAnonToUser(clientId);
    }
    updateAuthUi();
    await bootstrapSync();
  } catch (err) {
    console.warn("[auth] init failed", err);
    updateAuthUi();
    await bootstrapSync();
  }

  // Google sign-in button
  const googleBtn = $("#googleSignIn");
  if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
      try {
        googleBtn.disabled = true;
        googleBtn.textContent = "Redirigiendo…";
        await window.InsForge.signInWithGoogle();
      } catch (err) {
        console.error("[auth] google sign-in failed", err);
        toast("⚠️ Error al iniciar sesión con Google");
        googleBtn.disabled = false;
        googleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg> Entrar con Google`;
      }
    });
  }

  // Sign out button
  const signOutBtn = $("#signOutBtn");
  if (signOutBtn) {
    signOutBtn.addEventListener("click", async () => {
      try {
        await window.InsForge.signOut();
        updateAuthUi();
        toast("👋 Sesión cerrada");
        await bootstrapSync();
      } catch (err) {
        console.error("[auth] sign out failed", err);
        toast("⚠️ Error al cerrar sesión");
      }
    });
  }
}

function updateAuthUi() {
  const user = window.InsForge?.getUser?.();
  const anonEl = $("#authAnon");
  const userEl = $("#authUser");

  if (user) {
    if (anonEl) anonEl.style.display = "none";
    if (userEl) {
      userEl.style.display = "flex";
      const avatar = $("#authAvatar");
      const name = $("#authName");
      if (avatar) {
        avatar.src = user.profile?.avatar_url || "";
        avatar.style.display = user.profile?.avatar_url ? "" : "none";
      }
      if (name) name.textContent = user.profile?.name || user.email || "Usuario";
    }
    // Update client ID label to show user info
    const label = $("#clientIdLabel");
    if (label) {
      label.textContent = `🔒 ${user.email}`;
      label.title = `Sesión activa: ${user.email}\nID: ${user.id}`;
    }
  } else {
    if (anonEl) anonEl.style.display = "flex";
    if (userEl) userEl.style.display = "none";
  }
}

/* ── Sync layer ── */
function initClientIdUi() {
  const label = $("#clientIdLabel");
  if (!label) return;
  label.textContent = `ID: ${clientId.slice(0, 8)}…`;
  label.title = `Tu ID de dispositivo:\n${clientId}\n\nClic para copiar.`;
  label.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(clientId); toast(`📋 ID copiado: ${clientId}`); }
    catch { toast(clientId); }
  });
}

function setSyncStatus(stateName, text) {
  const el = $("#syncStatus");
  if (!el) return;
  el.dataset.state = stateName;
  $(".sync-text", el).textContent = text;
}

let syncTimer = null, syncing = false, pendingSync = false;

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
    if (pendingSync) { pendingSync = false; scheduleSync(); }
  }
}

async function bootstrapSync() {
  if (!window.InsForge) { setSyncStatus("offline", "Modo local"); return; }
  setSyncStatus("syncing", "Cargando progreso…");
  try {
    const row = await window.InsForge.fetchState(clientId);
    if (row && row.state && typeof row.state === "object") {
      const localStamp = Date.parse(localStorage.getItem(UPDATED_AT_KEY) || "") || 0;
      const remoteStamp = Date.parse(row.updated_at || "") || 0;
      if (remoteStamp >= localStamp) {
        state.progress = row.state.progress || {};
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
    if (Object.keys(state.progress).length || Object.keys(state.notes).length) {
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

