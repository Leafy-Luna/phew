/* ---------- Screen 7, Spending plan: the star dial ---------- */
const FILLS = [C.blush, C.terra, C.green];
// One ring per category around a glowing center. Faint track is today, bright arc is the plan.
function dial(cats) {
  const cx = 170, cy = 170, sweep = 300, start = -90, MAX = Math.max(...cats.map(c => c.now), 1);
  const gap = cats.length > 1 ? Math.min(22, 92 / (cats.length - 1)) : 22;
  const pt = (r, deg) => { const a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const arc = (r, deg) => { deg = Math.min(Math.max(deg, .5), 359); const [x1, y1] = pt(r, start), [x2, y2] = pt(r, start + deg); return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${deg > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  let g = `<defs><radialGradient id="dg"><stop offset="0" stop-color="${C.blush}" stop-opacity=".75"/><stop offset=".5" stop-color="${C.terra}" stop-opacity=".25"/><stop offset="1" stop-color="${C.terra}" stop-opacity="0"/></radialGradient></defs>`;
  cats.forEach((c, i) => {
    const r = +(148 - i * gap).toFixed(1), dNow = sweep * c.now / MAX, dPlan = sweep * c.cap / MAX;
    const len = (Math.PI * r * dPlan / 180).toFixed(0);
    g += `<path d="${arc(r, dNow)}" fill="none" stroke="${C.latte}" stroke-width="7" stroke-linecap="round" opacity=".16"/>
      <path class="draw" style="--len:${len};animation-delay:${(i * .15).toFixed(2)}s" d="${arc(r, dPlan)}" fill="none" stroke="${FILLS[i % FILLS.length]}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${len} 2000"/>`;
    const [ex, ey] = pt(r, start + Math.max(dPlan, .5));
    g += star(+ex.toFixed(1), +ey.toFixed(1), 5, C.cream);
    g += `<text class="label" x="${cx - 8}" y="${cy - r + 4}" text-anchor="end">${esc(c.category)}</text>`;
  });
  g += `<circle class="glow" cx="${cx}" cy="${cy}" r="34" fill="url(#dg)"/>
    <g class="turn"><circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="${C.green}" stroke-width="1.2" opacity=".85"/><circle cx="${cx}" cy="${cy - 24}" r="2.2" fill="${C.blush}"/><circle cx="${cx + 24}" cy="${cy}" r="1.6" fill="${C.cream}"/></g>
    <circle cx="${cx}" cy="${cy}" r="19" fill="none" stroke="${C.green}" stroke-width=".8" stroke-dasharray="2 4" opacity=".6"/>
    <circle cx="${cx}" cy="${cy}" r="14" fill="${C.terra}"/>`;
  return `<svg viewBox="0 0 340 340" role="img" aria-label="${esc(WORDS.dialKey)}">${g}</svg>`;
}
function renderSpending() {
  const b = DATA.budget;
  const trimmed = b.freed_each_month;
  let html = `<h1>${esc(WORDS.spendingTitle)}</h1><div class="dial">${dial(b.categories)}</div><p class="key">${esc(WORDS.dialKey)}</p>`;
  if (trimmed > 0) html += `<p class="big">${fillB(WORDS.freed[(DATA.opener || 0) % WORDS.freed.length], { amount: money(trimmed) })}</p>`;
  if ("left_for_cards" in b && b.left_for_cards > 0) html += `<p class="small">${fillB(WORDS.left, { amount: money(b.left_for_cards) })}</p>`;
  html += `<div class="foot"><button class="pebble" type="button" id="spendingNext">${PEBBLE}<span>${esc(WORDS.next)}</span></button></div>`;
  document.getElementById("spendingBody").innerHTML = html;
  document.getElementById("spendingNext").onclick = () => show("saved");
}
