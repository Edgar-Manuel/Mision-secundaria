// InsForge client — Auth + DB via @insforge/sdk
//
// Public credentials (publishable), protected by RLS policies.
// The SDK handles auth tokens automatically for all DB operations.

const INSFORGE_CONFIG = {
  url: "https://k52z9met.eu-central.insforge.app",
  anonKey: "ik_38cd5ffea57f1b0103099239192d57b2",
  table: "quest_state",
};

// ── SDK singleton ──
let _insforgeSDK = null;
let _currentUser = null;
let _sdkReady = false;

async function getSDK() {
  if (_insforgeSDK) return _insforgeSDK;

  // Wait for SDK to be loaded by the module script in index.html
  if (!window.__insforgeCreateClient) {
    await new Promise(resolve => {
      if (window.__insforgeCreateClient) return resolve();
      window.addEventListener("insforge-sdk-ready", resolve, { once: true });
      setTimeout(resolve, 5000); // Timeout fallback
    });
  }

  if (!window.__insforgeCreateClient) {
    throw new Error("InsForge SDK failed to load");
  }

  _insforgeSDK = window.__insforgeCreateClient({
    baseUrl: INSFORGE_CONFIG.url,
    anonKey: INSFORGE_CONFIG.anonKey,
  });
  _sdkReady = true;
  return _insforgeSDK;
}

// ── Public API ──
window.InsForge = {
  config: INSFORGE_CONFIG,

  // ── Auth ──
  async signInWithGoogle() {
    const sdk = await getSDK();
    const { data, error } = await sdk.auth.signInWithOAuth({
      provider: "google",
      redirectTo: window.location.origin + window.location.pathname,
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const sdk = await getSDK();
    const { error } = await sdk.auth.signOut();
    if (error) console.warn("[auth] signOut error", error);
    _currentUser = null;
  },

  async checkSession() {
    const sdk = await getSDK();
    const { data, error } = await sdk.auth.getCurrentUser();
    if (error || !data?.user) {
      _currentUser = null;
      return null;
    }
    _currentUser = data.user;
    return _currentUser;
  },

  getUser() {
    return _currentUser;
  },

  // ── Database (via SDK — auto-attaches auth headers) ──
  async fetchState(clientId) {
    const sdk = await getSDK();
    const userId = _currentUser?.id;

    let query = sdk.database
      .from(INSFORGE_CONFIG.table)
      .select("state,updated_at,client_id,user_id")
      .limit(1);

    if (userId) {
      query = query.eq("user_id", userId);
    } else {
      query = query.eq("client_id", clientId);
    }

    const { data, error } = await query;
    if (error) throw new Error(`InsForge fetchState: ${error.message || JSON.stringify(error)}`);
    const rows = Array.isArray(data) ? data : [];
    return rows[0] || null;
  },

  async upsertState(clientId, state) {
    const sdk = await getSDK();
    const userId = _currentUser?.id;
    const payload = { state, updated_at: new Date().toISOString() };
    if (userId) payload.user_id = userId;

    // Try PATCH (update) first
    let updateQuery = sdk.database
      .from(INSFORGE_CONFIG.table)
      .update(payload);

    if (userId) {
      updateQuery = updateQuery.eq("user_id", userId);
    } else {
      updateQuery = updateQuery.eq("client_id", clientId);
    }

    const { data: updated, error: updateError } = await updateQuery.select();

    if (updateError) {
      console.warn("[sync] update failed, trying insert", updateError);
    }

    const updatedRows = Array.isArray(updated) ? updated : [];
    if (updatedRows.length > 0) return updatedRows[0];

    // INSERT if no row was updated
    const insertPayload = { client_id: clientId, ...payload };
    const { data: inserted, error: insertError } = await sdk.database
      .from(INSFORGE_CONFIG.table)
      .insert([insertPayload])
      .select();

    if (insertError) throw new Error(`InsForge insert: ${insertError.message || JSON.stringify(insertError)}`);
    const insertedRows = Array.isArray(inserted) ? inserted : [];
    return insertedRows[0] || null;
  },

  // Migrate anon data to user account (with lock to prevent race condition)
  async migrateAnonToUser(clientId) {
    if (!_currentUser) return;

    // Prevent concurrent migrations (multi-tab race condition)
    const lockKey = "side-quests-migration-lock";
    const lockVal = localStorage.getItem(lockKey);
    if (lockVal) {
      const lockAge = Date.now() - parseInt(lockVal, 10);
      if (lockAge < 10000) return; // Another tab is migrating (lock < 10s old)
    }
    localStorage.setItem(lockKey, String(Date.now()));

    try {
      const sdk = await getSDK();
      const userId = _currentUser.id;

      // Check if user already has a row
      const { data: userRows } = await sdk.database
        .from(INSFORGE_CONFIG.table)
        .select("client_id")
        .eq("user_id", userId)
        .limit(1);

      if (userRows && userRows.length > 0) return; // user already has data

      // Claim the anon row by setting user_id
      await sdk.database
        .from(INSFORGE_CONFIG.table)
        .update({ user_id: userId })
        .eq("client_id", clientId)
        .select();
    } catch (err) {
      console.warn("[auth] migration failed", err);
    } finally {
      localStorage.removeItem(lockKey);
    }
  },
};
