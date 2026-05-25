/* ==========================================
   FinTrack - AI Advisor Module (Gemini API)
   js/ai.js
   ========================================== */

let aiPanelOpen   = false;
let aiPanelInited = false;
let aiFullInited  = false;
let aiConvHistory = [];
let aiFullHistory = [];

// Build financial context
function buildFinancialContext() {
  const m    = '2026-03';
  const s    = getStats(m);
  const cats = getCats(m);
  const topCats = Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,5)
    .map(([k,v]) => `${k}: ₹${v.toLocaleString('en-IN')}`).join(', ');
  const overBudget = Object.keys(budgets)
    .filter(k => cats[k] && cats[k] > budgets[k])
    .map(k => `${k} (spent ₹${(cats[k]||0).toLocaleString('en-IN')} vs budget ₹${budgets[k].toLocaleString('en-IN')})`);
  const goalInfo = goal
    ? `Savings goal: "${goal.name}" — target ₹${goal.target.toLocaleString('en-IN')}, saved ₹${goal.saved.toLocaleString('en-IN')} (${Math.round(goal.saved/goal.target*100)}%)`
    : 'No savings goal set yet.';

  return `You are FinTrack AI, a friendly and practical personal finance advisor built into FinTrack – Personal Finance Manager app. The user's name is ${currentUser ? currentUser.name : 'the user'}.

THEIR REAL FINANCIAL DATA FOR MARCH 2026:
- Monthly Income: ₹${s.inc.toLocaleString('en-IN')}
- Monthly Expenses: ₹${s.exp.toLocaleString('en-IN')}
- Net Balance: ₹${s.bal.toLocaleString('en-IN')}
- Savings Rate: ${s.sav}%
- Top spending categories: ${topCats || 'None recorded yet'}
- Budget alerts: ${overBudget.length ? overBudget.join('; ') : 'No budget exceeded'}
- ${goalInfo}
- Total transactions this month: ${getMonthTx(m).length}

Instructions:
- Give specific, actionable, warm and empathetic advice using their ACTUAL numbers.
- Use rupee sign for all currency values.
- Be concise — 2-4 short paragraphs maximum.
- If they are overspending in any category, be direct but kind.
- Always end with 1-2 concrete action steps they can take TODAY.
- Do not repeat the financial data back to the user, just use it to inform your advice.`;
}

// Get Gemini API key
function getApiKey() {
  let key = localStorage.getItem('ft_apikey') || '';
  if (!key) {
    key = prompt('🔑 Gemini API Key enter karo (FREE hai!):\n\nKey yahan se milegi:\naistudio.google.com/apikey\n\nGoogle account se login karo aur "Create API Key" karo.\nKey ek baar save ho jaayegi.');
    if (key && key.trim()) {
      localStorage.setItem('ft_apikey', key.trim());
    }
  }
  return key ? key.trim() : null;
}

// Build Gemini contents array from history
function buildGeminiContents(history, userMessage) {
  const systemPrompt = buildFinancialContext();
  const contents = [];
  contents.push({ role: 'user',  parts: [{ text: systemPrompt }] });
  contents.push({ role: 'model', parts: [{ text: 'Understood! I have loaded the financial data and I am ready to give personalized advice.' }] });
  for (const msg of history) {
    contents.push({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    });
  }
  contents.push({ role: 'user', parts: [{ text: userMessage }] });
  return contents;
}

// Call Gemini API — tries flash first, falls back to 1.5-flash on quota error
async function callGeminiModel(model, apiKey, contents) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      generationConfig: { maxOutputTokens: 1000, temperature: 0.7 }
    })
  });
}

