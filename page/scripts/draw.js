/* ---------- Drawing: rings, sun, moons, twinkle chain ---------- */
const NS = "http://www.w3.org/2000/svg";
const PEBBLE = document.querySelector("#ready svg").outerHTML;
const C = { cream: "#F8F1E7", latte: "#EADBC8", blush: "#E8A598", green: "#A3B18A", terra: "#D2693F", dark: "#4A2E20" };

// Celestial rings, shared by the sun and every moon.
const rings = r => `
  <g class="turn"><circle cx="50" cy="50" r="${r}" fill="none" stroke="${C.green}" stroke-width="1.2" opacity=".85"/>
  <circle cx="50" cy="${50 - r}" r="2.4" fill="${C.blush}"/><circle cx="${50 + r}" cy="50" r="1.7" fill="${C.cream}"/>
  <circle cx="${(50 - r * .7).toFixed(1)}" cy="${(50 + r * .7).toFixed(1)}" r="2" fill="${C.terra}"/></g>
  <circle cx="50" cy="50" r="${r - 6}" fill="none" stroke="${C.green}" stroke-width=".9" stroke-dasharray="2 4" opacity=".6"/>`;

function sun() {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = i * Math.PI / 6, r1 = 30, r2 = i % 2 ? 36 : 40;
    const p = r => `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(r1)}L${p(r2)}" stroke="${C.blush}" stroke-width="1.4" stroke-linecap="round"/>`;
  }).join("");
  return `<svg class="sun" viewBox="0 0 100 100" aria-hidden="true">${rings(46)}<g class="turn" style="animation-duration:140s">${rays}</g><circle cx="50" cy="50" r="24" fill="${C.terra}" stroke="${C.latte}" stroke-width=".8"/></svg>`;
}

// A waxing moon. lit runs from a thin crescent (.18) to full (1).
function moon(lit) {
  const r = 26, rx = Math.max(Math.abs(1 - 2 * lit) * r, .01), sweep = lit < .5 ? 0 : 1;
  const shape = lit >= .999
    ? `<circle cx="50" cy="50" r="${r}" fill="${C.latte}"/>`
    : `<path d="M50 ${50 - r}A${r} ${r} 0 0 1 50 ${50 + r}A${rx.toFixed(2)} ${r} 0 0 ${sweep} 50 ${50 - r}Z" fill="${C.latte}"/>`;
  const glow = lit >= .999 ? `<circle cx="50" cy="50" r="36" fill="${C.blush}" opacity=".14"/>` : "";
  return `<svg class="moon" viewBox="0 0 100 100" aria-hidden="true">${rings(40)}${glow}<circle cx="50" cy="50" r="${r}" fill="${C.dark}" stroke="${C.latte}" stroke-width=".8"/>${shape}</svg>`;
}
// Crescent first, half next, fuller after that, full on the last card.
function phases(n) {
  if (n === 1) return [1];
  if (n === 2) return [.18, 1];
  const middle = Array.from({ length: n - 2 }, (_, i) => n === 3 ? .5 : .5 + i * (.35 / (n - 3)));
  return [.18, ...middle, 1];
}

// The twinkle chain: little stars evenly set along a curve in a 300 x 92 box.
let seed = 3;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const star = (x, y, r, f) =>
  `<path class="tw" style="animation-delay:${-(rnd() * 4).toFixed(1)}s" d="M${x} ${y - r}C${x + r * .15} ${y - r * .2} ${x + r * .2} ${y - r * .15} ${x + r} ${y}C${x + r * .2} ${y + r * .15} ${x + r * .15} ${y + r * .2} ${x} ${y + r}C${x - r * .15} ${y + r * .2} ${x - r * .2} ${y + r * .15} ${x - r} ${y}C${x - r * .2} ${y - r * .15} ${x - r * .15} ${y - r * .2} ${x} ${y - r}Z" fill="${f}"/>`;
function chain(from, to) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", `M${from} 6 C ${from} 50, ${to} 42, ${to} 88`);
  const host = document.createElementNS(NS, "svg");
  host.style.position = "absolute"; host.style.width = "0"; host.style.height = "0";
  host.appendChild(p); document.body.appendChild(host);
  const len = p.getTotalLength();
  let out = "";
  for (let d = 6, i = 0; d < len - 4; d += 15, i++) {
    const q = p.getPointAtLength(d);
    out += star(+q.x.toFixed(1), +q.y.toFixed(1), i % 2 ? 3.2 : 4.6, i % 4 === 2 ? C.blush : C.cream);
  }
  host.remove();
  return `<svg class="chain" viewBox="0 0 300 92" aria-hidden="true">${out}</svg>`;
}
