/* ==========================================
   FinTrack - Budget Module
   js/budget.js
   ========================================== */

function toggleBudForm() {
  const f = document.getElementById('bud-form-card');
  f.style.display = f.style.display === 'none' ? 'block' : 'none';
}

function saveBudget() {
  const cat = document.getElementById('b-cat').value;
  const amt = parseFloat(document.getElementById('b-amt').value);
  if (!cat || !amt || amt <= 0) return;
  budgets[cat] = amt;
  saveBudgets();
  document.getElementById('b-amt').value = '';
  document.getElementById('bud-form-card').style.display = 'none';
  renderBudget();
  checkAlerts();
}

function renderBudget() {
  const cats = getCats('2026-03');
  const keys = Object.keys(budgets);
  document.getElementById('bud-grid').innerHTML = keys.map(cat => {
    const b = budgets[cat], spent = cats[cat] || 0;
    const pct = Math.min(Math.round(spent / b * 100), 100);
    const over = spent > b, warn = pct >= 75 && !over;
    const col  = over ? '#F04438' : warn ? '#F79009' : '#00B87A';
    return `<div class="bud-card${over?' over':warn?' warn':''}">
      <div class="bud-top">
        <div class="bud-cat">${catIcons[cat]||'📦'} ${cat}</div>
        <div>${over ? '<span class="over-tag">Over budget!</span>' : warn ? '<span class="warn-tag">Near limit</span>' : ''}</div>
      </div>
      <div class="bud-bar-bg"><div class="bud-bar" style="width:${pct}%;background:${col}"></div></div>
      <div style="display:flex;justify-content:space-between;margin-top:6px">
        <div class="bud-pct" style="color:${col}">${pct}% used</div>
        <div style="font-size:11px;color:var(--ink3)">${fmt(spent)} / ${fmt(b)}</div>
      </div>
    </div>`;
  }).join('') || '<p style="color:var(--ink3);font-size:13px">No budgets set yet. Click "+ Set Budget" to add one.</p>';
  renderBudBarChart();
}

function checkAlerts() {
  const cats     = getCats('2026-03');
  const overKeys = Object.keys(budgets).filter(k => cats[k] && cats[k] > budgets[k]);
  const nearKeys = Object.keys(budgets).filter(k => cats[k] && cats[k]/budgets[k] >= 0.85 && cats[k] <= budgets[k]);
  const banner   = document.getElementById('alert-banner');
  if (overKeys.length) {
    banner.className = 'alert-banner show';
    document.getElementById('alert-msg').innerHTML = `Budget exceeded for: <b>${overKeys.join(', ')}</b>. Review your spending!`;
  } else if (nearKeys.length) {
    banner.className = 'alert-banner show';
    document.getElementById('alert-msg').innerHTML = `Nearing budget limit for: <b>${nearKeys.join(', ')}</b>.`;
  } else {
    banner.className = 'alert-banner';
  }
}
