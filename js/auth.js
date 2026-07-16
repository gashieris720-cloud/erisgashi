/* ═══════════════════════════════════════════════════════════
   ErisGashi — Authentication
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  
  // ── Tab switching ──────────────────────────────────────
  $$('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const target = tab.dataset.tab;
      $$('.auth-form').forEach(f => f.classList.remove('active'));
      if (target === 'login') $('#form-login').classList.add('active');
      if (target === 'register') $('#form-register').classList.add('active');
      
      // Clear errors
      $('#login-error').classList.add('hidden');
      $('#reg-error').classList.add('hidden');
    });
  });
  
  // ── Login ──────────────────────────────────────────────
  $('#form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('#login-email').value.trim();
    const password = $('#login-password').value;
    
    try {
      const data = await api('POST', '/auth/login', { email, password });
      STATE.token = data.token;
      STATE.user = data.user;
      saveState();
      $('#nav-user-name').textContent = STATE.user.name;
      showScreen('browse');
      loadCars();
    } catch(err) {
      $('#login-error').textContent = err.message;
      $('#login-error').classList.remove('hidden');
    }
  });
  
  // ── Register ───────────────────────────────────────────
  $('#form-register').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#reg-name').value.trim();
    const email = $('#reg-email').value.trim();
    const password = $('#reg-password').value;
    
    try {
      const data = await api('POST', '/auth/register', { email, password, name });
      STATE.token = data.token;
      STATE.user = data.user;
      saveState();
      $('#nav-user-name').textContent = STATE.user.name;
      showScreen('browse');
      loadCars();
    } catch(err) {
      $('#reg-error').textContent = err.message;
      $('#reg-error').classList.remove('hidden');
    }
  });
  
  // ── Social Auth (Mock) ─────────────────────────────────
  $$('.btn-social').forEach(btn => {
    btn.addEventListener('click', async () => {
      const provider = btn.dataset.provider;
      
      // In production, this opens OAuth popup. Here we use a mock email prompt.
      const mockEmails = {
        google: 'demo@gmail.com',
        facebook: 'demo@facebook.com',
        apple: 'demo@icloud.com'
      };
      
      try {
        const data = await api('POST', '/auth/social', {
          provider: provider,
          email: mockEmails[provider],
          name: provider.charAt(0).toUpperCase() + provider.slice(1) + ' User',
          id: 'social-' + Math.random().toString(36).slice(2)
        });
        STATE.token = data.token;
        STATE.user = data.user;
        saveState();
        $('#nav-user-name').textContent = STATE.user.name;
        showScreen('browse');
        loadCars();
        showToast(`Signed in with ${provider.charAt(0).toUpperCase() + provider.slice(1)}`);
      } catch(err) {
        showToast(err.message, 'error');
      }
    });
  });
  
  // ── Enter key on auth forms ───────────────────────────
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && STATE.currentScreen === 'login') {
      const activeForm = document.querySelector('.auth-form.active');
      if (activeForm) activeForm.dispatchEvent(new Event('submit'));
    }
  });
});
