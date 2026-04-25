/**
 * storage.js — localStorage helpers
 * Swap these functions for Firebase / Supabase calls to get a real backend.
 */

/* ── Current user (set by app.js on load) ── */
let CURRENT_USER = null;

/* ── Key namespaced per user ── */
function userKey(suffix) {
  const safe = (CURRENT_USER?.email || 'anon').replace(/[^a-z0-9]/gi, '_');
  return `tf_${safe}_${suffix}`;
}

/* ── Generic get / set ── */
function storageGet(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : defaultValue;
  } catch { return defaultValue; }
}

function storageSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota */ }
}

/* ── Session ── */
function getSession() {
  return storageGet('tf_session', null);
}

function clearSession() {
  localStorage.removeItem('tf_session');
}

/* ── Tasks ── */
function getTasks() {
  return storageGet(userKey('tasks'), []);
}

function saveTasks(tasks) {
  storageSet(userKey('tasks'), tasks);
}

/* ── Habit check-marks: { "taskId_YYYY-M-D": true } ── */
function getChecks() {
  return storageGet(userKey('checks'), {});
}

function saveChecks(checks) {
  storageSet(userKey('checks'), checks);
}
