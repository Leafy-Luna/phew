/* ---------- Screen 8, Saved for next time ---------- */
const sparkle = `<svg viewBox="-6 -6 12 12" aria-hidden="true"><path d="M0 -6C.9 -1.2 1.2 -.9 6 0C1.2 .9 .9 1.2 0 6C-.9 1.2 -1.2 .9 -6 0C-1.2 -.9 -.9 -1.2 0 -6Z" fill="${C.blush}"/></svg>`;
// A full moon in the celestial rings, with stars that drift in and settle around it.
function moment() {
  const cx = 100, cy = 100;
  let g = `<defs><radialGradient id="mg"><stop offset="0" stop-color="${C.blush}" stop-opacity=".55"/><stop offset="1" stop-color="${C.blush}" stop-opacity="0"/></radialGradient></defs>
    <circle class="halo" cx="${cx}" cy="${cy}" r="70" fill="url(#mg)"/>
    <g class="turn"><circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="${C.green}" stroke-width="1.2" opacity=".85"/>
      <circle cx="${cx}" cy="${cy - 58}" r="3" fill="${C.blush}"/><circle cx="${cx + 58}" cy="${cy}" r="2.2" fill="${C.cream}"/><circle cx="${cx - 41}" cy="${cy + 41}" r="2.2" fill="${C.terra}"/></g>
    <circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="${C.green}" stroke-width=".8" stroke-dasharray="2 4" opacity=".6"/>
    <g class="moonin"><circle cx="${cx}" cy="${cy}" r="36" fill="${C.latte}" stroke="${C.cream}" stroke-width=".8"/>
      <circle cx="${cx - 10}" cy="${cy - 8}" r="6" fill="#DCC9B2" opacity=".6"/><circle cx="${cx + 12}" cy="${cy + 10}" r="4" fill="#DCC9B2" opacity=".55"/><circle cx="${cx + 6}" cy="${cy - 16}" r="2.6" fill="#DCC9B2" opacity=".5"/></g>`;
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2 - Math.PI / 2, r = 78 + (i % 2) * 10;
    const x = +(cx + r * Math.cos(a)).toFixed(1), y = +(cy + r * Math.sin(a)).toFixed(1);
    g += `<g class="settle" style="--dx:${(Math.cos(a) * 60).toFixed(0)}px;--dy:${(Math.sin(a) * 60).toFixed(0)}px;animation-delay:${(.3 + i * .12).toFixed(2)}s">${star(x, y, i % 3 === 0 ? 5.5 : 3.6, i % 4 === 1 ? C.blush : C.cream)}</g>`;
  }
  return `<svg class="moment" viewBox="0 0 200 200" role="img" aria-label="A full moon with stars settling around it">${g}</svg>`;
}
function twline() {
  let g = "";
  for (let i = 0, x = 8; x < 300; i++, x += 16) g += star(x, +(10 + Math.sin(i * .7) * 2).toFixed(1), i % 3 === 1 ? 5.4 : 3.2, i % 4 === 2 ? C.blush : i % 5 === 0 ? C.green : C.cream);
  return `<svg class="twline" viewBox="0 0 306 20" aria-hidden="true">${g}</svg>`;
}
function renderSaved() {
  const best = DATA.plan.highest_rate_first;
  let html = `${moment()}<h1>${esc(WORDS.savedTitle)}</h1><p class="sub">${esc(WORDS.savedSub)}</p>`;
  if (best.done) html += `<p class="dlabel">${esc(WORDS.dayLabel)}</p><p class="day">${esc(monthName(best.debt_free))}</p>`;
  html += twline();
  html += `<h3>${esc(WORDS.againTitle)}</h3><ol class="again">${WORDS.again.map((l, i) => `<li><b>${i + 1}</b><span>${esc(l)}</span></li>`).join("")}</ol>`;
  html += `<div class="soon"><svg class="shape" viewBox="0 0 340 150" preserveAspectRatio="none" aria-hidden="true"><path d="M22 4 C 110 -2, 230 6, 318 3 C 338 4, 340 30, 337 70 C 334 112, 340 140, 316 146 C 220 151, 110 145, 22 148 C 2 146, 0 120, 3 76 C 5 36, -2 6, 22 4Z"/></svg><h4>${esc(WORDS.soonTitle)}</h4><ul>${WORDS.soon.map(l => `<li>${sparkle}<span>${esc(l)}</span></li>`).join("")}</ul></div>`;
  html += `<div class="foot"><button class="pebble" type="button" id="allDone">${PEBBLE}<span>${esc(WORDS.allDone)}</span></button></div>`;
  document.getElementById("savedBody").innerHTML = html;
  // All done takes them back to the top of their plan.
  document.getElementById("allDone").onclick = () => show("plan");
}
