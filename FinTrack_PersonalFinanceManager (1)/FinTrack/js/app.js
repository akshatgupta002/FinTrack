/* ==========================================
   FinTrack - Main App Controller
   js/app.js
   ========================================== */

// ── NAVIGATION ──
function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('sec-' + id).classList.add('active');
  btn.classList.add('active');
  if (id === 'dashboard')    renderDashboard();
  if (id === 'transactions') renderTxList();
  if (id === 'analytics')    renderAnalytics();
  if (id === 'budget')       renderBudget();
  if (id === 'savings')      renderSavings();
  if (id === 'profile')      renderProfile();
}

// ── DASHBOARD ──
function renderDashboard() {
  const m = document.getElementById('dash-month').value;
  const s = getStats(m);
  document.getElementById('d-inc').textContent  = fmt(s.inc);
  document.getElementById('d-exp').textContent  = fmt(s.exp);
  document.getElementById('d-bal').textContent  = fmt(s.bal);
  document.getElementById('d-sav').textContent  = s.sav + '%';
  document.getElementById('d-inc-ch').textContent  = s.inc > 0 ? '↑ Income recorded this month' : 'No income recorded';
  document.getElementById('d-exp-ch').textContent  = s.exp > 0 ? '↑ Expenses tracked' : 'No expenses yet';
  document.getElementById('d-bal-ch').textContent  = s.bal >= 0 ? '✓ Positive balance' : '⚠ Deficit this month';
  document.getElementById('d-bal-ch').className    = 'stat-change ' + (s.bal >= 0 ? 'up' : 'dn');
  document.getElementById('d-sav-ch').textContent  = s.sav >= 20 ? '🌟 Great savings rate!' : s.sav >= 10 ? 'Average rate' : '⚠ Low savings rate';
  renderBarChart(m);
  renderDonutChart(m);
  const recent = getMonthTx(m).slice(0, 5);
  document.getElementById('recent-list').innerHTML = recent.length
    ? recent.map(txHTML).join('')
    : '<div class="empty">No transactions this month. Add one above!</div>';
}

// ── INIT APP ──
function initApp() {
  if (!currentUser) return;
  document.getElementById('top-name').textContent    = currentUser.name;
  document.getElementById('top-avatar').textContent  = currentUser.name[0].toUpperCase();
  document.getElementById('p-avatar').textContent    = currentUser.name[0].toUpperCase();
  document.getElementById('p-name').textContent      = currentUser.name;
  document.getElementById('p-email').textContent     = currentUser.email;
  document.getElementById('pp-name').value           = currentUser.name;
  document.getElementById('pp-email').value          = currentUser.email;
  document.getElementById('pp-income').value         = currentUser.income || '';
  document.getElementById('f-date').value            = new Date().toISOString().split('T')[0];
  checkAlerts();
  renderDashboard();
}

// ── AUTO-LOGIN IF SESSION EXISTS ──
window.addEventListener('DOMContentLoaded', () => {
  if (currentUser) {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('app').style.display         = 'block';
    initApp();
  }
});
