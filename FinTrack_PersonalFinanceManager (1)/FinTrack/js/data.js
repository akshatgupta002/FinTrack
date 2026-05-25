/* ==========================================
   FinTrack - Data Layer
   js/data.js
   ========================================== */

// ── DEFAULT DEMO DATA ──
const DEFAULT_TRANSACTIONS = [
  {id:1,type:'income',desc:'Monthly Salary',amount:55000,cat:'Salary',date:'2026-03-01',note:''},
  {id:2,type:'expense',desc:'Rent Payment',amount:14000,cat:'Rent',date:'2026-03-02',note:''},
  {id:3,type:'expense',desc:'Grocery Store',amount:3200,cat:'Food & Dining',date:'2026-03-03',note:'Weekly groceries'},
  {id:4,type:'income',desc:'Freelance Web Design',amount:12000,cat:'Freelance',date:'2026-03-05',note:'Client project'},
  {id:5,type:'expense',desc:'Metro Monthly Pass',amount:800,cat:'Transport',date:'2026-03-06',note:''},
  {id:6,type:'expense',desc:'Zomato Order',amount:650,cat:'Food & Dining',date:'2026-03-07',note:'Lunch'},
  {id:7,type:'expense',desc:'Netflix + Spotify',amount:1200,cat:'Entertainment',date:'2026-03-08',note:''},
  {id:8,type:'expense',desc:'Amazon Shopping',amount:4500,cat:'Shopping',date:'2026-03-10',note:'Essentials'},
  {id:9,type:'expense',desc:'Electricity Bill',amount:2100,cat:'Utilities',date:'2026-03-11',note:''},
  {id:10,type:'expense',desc:'Doctor Visit',amount:900,cat:'Health',date:'2026-03-12',note:''},
  {id:11,type:'expense',desc:'Restaurant Dinner',amount:1800,cat:'Food & Dining',date:'2026-03-14',note:'Birthday'},
  {id:12,type:'income',desc:'Investment Returns',amount:3200,cat:'Investment',date:'2026-03-15',note:'Mutual fund'},
  {id:13,type:'expense',desc:'Uber Rides',amount:1200,cat:'Transport',date:'2026-03-15',note:''},
  {id:14,type:'expense',desc:'Online Course',amount:2500,cat:'Education',date:'2026-03-15',note:'Udemy'},
];

const DEFAULT_BUDGETS = {
  'Food & Dining': 6000,
  'Transport': 2500,
  'Shopping': 5000,
  'Entertainment': 2000,
  'Rent': 15000
};

// ── STATE ──
let transactions = JSON.parse(localStorage.getItem('ft_tx')) || JSON.parse(JSON.stringify(DEFAULT_TRANSACTIONS));
let budgets = JSON.parse(localStorage.getItem('ft_budgets')) || JSON.parse(JSON.stringify(DEFAULT_BUDGETS));
let goal = JSON.parse(localStorage.getItem('ft_goal')) || null;
let currentUser = JSON.parse(localStorage.getItem('ft_current')) || null;

// ── PERSIST ──
function saveTx()      { localStorage.setItem('ft_tx', JSON.stringify(transactions)); }
function saveBudgets() { localStorage.setItem('ft_budgets', JSON.stringify(budgets)); }
function saveGoalData(){ localStorage.setItem('ft_goal', JSON.stringify(goal)); }

// ── HELPERS ──
const catIcons = {
  'Salary':'💼','Freelance':'💻','Investment':'📈','Bonus':'🎁','Gift':'🎀',
  'Food & Dining':'🍜','Transport':'🚇','Shopping':'🛍️','Entertainment':'🎬',
  'Health':'💊','Utilities':'⚡','Rent':'🏠','Education':'📚','Other':'📦'
};
const catColors = ['#00B87A','#5046E5','#F04438','#F79009','#2E90FA','#9B59B6','#E67E22','#1ABC9C','#E74C3C','#3498DB'];

function fmt(n) {
  return '₹' + Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function getMonthTx(m) {
  return m === 'all' ? transactions : transactions.filter(t => t.date && t.date.startsWith(m));
}

function getStats(m) {
  const list = getMonthTx(m);
  const inc = list.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const exp = list.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0);
  return { inc, exp, bal: inc - exp, sav: inc > 0 ? Math.round((inc - exp) / inc * 100) : 0 };
}

function getCats(m) {
  const cats = {};
  getMonthTx(m).filter(t => t.type === 'expense').forEach(t => {
    cats[t.cat] = (cats[t.cat] || 0) + t.amount;
  });
  return cats;
}

function destroyChart(c) {
  if (c) try { c.destroy(); } catch(e) {}
}
