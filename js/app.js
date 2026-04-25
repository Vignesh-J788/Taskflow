/**
 * app.js — App initialisation, page routing, session guard
 * Runs on app.html after storage.js, tasks.js, tracker.js are loaded.
 */

/* ── Guard: redirect to login if no session ── */
(function sessionGuard() {
  const sess = getSession();
  if (!sess || !sess.email) {
    window.location.href = 'index.html';
    return;
  }
  CURRENT_USER = sess;
  initApp();
})();

/* ── Boot the app ── */
function initApp() {
  setUserUI();
  setGreeting();
  renderAll();
  renderTracker();
}

/* ── Populate sidebar user info ── */
function setUserUI() {
  const initials = CURRENT_USER.name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  document.getElementById('s-avatar').textContent = initials;
  document.getElementById('s-uname').textContent  = CURRENT_USER.name;
  document.getElementById('s-uemail').textContent = CURRENT_USER.email;
}

/* ── Time-aware greeting & date ── */
function setGreeting() {
  const hour   = new Date().getHours();
  const greet  = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const first  = CURRENT_USER.name.split(' ')[0];

  document.getElementById('greeting').textContent = `${greet}, ${first} ✦`;
  document.getElementById('date-str').textContent =
    new Date().toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
    });
}

/* ── Page switching (sidebar nav) ── */
function showPage(pageId, el) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show requested page
  document.getElementById('page-' + pageId).classList.add('active');

  // Update sidebar active state (Views section only)
  const viewItems = document.querySelectorAll('.s-nav:first-of-type .s-item');
  document.querySelectorAll('.s-item').forEach(i => {
    if (i === el) i.classList.add('active');
    else if ([...viewItems].includes(i)) i.classList.remove('active');
  });

  if (pageId === 'tracker') renderTracker();
}

/* ── Log out ── */
function logout() {
  clearSession();
  window.location.href = 'index.html';
}
