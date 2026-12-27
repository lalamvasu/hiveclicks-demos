const SV_PALETTES = {
  navy: { navy: '#0c1626', ivory: '#f9f8f4', stone: '#eeece5', brass: '#b89452', deep: '#8f6f36' },
  obsidian: { navy: '#131518', ivory: '#faf9f6', stone: '#efede8', brass: '#c29b56', deep: '#967438' },
  forest: { navy: '#0f211c', ivory: '#f8f9f7', stone: '#eaece7', brass: '#b89452', deep: '#8f6f36' },
  burgundy: { navy: '#221017', ivory: '#faf8f7', stone: '#f1eae8', brass: '#b88f50', deep: '#8f6b34' }
};

function applySVPalette(k) {
  const p = SV_PALETTES[k] || SV_PALETTES.navy;
  const r = document.documentElement.style;
  r.setProperty('--navy', p.navy); r.setProperty('--ivory', p.ivory);
  r.setProperty('--stone', p.stone); r.setProperty('--brass', p.brass); r.setProperty('--brass-deep', p.deep);
  try { localStorage.setItem('sv_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('sv_pal'); if (s && SV_PALETTES[s]) applySVPalette(s); } catch (e) {}
  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Chambers:</span>
    <button class="swatch" title="Heritage Navy" style="background:linear-gradient(135deg,#0c1626 50%,#b89452 50%)" onclick="applySVPalette('navy')"></button>
    <button class="swatch" title="Obsidian Brass" style="background:linear-gradient(135deg,#131518 50%,#c29b56 50%)" onclick="applySVPalette('obsidian')"></button>
    <button class="swatch" title="Heritage Forest" style="background:linear-gradient(135deg,#0f211c 50%,#b89452 50%)" onclick="applySVPalette('forest')"></button>
    <button class="swatch" title="Oxford Burgundy" style="background:linear-gradient(135deg,#221017 50%,#b88f50 50%)" onclick="applySVPalette('burgundy')"></button>
  `;
  document.body.appendChild(bar);
});
