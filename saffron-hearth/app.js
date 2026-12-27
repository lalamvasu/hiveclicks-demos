const SH_PALETTES = {
  copper: { dark: '#120e0c', cream: '#faf6ef', parch: '#f0e8dc', accent: '#c47844', deep: '#9c592d' },
  bordeaux: { dark: '#210e14', cream: '#fbf7f4', parch: '#f2e8e4', accent: '#c8a055', deep: '#9c7836' },
  tuscan: { dark: '#161d15', cream: '#f8f7f2', parch: '#eceade', accent: '#b8944f', deep: '#8f6f33' },
  noir: { dark: '#0e1014', cream: '#f9f8f6', parch: '#efece6', accent: '#c99b53', deep: '#9c7436' }
};

function applySHPalette(k) {
  const p = SH_PALETTES[k] || SH_PALETTES.copper;
  const r = document.documentElement.style;
  r.setProperty('--dark', p.dark);
  r.setProperty('--cream', p.cream);
  r.setProperty('--parchment', p.parch);
  r.setProperty('--copper', p.accent);
  r.setProperty('--copper-deep', p.deep);
  try { localStorage.setItem('sh_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('sh_pal'); if (s && SH_PALETTES[s]) applySHPalette(s); } catch (e) {}
  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Palette:</span>
    <button class="swatch" title="Hearth Copper" style="background:linear-gradient(135deg,#120e0c 50%,#c47844 50%)" onclick="applySHPalette('copper')"></button>
    <button class="swatch" title="Bordeaux Gold" style="background:linear-gradient(135deg,#210e14 50%,#c8a055 50%)" onclick="applySHPalette('bordeaux')"></button>
    <button class="swatch" title="Tuscan Olive" style="background:linear-gradient(135deg,#161d15 50%,#b8944f 50%)" onclick="applySHPalette('tuscan')"></button>
    <button class="swatch" title="Noir Brass" style="background:linear-gradient(135deg,#0e1014 50%,#c99b53 50%)" onclick="applySHPalette('noir')"></button>
  `;
  document.body.appendChild(bar);
});
