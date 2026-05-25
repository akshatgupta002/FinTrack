/* ==========================================
   FinTrack - Transactions Module
   js/transactions.js
   ========================================== */

let txType   = 'income';
let txFilter = 'all';

function setType(t) {
  txType = t;
  document.getElementById('btn-inc').className = 'type-btn' + (t==='income' ? ' inc-on' : '');
  document.getElementById('btn-exp').className = 'type-btn' + (t==='expense' ? ' exp-on' : '');
}

function addTx() {
  const desc = document.getElementById('f-desc').value.trim();
  const amt  = parseFloat(document.getElementById('f-amt').value);
  const date = document.getElementById('f-date').value || new Date().toISOString().split('T')[0];
  const cat  = document.getElementById('f-cat').value;
  const note = document.getElementById('f-note').value.trim();
  if (!desc || !amt || amt <= 0) { alert('Please fill description and a valid amount.'); return; }
  transactions.unshift({ id: Date.now(), type: txType, desc, amount: amt, cat, date, note });
  saveTx();
  document.getElementById('f-desc').value = '';
  document.getElementById('f-amt').value  = '';
  document.getElementById('f-note').value = '';
  const toast = document.getElementById('toast-success');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
  renderTxList();
  checkAlerts();
}

function deleteTx(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveTx();
  renderTxList();
  renderDashboard();
  checkAlerts();
}

function setFilter(f, btn) {
  txFilter = f;
  document.querySelectorAll('.fil-btn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderTxList();
}

function getFilteredTx() {
  const m    = document.getElementById('tx-month').value;
  let list   = getMonthTx(m);
  if (txFilter === 'income')  return list.filter(t => t.type === 'income');
  if (txFilter === 'expense') return list.filter(t => t.type === 'expense');
  if (!['all','income','expense'].includes(txFilter)) return list.filter(t => t.cat === txFilter);
  return list;
}

function txHTML(t) {
  return `<div class="tx-item">
    <div class="tx-ico ${t.type}">${catIcons[t.cat] || '💰'}</div>
    <div class="tx-body">
      <div class="tx-name">${t.desc}<span class="tx-badge ${t.type}">${t.cat}</span></div>
      <div class="tx-meta">${t.date}${t.note ? ' · ' + t.note : ''}</div>
    </div>
    <div class="tx-right">
      <div class="tx-amt ${t.type}">${t.type==='income' ? '+' : '-'}${fmt(t.amount)}</div>
      <div class="tx-date">${t.type === 'income' ? 'Income' : 'Expense'}</div>
    </div>
    <div class="action-btns">
      <button class="icon-btn" onclick="deleteTx(${t.id})" title="Delete">🗑️</button>
    </div>
  </div>`;
}

function renderTxList() {
  const list = getFilteredTx();
  document.getElementById('tx-list').innerHTML = list.length
    ? list.map(txHTML).join('')
    : '<div class="empty">No transactions found</div>';
}

function scrollToForm() {
  document.getElementById('add-form-card').scrollIntoView({ behavior: 'smooth' });
}
