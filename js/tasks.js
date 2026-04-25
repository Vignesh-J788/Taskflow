/**
 * tasks.js — Task list CRUD, rendering, filtering
 */

let tasks        = [];
let activeCat    = 'all';
let activeStatus = 'all';
let searchQuery  = '';

/* ── Helpers ── */
function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt12(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12  = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

/* ── Add task ── */
function addTask() {
  const inp   = document.getElementById('task-input');
  const title = inp.value.trim();
  if (!title) { inp.focus(); return; }

  const task = {
    id:    Date.now(),
    title,
    cat:   document.getElementById('task-cat').value,
    prio:  document.getElementById('task-prio').value,
    start: document.getElementById('task-start').value,
    end:   document.getElementById('task-end').value,
    done:  false,
    createdAt: Date.now(),
  };

  tasks.unshift(task);
  saveTasks(tasks);
  inp.value = '';
  renderAll();
  if (typeof renderTracker === 'function') renderTracker();
}

/* ── Toggle done ── */
function toggleTask(id) {
  const t = tasks.find(x => x.id === id);
  if (t) { t.done = !t.done; saveTasks(tasks); renderAll(); }
}

/* ── Delete task ── */
function deleteTask(id) {
  tasks = tasks.filter(x => x.id !== id);
  saveTasks(tasks);
  renderAll();
  if (typeof renderTracker === 'function') renderTracker();
}

/* ── Category filter (sidebar) ── */
function filterCat(cat, el) {
  activeCat = cat;
  document.querySelectorAll('#cat-nav .s-item').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  renderTaskList();
}

/* ── Status filter chips ── */
function filterStatus(status, el) {
  activeStatus = status;
  document.querySelectorAll('.filter-chip').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  renderTaskList();
}

/* ── Search ── */
function searchTasks(q) {
  searchQuery = q.toLowerCase();
  renderTaskList();
}

/* ── Get filtered subset ── */
function getFiltered() {
  return tasks.filter(t => {
    const catOk    = activeCat === 'all' || t.cat === activeCat;
    const statusOk =
      activeStatus === 'all'    ? true :
      activeStatus === 'active' ? !t.done :
      activeStatus === 'done'   ? t.done :
      activeStatus === 'high'   ? t.prio === 'high' : true;
    const searchOk = !searchQuery || t.title.toLowerCase().includes(searchQuery);
    return catOk && statusOk && searchOk;
  });
}

/* ── Render everything ── */
function renderAll() {
  tasks = getTasks();
  renderStats();
  renderCounts();
  renderTaskList();
}

/* ── Stats cards & progress bar ── */
function renderStats() {
  const total = tasks.length;
  const done  = tasks.filter(t => t.done).length;
  const left  = total - done;
  const pct   = total ? Math.round(done / total * 100) : 0;

  document.getElementById('st-total').textContent = total;
  document.getElementById('st-done').textContent  = done;
  document.getElementById('st-left').textContent  = left;
  document.getElementById('st-rate').textContent  = pct + '%';
  document.getElementById('prog-fill').style.width = pct + '%';
}

/* ── Sidebar category counts ── */
function renderCounts() {
  ['all', 'work', 'personal', 'health', 'other'].forEach(cat => {
    const count = cat === 'all' ? tasks.length : tasks.filter(t => t.cat === cat).length;
    const el = document.getElementById('cnt-' + cat);
    if (el) el.textContent = count;
  });
}

/* ── Task list HTML ── */
function renderTaskList() {
  const list     = document.getElementById('task-list');
  const filtered = getFiltered();

  if (!filtered.length) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">◈</div>
        <div class="empty-title">${searchQuery ? 'No tasks match your search' : 'No tasks here yet'}</div>
        <p>${searchQuery ? 'Try a different keyword' : 'Add a task above to get started'}</p>
      </div>`;
    return;
  }

  list.innerHTML = filtered.map(t => {
    const timeStr = (t.start && t.end) ? `${fmt12(t.start)} – ${fmt12(t.end)}` : '';
    return `
      <div class="task-card ${t.done ? 'done' : ''}" id="tc-${t.id}">
        <div class="tc-pbar pbar-${t.prio}"></div>
        <div class="tc-check ${t.done ? 'checked' : ''}" onclick="toggleTask(${t.id})"></div>
        <div class="tc-body">
          <div class="tc-title">${escHtml(t.title)}</div>
          <div class="tc-meta">
            <span class="tag cat-${t.cat}">${t.cat}</span>
            <span class="tag p-${t.prio}">${t.prio}</span>
            ${timeStr ? `<span class="tc-time">${timeStr}</span>` : ''}
          </div>
        </div>
        <button class="tc-del" onclick="deleteTask(${t.id})" title="Delete">✕</button>
      </div>`;
  }).join('');
}
