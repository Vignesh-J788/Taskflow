/**
 * tracker.js — 31-Day habit tracker grid
 */

let viewMonth = new Date();

/* ── Navigate months ── */
function changeMonth(dir) {
  viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + dir, 1);
  renderTracker();
}

/* ── Add habit directly from tracker page ── */
function addHabit() {
  const inp   = document.getElementById('habit-input');
  const title = inp.value.trim();
  if (!title) { inp.focus(); return; }

  const task = {
    id:    Date.now(),
    title,
    cat:   document.getElementById('habit-cat').value,
    prio:  'medium',
    start: document.getElementById('habit-start').value,
    end:   document.getElementById('habit-end').value,
    done:  false,
    createdAt: Date.now(),
  };

  tasks.unshift(task);
  saveTasks(tasks);
  inp.value = '';
  renderAll();
  renderTracker();
}

/* ── Toggle a day's check box ── */
function toggleCheck(key) {
  const checks = getChecks();
  if (checks[key]) { delete checks[key]; } else { checks[key] = true; }
  saveChecks(checks);
  renderTracker();
}

/* ── Helper: days in a given month ── */
function daysInMonth(y, m) {
  return new Date(y, m + 1, 0).getDate();
}

/* ── Helper: check key format ── */
function checkKey(taskId, y, m, d) {
  return `${taskId}_${y}-${m + 1}-${d}`;
}

/* ── Render the full tracker table ── */
function renderTracker() {
  const checks = getChecks();
  const y      = viewMonth.getFullYear();
  const m      = viewMonth.getMonth();
  const days   = daysInMonth(y, m);

  const today  = new Date();
  const todayY = today.getFullYear();
  const todayM = today.getMonth();
  const todayD = today.getDate();

  // Update month label
  document.getElementById('month-label').textContent =
    viewMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const allTasks = getTasks();

  // ── Build header row ──
  let head = '<tr><th class="task-col-head">Task / Time</th>';
  for (let d = 1; d <= days; d++) {
    const isToday = (y === todayY && m === todayM && d === todayD);
    head += `<th><span class="day-num${isToday ? ' is-today' : ''}">${d}</span></th>`;
  }
  head += '<th style="min-width:54px">Done</th></tr>';
  document.getElementById('tracker-head').innerHTML = head;

  // ── Build body rows ──
  if (!allTasks.length) {
    document.getElementById('tracker-body').innerHTML = `
      <tr>
        <td colspan="${days + 2}" style="padding:48px 20px;text-align:center;color:var(--muted)">
          No tasks yet — add one above or in the Task List view.
        </td>
      </tr>`;
    return;
  }

  let body = '';

  allTasks.forEach(task => {
    const timeStr = (task.start && task.end)
      ? `${fmt12(task.start)} – ${fmt12(task.end)}`
      : '';

    // Count ticked days this month
    let totalTicked = 0;
    // Current streak from today backwards
    let streak = 0;
    let streakBroken = false;

    for (let d = 1; d <= days; d++) {
      if (checks[checkKey(task.id, y, m, d)]) totalTicked++;
    }

    // Streak: consecutive days from most recent day backwards
    const refDay = (y === todayY && m === todayM) ? todayD : days;
    for (let d = refDay; d >= 1; d--) {
      if (!streakBroken && checks[checkKey(task.id, y, m, d)]) { streak++; }
      else { streakBroken = true; }
    }

    body += `<tr>
      <td class="task-name-cell">
        <div class="task-name-text" title="${escHtml(task.title)}">${escHtml(task.title)}</div>
        <div class="task-name-meta">
          <span class="tag cat-${task.cat}" style="font-size:9px;padding:2px 7px">${task.cat}</span>
          ${timeStr ? `<span style="font-size:9px;color:var(--muted)">${timeStr}</span>` : ''}
        </div>
      </td>`;

    for (let d = 1; d <= days; d++) {
      const key     = checkKey(task.id, y, m, d);
      const ticked  = !!checks[key];
      const isToday = (y === todayY && m === todayM && d === todayD);

      body += `<td class="day-cell">
        <div class="day-box${ticked ? ' ticked' : ''}${isToday ? ' is-today-col' : ''}"
             onclick="toggleCheck('${key}')" title="Day ${d}"></div>
      </td>`;
    }

    body += `<td class="streak-cell">
      <div class="streak-total">${totalTicked}</div>
      <div class="streak-label">${streak > 1 ? streak + 'd streak' : streak === 1 ? '1d' : ''}</div>
    </td>`;

    body += '</tr>';
  });

  document.getElementById('tracker-body').innerHTML = body;
}
