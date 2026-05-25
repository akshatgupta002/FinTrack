/* ==========================================
   FinTrack - Authentication
   js/auth.js
   ========================================== */

const DEMO_USER = { name:'Ravi Kumar', email:'demo@fintrack.com', pass:'demo123', income:55000 };
let users = JSON.parse(localStorage.getItem('ft_users') || '[]');
if (!users.find(u => u.email === DEMO_USER.email)) users.push(DEMO_USER);

function authSwitch(tab) {
  document.querySelectorAll('.auth-tab').forEach((b,i) => b.classList.toggle('active', i === (tab==='login'?0:1)));
  document.getElementById('login-form').style.display    = tab==='login' ? '' : 'none';
  document.getElementById('register-form').style.display = tab==='register' ? '' : 'none';
}

function doLogin() {
  const email = document.getElementById('l-email').value.trim();
  const pass  = document.getElementById('l-pass').value;
  const user  = users.find(u => u.email===email && u.pass===pass);
  if (!user) { document.getElementById('l-err').textContent = 'Invalid email or password.'; return; }
  currentUser = user;
  localStorage.setItem('ft_current', JSON.stringify(user));
  document.getElementById('auth-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  initApp();
}

function doRegister() {
  const name   = document.getElementById('r-name').value.trim();
  const email  = document.getElementById('r-email').value.trim();
  const pass   = document.getElementById('r-pass').value;
  const income = parseFloat(document.getElementById('r-income').value) || 0;
  if (!name||!email||!pass) { document.getElementById('r-err').textContent = 'All fields required.'; return; }
  if (pass.length < 6)      { document.getElementById('r-err').textContent = 'Password min 6 characters.'; return; }
  if (users.find(u => u.email===email)) { document.getElementById('r-err').textContent = 'Email already registered.'; return; }
  const nu = { name, email, pass, income };
  users.push(nu);
  currentUser = nu;
  localStorage.setItem('ft_users',   JSON.stringify(users));
  localStorage.setItem('ft_current', JSON.stringify(nu));
  document.getElementById('auth-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  initApp();
}

function doLogout() {
  currentUser = null;
  localStorage.removeItem('ft_current');
  document.getElementById('app').style.display = 'none';
  document.getElementById('auth-screen').style.display = 'flex';
}
