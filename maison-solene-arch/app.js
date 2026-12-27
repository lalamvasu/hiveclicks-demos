const MS_PALETTES = {
  plaster: { ink: '#191817', plaster: '#f6f4ef', trav: '#ebe6dd', bronze: '#8c6d4e', bdeep: '#6b5137' },
  obsidian: { ink: '#141517', plaster: '#f5f5f3', trav: '#e6e6e2', bronze: '#7d7468', bdeep: '#5c554c' },
  olive: { ink: '#1c211d', plaster: '#f5f6f2', trav: '#e7eae2', bronze: '#6c7a5c', bdeep: '#505c43' },
  clay: { ink: '#211916', plaster: '#f8f4f0', trav: '#ede4dc', bronze: '#a86446', bdeep: '#824b33' }
};

function applyMSPalette(k) {
  const p = MS_PALETTES[k] || MS_PALETTES.plaster;
  const r = document.documentElement.style;
  r.setProperty('--ink', p.ink); r.setProperty('--plaster', p.plaster);
  r.setProperty('--travertine', p.trav); r.setProperty('--bronze', p.bronze); r.setProperty('--bronze-deep', p.bdeep);
  try { localStorage.setItem('ms_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('ms_pal'); if (s && MS_PALETTES[s]) applyMSPalette(s); } catch (e) {}
  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Atelier:</span>
    <button class="swatch" title="Plaster & Bronze" style="background:linear-gradient(135deg,#191817 50%,#8c6d4e 50%)" onclick="applyMSPalette('plaster')"></button>
    <button class="swatch" title="Obsidian Stone" style="background:linear-gradient(135deg,#141517 50%,#7d7468 50%)" onclick="applyMSPalette('obsidian')"></button>
    <button class="swatch" title="Limestone Olive" style="background:linear-gradient(135deg,#1c211d 50%,#6c7a5c 50%)" onclick="applyMSPalette('olive')"></button>
    <button class="swatch" title="Warm Terracotta" style="background:linear-gradient(135deg,#211916 50%,#a86446 50%)" onclick="applyMSPalette('clay')"></button>
  `;
  document.body.appendChild(bar);
});
