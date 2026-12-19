function show(id) {
  document.querySelectorAll(".screen").forEach(s => { s.hidden = s.id !== id; });
  window.scrollTo(0, 0);
}
document.getElementById("ready").onclick = () => { if (DATA) show("plan"); };
document.getElementById("skip").onclick = () => { if (DATA) show("plan"); };
document.getElementById("back").onclick = () => show("welcome");
document.getElementById("backToPlan").onclick = () => show("plan");
if (DATA) { renderPlan(); if (DATA.budget) renderSpending(); renderSaved(); }
document.getElementById("backFromSaved").onclick = () => show(DATA && DATA.budget ? "spending" : "plan");
