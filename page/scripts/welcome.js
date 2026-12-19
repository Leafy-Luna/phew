/* ---------- Screen 1, Welcome ---------- */
document.querySelectorAll("[data-w]").forEach(el => { el.textContent = WORDS[el.dataset.w]; });
const cue = document.getElementById("cue");
let inhale = true;
cue.textContent = WORDS.breatheIn;
setInterval(() => { inhale = !inhale; cue.textContent = inhale ? WORDS.breatheIn : WORDS.breatheOut; }, 5000);
