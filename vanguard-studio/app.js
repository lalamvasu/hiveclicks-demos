const VS_PALETTES = {
  vermilion: { ink: '#0e0f12', chalk: '#f5f4f0', stone: '#eae8e1', accent: '#ff4d2e', deep: '#d9381c' },
  cobalt: { ink: '#0d1321', chalk: '#f6f8fc', stone: '#e8eef7', accent: '#2563eb', deep: '#1d4ed8' },
  lime: { ink: '#101210', chalk: '#f6f7f4', stone: '#eaede5', accent: '#65a30d', deep: '#4d7c0f' },
  gold: { ink: '#121212', chalk: '#f9f7f2', stone: '#efebe2', accent: '#c99738', deep: '#9e7323' }
};

function applyVSPalette(k) {
  const p = VS_PALETTES[k] || VS_PALETTES.vermilion;
  const r = document.documentElement.style;
  r.setProperty('--ink', p.ink);
  r.setProperty('--chalk', p.chalk);
  r.setProperty('--stone', p.stone);
  r.setProperty('--accent', p.accent);
  r.setProperty('--accent-deep', p.deep);
  try { localStorage.setItem('vs_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('vs_pal'); if (s && VS_PALETTES[s]) applyVSPalette(s); } catch (e) {}
  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Accent:</span>
    <button class="swatch" title="Signal Vermilion" style="background:linear-gradient(135deg,#0e0f12 50%,#ff4d2e 50%)" onclick="applyVSPalette('vermilion')"></button>
    <button class="swatch" title="Electric Cobalt" style="background:linear-gradient(135deg,#0d1321 50%,#2563eb 50%)" onclick="applyVSPalette('cobalt')"></button>
    <button class="swatch" title="Acid Lime" style="background:linear-gradient(135deg,#101210 50%,#65a30d 50%)" onclick="applyVSPalette('lime')"></button>
    <button class="swatch" title="Editorial Gold" style="background:linear-gradient(135deg,#121212 50%,#c99738 50%)" onclick="applyVSPalette('gold')"></button>
  `;
  document.body.appendChild(bar);
});
