/**
 * auth.js — Handles Login & Register on index.html
 * Data is stored in localStorage (swap for Firebase later)
 */

let activeTab = 'login';

/* ── Switch between Sign In / Register tabs ── */
function switchTab(tab) {
  activeTab = tab;

  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-reg').classList.toggle('active', tab === 'reg');

  document.getElementById('name-group').style.display = tab === 'reg' ? 'block' : 'none';
  document.getElementById('auth-heading').textContent  = tab === 'login' ? 'Welcome back' : 'Create account';
  document.getElementById('auth-sub').textContent       = tab === 'login' ? 'Sign in to your workspace' : 'Start organising your life';
  document.getElementById('auth-btn').textContent       = tab === 'login' ? 'Sign In' : 'Create Account';

  hideError();
}

/* ── Show / hide error banner ── */
function showError(msg) {
  const el = document.getElementById('auth-error');
  el.textContent = msg;
  el.style.display = 'block';
}

function hideError() {
  document.getElementById('auth-error').style.display = 'none';
}

/* ── Load / save user accounts ── */
function loadUsers() {
  try { return JSON.parse(localStorage.getItem('tf_users') || '{}'); } catch { return {}; }
}

function saveUsers(users) {
  localStorage.setItem('tf_users', JSON.stringify(users));
}

/* ── Save session so app.html knows who's logged in ── */
function saveSession(user) {
  localStorage.setItem('tf_session', JSON.stringify(user));
}

/* ── Handle auth button click ── */
function handleAuth() {
  const email    = document.getElementById('inp-email').value.trim();
  const password = document.getElementById('inp-pass').value;
  const name     = document.getElementById('inp-name').value.trim();

  // Basic validation
  if (!email || !password) { showError('Please fill in all fields.'); return; }
  if (!email.includes('@')) { showError('Enter a valid email address.'); return; }
  if (password.length < 4)  { showError('Password must be at least 4 characters.'); return; }

  const users = loadUsers();

  if (activeTab === 'reg') {
    if (!name)       { showError('Please enter your name.'); return; }
    if (users[email]) { showError('An account with this email already exists.'); return; }

    users[email] = { email, name, password, createdAt: Date.now() };
    saveUsers(users);
    saveSession({ email, name });

  } else {
    const u = users[email];
    if (!u || u.password !== password) { showError('Incorrect email or password.'); return; }
    saveSession({ email, name: u.name });
  }

  // Redirect to the main app
  window.location.href = 'app.html';
}

/* ── If already logged in, skip straight to app ── */
(function checkSession() {
  try {
    const sess = JSON.parse(localStorage.getItem('tf_session') || 'null');
    if (sess && sess.email) window.location.href = 'app.html';
  } catch { /* ignore */ }
})();
