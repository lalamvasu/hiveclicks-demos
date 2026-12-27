const LD_PALETTES = {
  pearl: { ink: '#141b24', bg: '#fbfaf8', surface: '#f2efe9', accent: '#b89558', deep: '#94733a', clinical: '#2c6e63' },
  teal: { ink: '#0f2930', bg: '#f7fbfb', surface: '#e8f3f4', accent: '#0d9488', deep: '#0f766e', clinical: '#0d9488' },
  navy: { ink: '#0f1c33', bg: '#f7f9fc', surface: '#e9eff7', accent: '#2563eb', deep: '#1d4ed8', clinical: '#1e40af' },
  sage: { ink: '#182620', bg: '#f8faf8', surface: '#ebf0ec', accent: '#a88a54', deep: '#856b3d', clinical: '#3f7058' }
};

function applyLDPalette(k) {
  const p = LD_PALETTES[k] || LD_PALETTES.pearl;
  const r = document.documentElement.style;
  r.setProperty('--ink', p.ink);
  r.setProperty('--bg', p.bg);
  r.setProperty('--surface', p.surface);
  r.setProperty('--accent', p.accent);
  r.setProperty('--accent-deep', p.deep);
  r.setProperty('--clinical', p.clinical);
  try { localStorage.setItem('ld_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('ld_pal'); if (s && LD_PALETTES[s]) applyLDPalette(s); } catch (e) {}
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const it = btn.closest('.faq-item');
      it.classList.toggle('open');
      const sp = btn.querySelector('span');
      if (sp) sp.textContent = it.classList.contains('open') ? '−' : '+';
    });
  });

  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Colors:</span>
    <button class="swatch" title="Pearl Brass" style="background:linear-gradient(135deg,#141b24 50%,#b89558 50%)" onclick="applyLDPalette('pearl')"></button>
    <button class="swatch" title="Medical Teal" style="background:linear-gradient(135deg,#0f2930 50%,#0d9488 50%)" onclick="applyLDPalette('teal')"></button>
    <button class="swatch" title="Clinical Navy" style="background:linear-gradient(135deg,#0f1c33 50%,#2563eb 50%)" onclick="applyLDPalette('navy')"></button>
    <button class="swatch" title="Botanical Sage" style="background:linear-gradient(135deg,#182620 50%,#a88a54 50%)" onclick="applyLDPalette('sage')"></button>
  `;
  document.body.appendChild(bar);
});
