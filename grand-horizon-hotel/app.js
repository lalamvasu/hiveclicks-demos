const GH_PALETTES = {
  aegean: { teal: '#0f3b44', deep: '#09262c', sand: '#faf7f2', linen: '#f1ebe1', terra: '#c66b49', tdeep: '#a55234' },
  amalfi: { teal: '#1b3a5c', deep: '#10243a', sand: '#fbf8f3', linen: '#f2ece2', terra: '#d4743b', tdeep: '#b15a26' },
  riviera: { teal: '#233138', deep: '#141e22', sand: '#f8f8f6', linen: '#ecece8', terra: '#b88b58', tdeep: '#946c3f' },
  olive: { teal: '#23382c', deep: '#15241b', sand: '#f9f8f3', linen: '#eeece2', terra: '#b96e47', tdeep: '#965432' }
};

function applyGHPalette(k) {
  const p = GH_PALETTES[k] || GH_PALETTES.aegean;
  const r = document.documentElement.style;
  r.setProperty('--teal', p.teal); r.setProperty('--teal-deep', p.deep);
  r.setProperty('--sand', p.sand); r.setProperty('--linen', p.linen);
  r.setProperty('--terra', p.terra); r.setProperty('--terra-deep', p.tdeep);
  try { localStorage.setItem('gh_pal', k); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  try { const s = localStorage.getItem('gh_pal'); if (s && GH_PALETTES[s]) applyGHPalette(s); } catch (e) {}
  const bar = document.createElement('div');
  bar.className = 'brand-switcher';
  bar.innerHTML = `
    <span>Resort Theme:</span>
    <button class="swatch" title="Aegean Sand" style="background:linear-gradient(135deg,#0f3b44 50%,#c66b49 50%)" onclick="applyGHPalette('aegean')"></button>
    <button class="swatch" title="Amalfi Coast" style="background:linear-gradient(135deg,#1b3a5c 50%,#d4743b 50%)" onclick="applyGHPalette('amalfi')"></button>
    <button class="swatch" title="Riviera Slate" style="background:linear-gradient(135deg,#233138 50%,#b88b58 50%)" onclick="applyGHPalette('riviera')"></button>
    <button class="swatch" title="Olive Grove" style="background:linear-gradient(135deg,#23382c 50%,#b96e47 50%)" onclick="applyGHPalette('olive')"></button>
  `;
  document.body.appendChild(bar);
});
