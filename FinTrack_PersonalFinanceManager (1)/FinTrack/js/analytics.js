/* ==========================================
   FinTrack - Analytics Module
   js/analytics.js
   ========================================== */

function renderAnalytics() {
  const m    = document.getElementById('ana-month').value;
  const s    = getStats(m);
  const cats = getCats(m);
  const days = new Date(m.split('-')[0], m.split('-')[1], 0).getDate();
  const topCat = Object.entries(cats).sort((a,b) => b[1]-a[1])[0];

  document.getElementById('a-daily').textContent = fmt(Math.round(s.exp / days));
  document.getElementById('a-top').textContent   = topCat ? (catIcons[topCat[0]]||'') + ' ' + topCat[0] : '–';
  document.getElementById('a-count').textContent = getMonthTx(m).length;
  document.getElementById('a-savr').textContent  = s.sav + '%';

  renderLineChart(m);
  renderCatBarChart(m);

  // Spending Insights
  const insights = [];
  const total = s.exp || 1;
  if (topCat) insights.push({ icon:'📊', text:`Your highest spend is <b>${topCat[0]}</b> at ${fmt(topCat[1])} (${Math.round(topCat[1]/total*100)}% of expenses).` });
  if (s.sav < 10) insights.push({ icon:'⚠️', text:'Savings rate is below 10%. Try cutting discretionary expenses.' });
  if (cats['Food & Dining'] > 8000) insights.push({ icon:'🍜', text:`Food spending is ${fmt(cats['Food & Dining'])}. Cooking at home can save ₹2,000–3,000/month.` });
  if (cats['Entertainment'] > 3000) insights.push({ icon:'🎬', text:`Entertainment: ${fmt(cats['Entertainment'])}. Review subscriptions you may not be actively using.` });
  if (cats['Shopping'] > 5000) insights.push({ icon:'🛍️', text:`Shopping spend ${fmt(cats['Shopping'])} is high. Consider a 30-day wait rule before non-essential purchases.` });
  if (s.sav >= 30) insights.push({ icon:'🌟', text:'Excellent! You are saving over 30% of income. Keep it up!' });
  if (s.sav >= 10 && s.sav < 30) insights.push({ icon:'✅', text:`Good savings rate of ${s.sav}%. Aim for 30%+ by trimming small daily expenses.` });
  if (!insights.length) insights.push({ icon:'✅', text:'No major spending concerns this month!' });

  document.getElementById('insights-list').innerHTML = insights.map(i =>
    `<div style="display:flex;gap:10px;align-items:flex-start;padding:10px 14px;background:var(--bg);border-radius:10px;font-size:13px;color:var(--ink2)">
      <span>${i.icon}</span><span>${i.text}</span>
    </div>`
  ).join('');
}
