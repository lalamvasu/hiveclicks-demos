const BP_PALETTES = {
  cobalt: { cobalt: '#2563eb', deep: '#1d4ed8', mint: '#10b981', ice: '#f4f7fb' },
  emerald: { cobalt: '#059669', deep: '#047857', mint: '#0ea5e9', ice: '#f2faf7' },
  violet: { cobalt: '#7c3aed', deep: '#6d28d9', mint: '#10b981', ice: '#f7f5ff' },
  coral: { cobalt: '#e11d48', deep: '#be123c', mint: '#f59e0b', ice: '#fff5f7' }
};

function applyBPPalette(k) {
  const p = BP_PALETTES[k] || BP_PALETTES.cobalt;
  const r = document.documentElement.style;
  r.setProperty('--cobalt', p.cobalt); r.setProperty('--cobalt-deep', p.deep);
  r.setProperty('--mint', p.mint); r.setProperty('--ice', p.ice);
  try { localStorage.setItem('bp_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('bp_pal'); if (s && BP_PALETTES[s]) applyBPPalette(s); } catch (e) {}
  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Accent:</span>
    <button class="swatch" title="Cobalt Growth" style="background:linear-gradient(135deg,#2563eb 50%,#10b981 50%)" onclick="applyBPPalette('cobalt')"></button>
    <button class="swatch" title="Emerald Pulse" style="background:linear-gradient(135deg,#059669 50%,#0ea5e9 50%)" onclick="applyBPPalette('emerald')"></button>
    <button class="swatch" title="Violet Scale" style="background:linear-gradient(135deg,#7c3aed 50%,#10b981 50%)" onclick="applyBPPalette('violet')"></button>
    <button class="swatch" title="Coral Sprint" style="background:linear-gradient(135deg,#e11d48 50%,#f59e0b 50%)" onclick="applyBPPalette('coral')"></button>
  `;
  document.body.appendChild(bar);
});
