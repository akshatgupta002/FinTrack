# 💰 FinTrack – Personal Finance Manager

A complete personal finance web application built with HTML, CSS, and JavaScript.

---

## 📁 Project Structure

```
FinTrack/
├── index.html          ← Main HTML file (open this in browser)
├── css/
│   ├── style.css       ← Main stylesheet
│   └── ai.css          ← AI Advisor styles
├── js/
│   ├── data.js         ← Data layer (localStorage database)
│   ├── auth.js         ← Login / Register / Logout
│   ├── transactions.js ← Add, Delete, Filter transactions
│   ├── charts.js       ← All Chart.js charts
│   ├── budget.js       ← Budget limits & alerts
│   ├── savings.js      ← Savings goals
│   ├── analytics.js    ← Analytics & insights
│   ├── ai.js           ← AI Advisor (Anthropic Claude API)
│   ├── profile.js      ← Profile, Export CSV/JSON/Print
│   └── app.js          ← Main controller & navigation
└── assets/             ← (for images/icons if needed)
```

---

## 🚀 How to Run

1. **Extract** the ZIP file
2. **Open** `index.html` in any modern browser (Chrome, Firefox, Edge)
3. **Login** with demo credentials:
   - Email: `demo@fintrack.com`
   - Password: `demo123`
4. Or **Register** a new account

> ⚠️ No server required (except Google Fonts and AI Advisor feature)

---

## 🤖 AI Advisor Setup

The AI Advisor uses **Anthropic Claude API**. To enable it:

1. Get your API key from [console.anthropic.com](https://console.anthropic.com)
2. Open `js/ai.js`
3. The app calls the API directly from the browser (for demo/local use)

> ⚠️ For production deployment, route API calls through a backend server to protect your API key.

---

## ✅ Features

- **Dashboard** — Income, Expenses, Balance, Savings Rate + charts
- **Transactions** — Add income/expense with categories, delete, filter
- **Analytics** — Daily spend, 6-month trend, category breakdown, insights
- **Budget** — Monthly limits per category, progress bars, alerts
- **Savings Goals** — Named goals with target, deadline, animated progress
- **AI Advisor** — Powered by Claude AI, reads your real data, full chat
- **Export** — CSV, JSON, Print monthly report

---

## 🛠️ Technologies

| Technology     | Purpose                    |
|---------------|----------------------------|
| HTML5          | Structure                  |
| CSS3           | Styling & animations       |
| JavaScript ES6 | Logic & interactivity      |
| Chart.js       | Charts & graphs            |
| localStorage   | Browser-based data storage |
| Anthropic API  | AI financial advisor       |
| Google Fonts   | Typography                 |

---

## 📊 localStorage Keys

| Key           | Data Stored               |
|--------------|--------------------------|
| `ft_users`    | Registered user accounts  |
| `ft_current`  | Currently logged-in user  |
| `ft_tx`       | All transactions          |
| `ft_budgets`  | Budget limits per category|
| `ft_goal`     | Savings goal              |

---

## 👨‍💻 Developed By

FinTrack – Personal Finance Manager | Web Technology Project
