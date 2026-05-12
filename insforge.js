// InsForge REST client — solo lo que necesita esta app.
//
// La clave anon y la URL son credenciales públicas (publishable):
// están diseñadas para usarse desde el navegador, protegidas por las
// políticas RLS de la tabla quest_state.

const INSFORGE_CONFIG = {
  url: "https://k52z9met.eu-central.insforge.app",
  anonKey: "ik_38cd5ffea57f1b0103099239192d57b2",
  anonJwt: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1OTE5ODd9.xuOD1HtveocLwL45ht4JEXCzXJXJgwHRSRwAD2AAQIU",
  table: "quest_state",
};

function ifHeaders(extra = {}) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${INSFORGE_CONFIG.anonJwt}`,
    apikey: INSFORGE_CONFIG.anonKey,
    Accept: "application/json",
    ...extra,
  };
}

function recordsUrl(query = "") {
  const base = `${INSFORGE_CONFIG.url}/api/database/records/${INSFORGE_CONFIG.table}`;
  return query ? `${base}?${query}` : base;
}

async function ifFetch(url, init = {}) {
  const res = await fetch(url, { ...init, headers: ifHeaders(init.headers || {}) });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    const err = new Error(`InsForge ${res.status}: ${body || res.statusText}`);
    err.status = res.status;
    throw err;
  }
  if (res.status === 204) return null;
  return res.json();
}

window.InsForge = {
  config: INSFORGE_CONFIG,

  async fetchState(clientId) {
    const q = new URLSearchParams({
      client_id: `eq.${clientId}`,
      select: "state,updated_at",
      limit: "1",
    });
    const data = await ifFetch(recordsUrl(q.toString()));
    const rows = data?.data ?? data ?? [];
    return rows[0] || null;
  },

  async upsertState(clientId, state) {
    // PATCH primero; si no actualizó nada, INSERT.
    const patchQuery = new URLSearchParams({
      client_id: `eq.${clientId}`,
      return: "representation",
    });
    const patched = await ifFetch(recordsUrl(patchQuery.toString()), {
      method: "PATCH",
      body: JSON.stringify({ state, updated_at: new Date().toISOString() }),
    });
    const updatedRows = patched?.data ?? patched ?? [];
    if (Array.isArray(updatedRows) && updatedRows.length > 0) return updatedRows[0];

    const inserted = await ifFetch(recordsUrl("return=representation"), {
      method: "POST",
      body: JSON.stringify([{ client_id: clientId, state }]),
    });
    const insertedRows = inserted?.data ?? inserted ?? [];
    return insertedRows[0] || null;
  },
};
