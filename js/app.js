/* ═══════════════════════════════════════════════════════════
   ErisGashi — Core Application
   ═══════════════════════════════════════════════════════════ */

const API = 'http://localhost:5000/api';

// ── State ──────────────────────────────────────────────────
const STATE = {
  user: null,
  token: null,
  currentScreen: 'login',
  cart: [],
  cars: [],
  filters: {}
};

// Restore from localStorage
try {
  const saved = JSON.parse(localStorage.getItem('erisgashi_state') || '{}');
  STATE.token = saved.token || null;
  STATE.cart = saved.cart || [];
} catch(e) {}

// ── Helpers ────────────────────────────────────────────────
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

function formatPrice(p) {
  return '£' + p.toLocaleString('en-GB');
}

function fuelEmoji(fuel) {
  const map = { 'Petrol': '⛽', 'Diesel': '🛢️', 'Hybrid': '🔋⛽', 'Electric': '⚡' };
  return map[fuel] || '⛽';
}

function carEmoji(body) {
  const map = { 'Sedan': '🚗', 'SUV': '🚙', 'Coupe': '🏎️', 'Hatchback': '🚗', 'Convertible': '🚘', 'Wagon': '🚐', 'Truck': '🛻', 'Van': '🚐' };
  return map[body] || '🚗';
}

async function api(method, path, body = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (STATE.token) headers['Authorization'] = 'Bearer ' + STATE.token;
  
  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);
  
  const res = await fetch(API + path, opts);
  const data = await res.json();
  
  if (!res.ok) throw new Error(data.error || 'API Error');
  return data;
}

// ── Navigation ─────────────────────────────────────────────
function showScreen(name) {
  $$('.screen').forEach(s => s.classList.remove('active'));
  const screen = $(`#screen${name.charAt(0).toUpperCase() + name.slice(1)}`);
  if (screen) screen.classList.add('active');
  STATE.currentScreen = name;
  
  // Navbar visibility
  if (name === 'login') {
    $('#navbar').classList.add('hidden');
  } else if (STATE.user) {
    $('#navbar').classList.remove('hidden');
  }
  
  // Scroll to top
  window.scrollTo(0, 0);
}

// ── Toast ──────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.add('hidden'), 3000);
}

// ── Save state ─────────────────────────────────────────────
function saveState() {
  localStorage.setItem('erisgashi_state', JSON.stringify({
    token: STATE.token,
    cart: STATE.cart
  }));
}

// ── Init ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  // Restore session
  if (STATE.token) {
    try {
      const data = await api('GET', '/auth/me');
      STATE.user = data.user;
      showScreen('browse');
      $('#nav-user-name').textContent = STATE.user.name;
      loadCars();
    } catch(e) {
      STATE.token = null;
      showScreen('login');
    }
  }
  
  // Nav link clicks
  $$('.nav-link, [data-nav]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const target = el.dataset.nav;
      if (target === 'browse') { showScreen('browse'); loadCars(); }
      if (target === 'cart') { showScreen('cart'); renderCart(); }
      if (target === 'orders') { showScreen('orders'); loadOrders(); }
      if (target === 'login') { showScreen('login'); }
      
      $$('.nav-link').forEach(l => l.classList.remove('active'));
      el.classList.add('active');
    });
  });
  
  // Logout
  $('#btn-logout').addEventListener('click', async () => {
    try { await api('POST', '/auth/logout'); } catch(e) {}
    STATE.token = null;
    STATE.user = null;
    saveState();
    showScreen('login');
  });
});
