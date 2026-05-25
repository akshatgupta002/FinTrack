/* ==========================================
   FinTrack - Profile & Export Module
   js/profile.js
   ========================================== */

function saveApiKey() {
  const key = document.getElementById('api-key-input').value.trim();
  if (!key) { document.getElementById('api-key-status').textContent = '⚠️ Key empty hai.'; return; }
  localStorage.setItem('ft_apikey', key);
  document.getElementById('api-key-input').value = '';
  document.getElementById('api-key-status').textContent = '✅ API Key saved successfully!';
  setTimeout(() => document.getElementById('api-key-status').textContent = '', 3000);
}

function clearApiKey() {
  localStorage.removeItem('ft_apikey');
  document.getElementById('api-key-input').value = '';
  document.getElementById('api-key-status').style.color = '#F04438';
  document.getElementById('api-key-status').textContent = '🗑️ API Key cleared.';
  setTimeout(() => { document.getElementById('api-key-status').textContent = ''; document.getElementById('api-key-status').style.color = 'var(--green)'; }, 3000);
}

function saveProfile() {
  const name   = document.getElementById('pp-name').value.trim();
  const email  = document.getElementById('pp-email').value.trim();
  const income = parseFloat(document.getElementById('pp-income').value) || 0;
  if (!name || !email) { alert('Name and email are required.'); return; }
  currentUser = { ...currentUser, name, email, income };
  localStorage.setItem('mm_current', JSON.stringify(currentUser));
  document.getElementById('top-name').textContent  = name;
  document.getElementById('top-avatar').textContent = name[0].toUpperCase();
  document.getElementById('p-avatar').textContent   = name[0].toUpperCase();
  document.getElementById('p-name').textContent     = name;
  document.getElementById('p-email').textContent    = email;
  renderProfile();
  alert('✅ Profile saved successfully!');
}

function renderProfile() {
  // Show API key status
  const existingKey = localStorage.getItem('ft_apikey');
  const statusEl = document.getElementById('api-key-status');
  if (statusEl) {
    if (existingKey) {
      statusEl.style.color = 'var(--green)';
      statusEl.textContent = '✅ API Key saved — AI Advisor ready!';
    } else {
      statusEl.style.color = '#F79009';
      statusEl.textContent = '⚠️ No API Key saved yet. AI Advisor won\'t work without it.';
    }
  }

  const s = getStats('2026-03');
  document.getElementById('p-stats').innerHTML = `
    <div class="ps-row"><span class="ps-lbl">Total Transactions</span><span class="ps-val">${transactions.length}</span></div>
    <div class="ps-row"><span class="ps-lbl">This Month Income</span><span class="ps-val">${fmt(s.inc)}</span></div>
    <div class="ps-row"><span class="ps-lbl">This Month Expenses</span><span class="ps-val">${fmt(s.exp)}</span></div>
    <div class="ps-row"><span class="ps-lbl">Current Balance</span><span class="ps-val">${fmt(s.bal)}</span></div>
    <div class="ps-row"><span class="ps-lbl">Savings Rate</span><span class="ps-val">${s.sav}%</span></div>
    <div class="ps-row"><span class="ps-lbl">Budgets Set</span><span class="ps-val">${Object.keys(budgets).length}</span></div>
  `;
}

function exportCSV() {
  const header = 'Date,Type,Description,Category,Amount,Note\n';
  const rows   = transactions.map(t =>
    `${t.date},${t.type},"${t.desc}",${t.cat},${t.amount},"${t.note||''}"`
  ).join('\n');
  const blob = new Blob([header + rows], { type:'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fintrack_transactions.csv';
  a.click();
}

function exportJSON() {
  const data = { transactions, budgets, goal, exportDate: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fintrack_backup.json';
  a.click();
}

function printReport() {
  const s = getStats('2026-03');
  const w = window.open('', '_blank');
  w.document.write(`<!DOCTYPE html><html><head><title>FinTrack Report – March 2026</title>
  <style>
    body{font-family:Arial,sans-serif;padding:30px;max-width:750px;margin:0 auto;color:#0D1117}
    h1{color:#5046E5;font-size:24px} h3{color:#3D4451;margin-top:20px}
    .summary{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:16px 0}
    .scard{background:#f7f9fc;border-radius:10px;padding:14px;text-align:center}
    .scard .lbl{font-size:11px;color:#6B7280;text-transform:uppercase;letter-spacing:.06em}
    .scard .val{font-size:20px;font-weight:700;margin-top:4px}
    table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}
    th,td{padding:9px 12px;border:1px solid #E5E9F0;text-align:left}
    th{background:#f0effe;font-weight:600;color:#5046E5}
    .income{color:#007A51;font-weight:600} .expense{color:#F04438;font-weight:600}
    footer{font-size:11px;color:#9CA3AF;margin-top:24px;text-align:center}
  </style></head><body>
  <h1>💰 FinTrack – Personal Finance Manager | Monthly Report</h1>
  <p style="color:#6B7280;font-size:13px">March 2026 | Generated on ${new Date().toLocaleDateString('en-IN')}</p>
  <div class="summary">
    <div class="scard"><div class="lbl">Income</div><div class="val" style="color:#007A51">${fmt(s.inc)}</div></div>
    <div class="scard"><div class="lbl">Expenses</div><div class="val" style="color:#F04438">${fmt(s.exp)}</div></div>
    <div class="scard"><div class="lbl">Balance</div><div class="val" style="color:#5046E5">${fmt(s.bal)}</div></div>
    <div class="scard"><div class="lbl">Savings</div><div class="val" style="color:#B45309">${s.sav}%</div></div>
  </div>
  <h3>Transactions</h3>
  <table><tr><th>Date</th><th>Description</th><th>Category</th><th>Type</th><th>Amount</th></tr>
  ${getMonthTx('2026-03').map(t=>`<tr>
    <td>${t.date}</td><td>${t.desc}</td><td>${t.cat}</td>
    <td class="${t.type}">${t.type}</td>
    <td class="${t.type}">${t.type==='income'?'+':'-'}${fmt(t.amount)}</td>
  </tr>`).join('')}
  </table>
  <footer>Generated by FinTrack App | demo@fintrack.com</footer>
  </body></html>`);
  w.document.close();
  w.print();
}
