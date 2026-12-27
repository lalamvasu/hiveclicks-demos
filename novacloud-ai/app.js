const NOVA_PALETTES = {
  cyan: { bg: '#070912', elev: '#0d1120', accent: '#06b6d4', accent2: '#6366f1', glow: 'rgba(6, 182, 212, 0.28)' },
  violet: { bg: '#090714', elev: '#120e26', accent: '#a855f7', accent2: '#ec4899', glow: 'rgba(168, 85, 247, 0.28)' },
  emerald: { bg: '#060e0d', elev: '#0c1c1a', accent: '#10b981', accent2: '#06b6d4', glow: 'rgba(16, 185, 129, 0.26)' },
  amber: { bg: '#0d0a07', elev: '#1a140e', accent: '#f59e0b', accent2: '#ef4444', glow: 'rgba(245, 158, 11, 0.26)' }
};

function applyNovaPalette(key) {
  const p = NOVA_PALETTES[key] || NOVA_PALETTES.cyan;
  const r = document.documentElement.style;
  r.setProperty('--bg', p.bg);
  r.setProperty('--bg-elev', p.elev);
  r.setProperty('--accent', p.accent);
  r.setProperty('--accent-2', p.accent2);
  r.setProperty('--accent-glow', p.glow);
  try { localStorage.setItem('nova_pal', key); } catch (e) {}
}

function initFaq() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
      const sign = btn.querySelector('span');
      if (sign) sign.textContent = item.classList.contains('open') ? '−' : '+';
    });
  });
}

function initBillingToggle() {
  const btns = document.querySelectorAll('[data-billing]');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const annual = btn.dataset.billing === 'annual';
      document.querySelectorAll('[data-monthly]').forEach(el => {
        el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('nova_pal'); if (s && NOVA_PALETTES[s]) applyNovaPalette(s); } catch (e) {}
  initFaq();
  initBillingToggle();

  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Theme:</span>
    <button class="swatch" title="Cyan Indigo" style="background:linear-gradient(135deg,#6366f1 50%,#06b6d4 50%)" onclick="applyNovaPalette('cyan')"></button>
    <button class="swatch" title="Violet Pulse" style="background:linear-gradient(135deg,#ec4899 50%,#a855f7 50%)" onclick="applyNovaPalette('violet')"></button>
    <button class="swatch" title="Emerald Terminal" style="background:linear-gradient(135deg,#06b6d4 50%,#10b981 50%)" onclick="applyNovaPalette('emerald')"></button>
    <button class="swatch" title="Amber Flame" style="background:linear-gradient(135deg,#ef4444 50%,#f59e0b 50%)" onclick="applyNovaPalette('amber')"></button>
  `;
  document.body.appendChild(bar);
});
