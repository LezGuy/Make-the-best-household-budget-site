import { loadState, saveState, resetState, money } from "./data.js";
import { viewDashboard, viewTransactions, viewBudgets, viewGoals, viewReports, viewBills } from "./views.js";

let state = loadState();
let filter = { q: "", cat: "", type: "" };
const app = document.getElementById("app");

function route() {
  const hash = location.hash || "#/";
  const path = hash.replace(/^#/, "") || "/";
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + path || (path === "/" && a.getAttribute("href") === "#/"));
  });
  if (path === "/" || path === "") app.innerHTML = viewDashboard(state);
  else if (path === "/transactions") app.innerHTML = viewTransactions(state, filter);
  else if (path === "/budgets") app.innerHTML = viewBudgets(state);
  else if (path === "/goals") app.innerHTML = viewGoals(state);
  else if (path === "/reports") app.innerHTML = viewReports(state);
  else if (path === "/bills") app.innerHTML = viewBills(state);
  else app.innerHTML = `<h1>Page not found</h1><p class="lede">That page doesn&rsquo;t exist. <a href="#/">Back to the dashboard</a>.</p>`;
  bind();
  window.scrollTo(0, 0);
}

function note(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function addTransaction(desc, amount, category, type, date) {
  const id = "u" + Date.now().toString(36);
  state.transactions.push({ id, date: date || "2026-11-28", desc, category, type, amount: Number(amount) });
  saveState(state);
}

function bind() {
  const quick = document.getElementById("quick-add");
  if (quick) quick.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(quick);
    addTransaction(String(f.get("desc")).trim(), f.get("amount"), f.get("category"), "expense", "2026-11-28");
    note("quick-add-note", `Added ${money(f.get("amount"))} for ${f.get("desc")}. Totals updated everywhere.`);
    quick.reset();
    setTimeout(route, 900);
  });

  const addTx = document.getElementById("add-tx");
  if (addTx) addTx.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(addTx);
    addTransaction(String(f.get("desc")).trim(), f.get("amount"), f.get("category"), f.get("type"), f.get("date"));
    note("add-tx-note", `Added ${money(f.get("amount"))} — ${f.get("desc")}.`);
    addTx.reset();
    const d = addTx.querySelector('input[name="date"]'); if (d) d.value = "2026-11-28";
    setTimeout(route, 900);
  });

  const filt = document.getElementById("tx-filter");
  if (filt) filt.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(filt);
    filter = { q: String(f.get("q") || "").trim(), cat: String(f.get("cat") || ""), type: String(f.get("type") || "") };
    route();
  });

  const csv = document.getElementById("export-csv");
  if (csv) csv.addEventListener("click", () => {
    const rows = [["Date", "Description", "Category", "Type", "Amount (USD)"],
      ...[...state.transactions].sort((a, b) => a.date.localeCompare(b.date))
        .map((t) => [t.date, `"${t.desc.replace(/"/g, '""')}"`, t.category, t.type, t.amount.toFixed(2)])];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "homeledger-november-2026.csv"; a.click();
    URL.revokeObjectURL(a.href);
  });

  document.querySelectorAll("[data-delete]").forEach((btn) => btn.addEventListener("click", () => {
    state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.delete);
    saveState(state); route();
  }));

  document.querySelectorAll(".budget-edit").forEach((form) => form.addEventListener("submit", (e) => {
    e.preventDefault();
    const amt = Number(new FormData(form).get("amount"));
    if (Number.isFinite(amt) && amt >= 0) { state.budgets[form.dataset.budget] = amt; saveState(state); route(); }
  }));

  document.querySelectorAll(".goal-add").forEach((form) => form.addEventListener("submit", (e) => {
    e.preventDefault();
    const amt = Number(new FormData(form).get("amount"));
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    if (goal && Number.isFinite(amt) && amt > 0) { goal.saved = Math.min(goal.target, goal.saved + amt); saveState(state); route(); }
  }));

  document.querySelectorAll("[data-bill]").forEach((box) => box.addEventListener("change", () => {
    const bill = state.bills.find((b) => b.id === box.dataset.bill);
    if (bill) { bill.paid = box.checked; saveState(state); route(); }
  }));
}

document.getElementById("reset-demo").addEventListener("click", () => {
  if (window.confirm("Reset HomeLedger to the original November 2026 demo data? Your changes will be removed.")) {
    state = resetState(); saveState(state); filter = { q: "", cat: "", type: "" }; route();
  }
});

const menuBtn = document.getElementById("menu-btn");
menuBtn.addEventListener("click", () => {
  const nav = document.getElementById("main-nav");
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => {
  document.getElementById("main-nav").classList.remove("open");
}));

window.addEventListener("hashchange", route);
route();
