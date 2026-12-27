const SH_PALETTES = {
  eucalyptus: { forest: '#1d322c', deep: '#13221e', oat: '#f7f4ef', sage: '#e7ede9', clay: '#b5836d', cdeep: '#946652' },
  champagne: { forest: '#2f2428', deep: '#1e1619', oat: '#faf6f4', sage: '#f1e7e4', clay: '#c28b79', cdeep: '#9e6b5b' },
  clinical: { forest: '#1b2633', deep: '#111821', oat: '#f7f8fa', sage: '#e8edf2', clay: '#6d94b5', cdeep: '#517494' },
  botanical: { forest: '#273524', deep: '#192417', oat: '#f8f7f2', sage: '#eaeee5', clay: '#b48d57', cdeep: '#8e6d3f' }
};

function applySHPalette(k) {
  const p = SH_PALETTES[k] || SH_PALETTES.eucalyptus;
  const r = document.documentElement.style;
  r.setProperty('--forest', p.forest); r.setProperty('--forest-deep', p.deep);
  r.setProperty('--oat', p.oat); r.setProperty('--sage', p.sage);
  r.setProperty('--clay', p.clay); r.setProperty('--clay-deep', p.cdeep);
  try { localStorage.setItem('sh_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('sh_pal'); if (s && SH_PALETTES[s]) applySHPalette(s); } catch (e) {}
  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Clinic Mood:</span>
    <button class="swatch" title="Eucalyptus & Clay" style="background:linear-gradient(135deg,#1d322c 50%,#b5836d 50%)" onclick="applySHPalette('eucalyptus')"></button>
    <button class="swatch" title="Champagne Rose" style="background:linear-gradient(135deg,#2f2428 50%,#c28b79 50%)" onclick="applySHPalette('champagne')"></button>
    <button class="swatch" title="Obsidian Clinical" style="background:linear-gradient(135deg,#1b2633 50%,#6d94b5 50%)" onclick="applySHPalette('clinical')"></button>
    <button class="swatch" title="Botanical Sage" style="background:linear-gradient(135deg,#273524 50%,#b48d57 50%)" onclick="applySHPalette('botanical')"></button>
  `;
  document.body.appendChild(bar);
});
