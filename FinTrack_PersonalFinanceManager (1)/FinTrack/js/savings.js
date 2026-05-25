/* ==========================================
   FinTrack - Savings Module
   js/savings.js
   ========================================== */

function saveGoal() {
  const name   = document.getElementById('g-name').value.trim();
  const target = parseFloat(document.getElementById('g-target').value);
  const date   = document.getElementById('g-date').value;
  if (!name || !target) return;
  const s = getStats('2026-03');
  goal = { name, target, date, saved: Math.max(0, s.bal) };
  saveGoalData();
  renderSavings();
  document.getElementById('g-name').value   = '';
  document.getElementById('g-target').value = '';
}

function renderSavings() {
  const el = document.getElementById('goal-display');
  if (goal) {
    const pct = Math.min(Math.round(goal.saved / goal.target * 100), 100);
    el.innerHTML = `<div class="goal-card">
      <div class="goal-name">🎯 ${goal.name}</div>
      <div class="goal-sub">${goal.date ? 'Target date: ' + goal.date : 'No deadline set'}</div>
      <div class="goal-bar-bg"><div class="goal-bar" style="width:${pct}%"></div></div>
      <div class="goal-row">
        <span class="goal-label">Saved so far</span>
        <span class="goal-val">${fmt(goal.saved)} / ${fmt(goal.target)}</span>
      </div>
      <div style="margin-top:6px;font-size:13px;opacity:.8">${pct}% complete ${pct>=100?'— 🎉 Goal achieved!':''}</div>
      <button class="edit-goal-btn" onclick="resetGoal()">Reset Goal</button>
    </div>`;
    document.getElementById('goal-form-card').style.display = 'none';
  } else {
    el.innerHTML = '';
    document.getElementById('goal-form-card').style.display = 'block';
  }
  renderSavLineChart();
}

function resetGoal() {
  goal = null;
  localStorage.removeItem('mm_goal');
  renderSavings();
}