async function callFinTrackAI(userMessage, history) {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error('API key nahi mila. Please dobara try karo.');

  const contents = buildGeminiContents(history, userMessage);

  // Try gemini-2.0-flash first, then fallback to gemini-1.5-flash
  let response = await callGeminiModel('gemini-2.0-flash', apiKey, contents);

  // If quota exceeded on 2.0, try 1.5-flash automatically
  if (response.status === 429) {
    response = await callGeminiModel('gemini-1.5-flash', apiKey, contents);
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const errMsg = err?.error?.message || '';
    if (response.status === 429 || errMsg.toLowerCase().includes('quota') || errMsg.toLowerCase().includes('rate') || errMsg.toLowerCase().includes('limit')) {
      throw new Error('Quota exceed ho gaya! Gemini free plan mein per-minute limit hoti hai. 1 minute ruko phir dobara try karo. Ya Profile page pe jaake naya API key try karo.');
    }
    if (response.status === 400 || response.status === 403 || response.status === 401) {
      localStorage.removeItem('ft_apikey');
      throw new Error('API Key galat hai. Profile page pe jaake sahi Gemini key save karo.');
    }
    throw new Error(errMsg || 'API error: ' + response.status);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text
    || 'Sorry, koi response nahi aaya. Please try again.';

  history.push({ role: 'user',      content: userMessage });
  history.push({ role: 'assistant', content: reply });
  return reply;
}

// Message rendering
function addMessage(containerId, role, text) {
  const el = document.createElement('div');
  el.className = 'ai-msg ' + role;
  el.innerHTML = text.replace(/\n/g, '<br>');
  const container = document.getElementById(containerId);
  container.appendChild(el);
  container.scrollTop = 99999;
  return el;
}

function addTypingIndicator(containerId) {
  const el = document.createElement('div');
  el.className = 'ai-msg typing';
  el.id = 'typing-' + containerId;
  el.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  document.getElementById(containerId).appendChild(el);
  document.getElementById(containerId).scrollTop = 99999;
}
function removeTypingIndicator(containerId) {
  const el = document.getElementById('typing-' + containerId);
  if (el) el.remove();
}

// Floating panel
function toggleAIPanel() {
  aiPanelOpen = !aiPanelOpen;
  const panel = document.getElementById('ai-panel');
  panel.classList.toggle('open', aiPanelOpen);
  if (aiPanelOpen && !aiPanelInited) {
    aiPanelInited = true;
    addMessage('ai-messages', 'bot', '👋 Hi! Main hoon FinTrack AI Advisor (Gemini). Aapka real spending data dekh sakta hoon. Kya jaanna chahte ho?');
  }
}

async function sendAI() {
  const inp = document.getElementById('ai-input');
  const msg = inp.value.trim();
  if (!msg) return;
  inp.value = '';
  document.getElementById('ai-send').disabled = true;
  addMessage('ai-messages', 'user', msg);
  addTypingIndicator('ai-messages');
  try {
    const reply = await callFinTrackAI(msg, aiConvHistory);
    removeTypingIndicator('ai-messages');
    addMessage('ai-messages', 'bot', reply);
  } catch(e) {
    removeTypingIndicator('ai-messages');
    addMessage('ai-messages', 'bot', '⚠️ ' + e.message);
  }
  document.getElementById('ai-send').disabled = false;
}

function quickAsk(msg) {
  if (!aiPanelOpen) toggleAIPanel();
  document.getElementById('ai-input').value = msg;
  sendAI();
}

// Full page chat
async function sendAIFull(preset) {
  const inp = document.getElementById('ai-full-input');
  const msg = preset || inp.value.trim();
  if (!msg) return;
  inp.value = '';
  document.getElementById('ai-full-send').disabled = true;

  if (!aiFullInited) {
    aiFullInited = true;
    addMessage('ai-full-msgs', 'bot', '👋 Hello! Maine aapka March 2026 ka financial data load kar liya hai. Income, expenses, spending patterns sab dekh sakta hoon. Kuch bhi poochho!');
  }

  addMessage('ai-full-msgs', 'user', msg);
  addTypingIndicator('ai-full-msgs');
  try {
    const reply = await callFinTrackAI(msg, aiFullHistory);
    removeTypingIndicator('ai-full-msgs');
    addMessage('ai-full-msgs', 'bot', reply);
  } catch(e) {
    removeTypingIndicator('ai-full-msgs');
    addMessage('ai-full-msgs', 'bot', '⚠️ ' + e.message + '<br><small>Profile page pe jaake Gemini API Key save karo.</small>');
  }
  document.getElementById('ai-full-send').disabled = false;
}

function askAI(msg) {
  showSection('ai', document.querySelectorAll('.nav-btn')[5]);
  setTimeout(() => sendAIFull(msg), 150);
}
