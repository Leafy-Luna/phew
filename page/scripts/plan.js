/* ---------- Screen 6, Your plan ---------- */
function renderPlan() {
  const p = DATA.plan, best = p.highest_rate_first;
  const monthly = money(p.monthly_for_cards);
  const o = WORDS.openers[DATA.opener % WORDS.openers.length];
  let html = `<section class="opener">${sun()}<h1>${esc(o.title)}</h1>`;
  if (best.done) html += `<p class="eyebrow">${esc(o.label)}</p><p class="date">${esc(monthName(best.debt_free))}</p><p class="soft">${fill(o.note, { monthly })}</p>`;
  else html += `<p class="eyebrow">${esc(WORDS.notYet)}</p><p class="soft">${esc(WORDS.notYetNote)}</p>`;
  html += `</section>`;

  const n = best.order.length;
  if (n) {
    const lit = phases(n);
    html += `<section class="steps" aria-label="${esc(WORDS.stepsTitle)}"><h2>${esc(WORDS.stepsTitle)}</h2><p class="step">${esc(WORDS.stepMinimums)}</p>`;
    best.order.forEach((c, i) => {
      const v = { monthly, card: c.card };
      const k = (i - 2) % WORDS.stepMore.length;
      const s = n === 1 ? WORDS.stepOnly : i === 0 ? WORDS.stepFirst : i === n - 1 ? WORDS.stepLast : i === 1 ? WORDS.stepNext : WORDS.stepMore[k];
      const paid = i === n - 1 ? WORDS.paidLast : i === 0 ? WORDS.paidFirst : i === 1 ? WORDS.paidNext : WORDS.paidMore[k];
      html += `<p class="step">${fillB(s, v)}</p>`;
      if (c.paid_off) {
        const right = i % 2 === 1, at = right ? 248 : 52;
        html += chain(150, at) + `<div class="moonrow ${right ? "right" : ""}">${moon(lit[i])}<p class="paid"><span>${esc(monthName(c.paid_off))}</span>${fill(paid, v)}</p></div>`;
        if (i < n - 1) html += chain(at, 150);
      }
    });
    html += `</section>`;
  }

  const first = best.order[0];
  const extra = first ? Math.min(p.monthly_for_cards - p.minimums_now, (DATA.firstBalance || Infinity)) : 0;
  if (first && extra > 0) html += `<section class="month"><h3>${esc(WORDS.stepTitle)}</h3><p>${fillB(WORDS.stepText, { amount: money(extra), card: first.card })}</p></section>`;
  if (p.minimums_now > p.monthly_for_cards) {
    const v = { minimums: money(p.minimums_now), gap: money(p.minimums_now - p.monthly_for_cards), monthly };
    html += WORDS.minimumsTight.map(l => `<p class="note">${fill(l, v)}</p>`).join("");
  }
  html += `<div class="foot"><button class="pebble" type="button" id="planNext">${PEBBLE}<span>${esc(WORDS.next)}</span></button></div>`;
  const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  html += `<footer>${WORDS.footer.map(l => `<p>${fill(l, { date: today })}</p>`).join("")}</footer>`;
  document.getElementById("planBody").innerHTML = html;
  document.getElementById("planNext").onclick = () => show(DATA.budget ? "spending" : "saved");
}
