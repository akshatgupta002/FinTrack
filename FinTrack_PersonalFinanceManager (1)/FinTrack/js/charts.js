/* ==========================================
   FinTrack - Charts Module
   js/charts.js
   ========================================== */

let barChart, donutChart, lineChart, catBarChart, budBarChart, savLineChart;

function renderBarChart(m) {
  destroyChart(barChart);
  const s = getStats(m);
  const seeds = [[42000,22000],[48000,26000],[52000,29000],[50000,24000],[55000,31000]];
  barChart = new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
      labels: ['Oct','Nov','Dec','Jan','Feb','Mar'],
      datasets: [
        { label:'Income',   data:[...seeds.map(x=>x[0]), s.inc], backgroundColor:'#00B87A', borderRadius:5, barPercentage:.5 },
        { label:'Expenses', data:[...seeds.map(x=>x[1]), s.exp], backgroundColor:'#F04438', borderRadius:5, barPercentage:.5 }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{callbacks:{label:c=>fmt(c.raw)}} },
      scales:{ x:{grid:{display:false},ticks:{font:{size:11}}}, y:{grid:{color:'rgba(0,0,0,.06)'},ticks:{callback:v=>'₹'+Math.round(v/1000)+'k',font:{size:10}}} }
    }
  });
}

function renderDonutChart(m) {
  destroyChart(donutChart);
  const cats = getCats(m);
  const keys = Object.keys(cats);
  const vals = keys.map(k => cats[k]);
  const total = vals.reduce((a,b) => a+b, 1);
  document.getElementById('donut-legend').innerHTML = keys.map((k,i) =>
    `<div style="display:flex;align-items:center;gap:5px;white-space:nowrap">
      <span style="width:9px;height:9px;border-radius:2px;background:${catColors[i%catColors.length]};display:inline-block"></span>
      ${k}: ${Math.round(vals[i]/total*100)}%
    </div>`
  ).join('');
  if (!keys.length) return;
  donutChart = new Chart(document.getElementById('donutChart'), {
    type: 'doughnut',
    data: { labels:keys, datasets:[{data:vals, backgroundColor:catColors.slice(0,keys.length), borderWidth:0, hoverOffset:4}] },
    options: {
      responsive:true, maintainAspectRatio:false, cutout:'68%',
      plugins:{ legend:{display:false}, tooltip:{callbacks:{label:c=>fmt(c.raw)+' ('+Math.round(c.raw/total*100)+'%)'}} }
    }
  });
}

function renderLineChart(m) {
  destroyChart(lineChart);
  const s = getStats(m);
  lineChart = new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
      labels: ['Oct','Nov','Dec','Jan','Feb','Mar'],
      datasets: [
        { label:'Income',   data:[42000,48000,52000,50000,55000,s.inc], borderColor:'#00B87A', backgroundColor:'rgba(0,184,122,.08)', fill:true, tension:.4, pointRadius:4, pointBackgroundColor:'#00B87A' },
        { label:'Expenses', data:[22000,26000,29000,24000,31000,s.exp], borderColor:'#F04438', backgroundColor:'rgba(240,68,56,.08)',  fill:true, tension:.4, pointRadius:4, pointBackgroundColor:'#F04438' }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{callbacks:{label:c=>fmt(c.raw)}} },
      scales:{ x:{grid:{display:false},ticks:{font:{size:11}}}, y:{grid:{color:'rgba(0,0,0,.06)'},ticks:{callback:v=>'₹'+Math.round(v/1000)+'k',font:{size:10}}} }
    }
  });
}

function renderCatBarChart(m) {
  destroyChart(catBarChart);
  const cats = getCats(m);
  const keys = Object.keys(cats).sort((a,b) => cats[b]-cats[a]).slice(0,7);
  catBarChart = new Chart(document.getElementById('catBar'), {
    type: 'bar',
    data: { labels:keys, datasets:[{label:'Spending', data:keys.map(k=>cats[k]), backgroundColor:catColors.slice(0,keys.length), borderRadius:5}] },
    options: {
      indexAxis:'y', responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{callbacks:{label:c=>fmt(c.raw)}} },
      scales:{ x:{grid:{color:'rgba(0,0,0,.06)'},ticks:{callback:v=>'₹'+Math.round(v/1000)+'k',font:{size:10}}}, y:{grid:{display:false}} }
    }
  });
}

function renderBudBarChart() {
  destroyChart(budBarChart);
  const cats = getCats('2026-03');
  const keys = Object.keys(budgets).slice(0,6);
  const bvals = keys.map(k => budgets[k]);
  const svals = keys.map(k => cats[k] || 0);
  budBarChart = new Chart(document.getElementById('budBarChart'), {
    type: 'bar',
    data: {
      labels: keys,
      datasets: [
        { label:'Budget', data:bvals, backgroundColor:'rgba(80,70,229,.15)', borderColor:'#5046E5', borderWidth:1.5, borderRadius:5, barPercentage:.6 },
        { label:'Spent',  data:svals, backgroundColor:svals.map((v,i)=>v>bvals[i]?'#F04438':'#00B87A'), borderRadius:5, barPercentage:.6 }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ tooltip:{callbacks:{label:c=>fmt(c.raw)}} },
      scales:{ x:{grid:{display:false},ticks:{font:{size:11}}}, y:{grid:{color:'rgba(0,0,0,.06)'},ticks:{callback:v=>'₹'+Math.round(v/1000)+'k',font:{size:10}}} }
    }
  });
}

function renderSavLineChart() {
  destroyChart(savLineChart);
  const s = getStats('2026-03');
  savLineChart = new Chart(document.getElementById('savLine'), {
    type: 'line',
    data: {
      labels: ['Oct','Nov','Dec','Jan','Feb','Mar'],
      datasets: [{
        label:'Savings', data:[8000,14000,18000,22000,31000, goal ? goal.saved : Math.max(0,s.bal)],
        borderColor:'#5046E5', backgroundColor:'rgba(80,70,229,.08)', fill:true, tension:.4, pointRadius:5, pointBackgroundColor:'#5046E5'
      }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{callbacks:{label:c=>fmt(c.raw)}} },
      scales:{ x:{grid:{display:false},ticks:{font:{size:11}}}, y:{grid:{color:'rgba(0,0,0,.06)'},ticks:{callback:v=>'₹'+Math.round(v/1000)+'k',font:{size:10}}} }
    }
  });
}
