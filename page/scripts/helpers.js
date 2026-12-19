const money = n => "$" + Math.round(n).toLocaleString("en-US");
const monthName = ym => { const [y, m] = ym.split("-").map(Number); return new Date(y, m - 1, 1).toLocaleString("en-US", { month: "long", year: "numeric" }); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fill = (s, v) => esc(s).replace(/\{(\w+)\}/g, (_, k) => esc(v[k]));
// Like fill, but lets the <b> in the steps through.
const fillB = (s, v) => fill(s, v).replace(/&lt;b&gt;/g, "<b>").replace(/&lt;\/b&gt;/g, "</b>");
