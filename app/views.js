import { CATEGORIES, TREND, HOUSEHOLD, money, money0, catLabel, catColor, totals, spentByCategory, fmtDate } from "./data.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

export function donutSVG(spentByCat) {
  const total = Object.values(spentByCat).reduce((a, b) => a + b, 0) || 1;
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  const segs = CATEGORIES.map((c) => {
    const frac = spentByCat[c.id] / total;
    const len = frac * C;
    const s = `<circle cx="100" cy="100" r="${R}" fill="none" stroke="${c.color}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return s;
  }).join("");
  return `<svg viewBox="0 0 200 200" class="donut" role="img" aria-label="Spending by category chart">
    <circle cx="100" cy="100" r="${R}" fill="none" stroke="#eee7db" stroke-width="34" />${segs}
    <text x="100" y="96" text-anchor="middle" class="donut-big">${money0(total)}</text>
    <text x="100" y="118" text-anchor="middle" class="donut-small">spent in November</text>
  </svg>`;
}

function barRows(state) {
  const spent = spentByCategory(state);
  const max = Math.max(...Object.values(spent), 1);
  return CATEGORIES.map((c) => {
    const v = spent[c.id], b = state.budgets[c.id];
    return `<div class="bar-row">
      <div class="bar-label"><span class="dot" style="background:${c.color}"></span>${c.label}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (v / max) * 100).toFixed(1)}%;background:${c.color}"></div></div>
      <div class="bar-val">${money(v)} <span class="muted">of ${money(b)}</span></div>
    </div>`;
  }).join("");
}

function txRow(t, deletable) {
  const neg = t.type === "expense";
  return `<tr>
    <td>${fmtDate(t.date)}</td>
    <td>${esc(t.desc)}</td>
    <td><span class="chip" style="--chip:${catColor(t.category)}">${catLabel(t.category)}</span></td>
    <td class="num ${neg ? "neg" : "pos"}">${neg ? "−" : "+"}${money(t.amount)}</td>
    ${deletable ? `<td><button class="btn small danger" data-delete="${t.id}" aria-label="Delete ${esc(t.desc)}">Delete</button></td>` : ""}
  </tr>`;
}

export function viewDashboard(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due));
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 6);
  const savingsRate = pct(t.saved, t.income);
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">November 2026 · as of ${HOUSEHOLD.asOf}</p>
      <h1>Good evening, Alvarez family.</h1>
      <p class="lede">You have <strong>${money(t.remaining)}</strong> left in this month&rsquo;s budgets and you&rsquo;ve saved <strong>${money(t.saved)}</strong> so far — a ${savingsRate}% savings rate.</p>
    </div>
    <div class="hero-card">
      <span class="muted">Next bill due</span>
      <strong>${upcoming.length ? esc(upcoming[0].name) : "All bills paid"}</strong>
      <span>${upcoming.length ? money(upcoming[0].amount) + " · due " + fmtDate(upcoming[0].due) : "Nothing outstanding"}</span>
      <a class="btn" href="#/bills">See all bills</a>
    </div>
  </section>

  <section class="cards">
    <div class="stat"><span class="muted">Income</span><strong class="pos">${money(t.income)}</strong><span class="muted">Maya $4,200 · Daniel $2,450 · interest $200</span></div>
    <div class="stat"><span class="muted">Spent</span><strong>${money(t.spent)}</strong><span class="muted">${money(t.budgetTotal)} budgeted · ${pct(t.spent, t.budgetTotal)}% used</span></div>
    <div class="stat highlight"><span class="muted">Saved</span><strong class="pos">${money(t.saved)}</strong><span class="muted">${savingsRate}% of income · goal: 20%</span></div>
    <div class="stat"><span class="muted">Budget left</span><strong>${money(t.remaining)}</strong><span class="muted">Across 8 categories</span></div>
  </section>

  <section class="grid-2">
    <div class="card">
      <div class="card-head"><h2>Where the money went</h2><a href="#/budgets">Budgets →</a></div>
      <div class="donut-wrap">${donutSVG(spent)}
        <ul class="legend">${CATEGORIES.map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.label}<b>${money(spent[c.id])}</b></li>`).join("")}</ul>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h2>Spending vs budget</h2><a href="#/budgets">Edit budgets →</a></div>
      ${barRows(state)}
    </div>
  </section>

  <section class="grid-2">
    <div class="card">
      <div class="card-head"><h2>Upcoming bills</h2><a href="#/bills">All bills →</a></div>
      ${upcoming.length ? `<ul class="bill-list">${upcoming.slice(0, 4).map((b) => `<li><div><strong>${esc(b.name)}</strong><span class="muted">Due ${fmtDate(b.due)}</span></div><b>${money(b.amount)}</b></li>`).join("")}</ul>
      <p class="muted">${upcoming.length} unpaid · ${money(upcoming.reduce((s, b) => s + b.amount, 0))} still to pay this month</p>`
      : `<p>All bills are paid. Well done — nothing is due.</p>`}
    </div>
    <div class="card">
      <div class="card-head"><h2>Quick add</h2><span class="muted">Adds to transactions</span></div>
      <form id="quick-add" class="form">
        <label>Description<input name="desc" required maxlength="80" placeholder="e.g. GreenMart — weekly shop"></label>
        <div class="form-row">
          <label>Amount ($)<input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
          <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}</select></label>
        </div>
        <button class="btn primary" type="submit">Add expense</button>
        <p class="form-note" id="quick-add-note" role="status"></p>
      </form>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h2>Recent transactions</h2><a href="#/transactions">All ${state.transactions.length} transactions →</a></div>
    <div class="table-wrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead>
    <tbody>${recent.map((t) => txRow(t, false)).join("")}</tbody></table></div>
  </section>`;
}

export function viewTransactions(state, filter) {
  let list = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  if (filter.q) { const q = filter.q.toLowerCase(); list = list.filter((t) => t.desc.toLowerCase().includes(q)); }
  if (filter.cat) list = list.filter((t) => t.category === filter.cat);
  if (filter.type) list = list.filter((t) => t.type === filter.type);
  const exp = list.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const inc = list.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  return `
  <h1>Transactions</h1>
  <p class="lede">${state.transactions.length} transactions in November. Showing <strong>${list.length}</strong> — expenses ${money(exp)}, income ${money(inc)}.</p>
  <section class="card">
    <form id="tx-filter" class="filter-bar">
      <label>Search<input name="q" type="search" value="${esc(filter.q || "")}" placeholder="Search description…"></label>
      <label>Category<select name="cat"><option value="">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${filter.cat === c.id ? "selected" : ""}>${c.label}</option>`).join("")}<option value="income" ${filter.cat === "income" ? "selected" : ""}>Income</option></select></label>
      <label>Type<select name="type"><option value="">All</option><option value="expense" ${filter.type === "expense" ? "selected" : ""}>Expenses</option><option value="income" ${filter.type === "income" ? "selected" : ""}>Income</option></select></label>
      <button class="btn" type="submit">Filter</button>
      <button class="btn ghost" type="button" id="export-csv">Export CSV</button>
    </form>
    <div class="table-wrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${list.length ? list.map((t) => txRow(t, true)).join("") : `<tr><td colspan="5" class="empty">No transactions match that search. Try clearing the filters.</td></tr>`}</tbody></table></div>
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form">
      <div class="form-row">
        <label>Description<input name="desc" required maxlength="80" placeholder="What was it for?"></label>
        <label>Date<input name="date" type="date" value="2026-11-28" required></label>
      </div>
      <div class="form-row">
        <label>Amount ($)<input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
        <label>Type<select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
        <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}<option value="income">Income</option></select></label>
      </div>
      <button class="btn primary" type="submit">Add transaction</button>
      <p class="form-note" id="add-tx-note" role="status"></p>
    </form>
    <p class="muted">Everything you add is saved in this browser and updates the dashboard, budgets and reports straight away.</p>
  </section>`;
}

export function viewBudgets(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  return `
  <h1>Budgets</h1>
  <p class="lede">November budgets total <strong>${money(t.budgetTotal)}</strong>. You&rsquo;ve spent <strong>${money(t.spent)}</strong> — <strong>${money(t.remaining)}</strong> left, ${pct(t.spent, t.budgetTotal)}% used.</p>
  <div class="budget-grid">
  ${CATEGORIES.map((c) => {
    const v = spent[c.id], b = state.budgets[c.id], p = pct(v, b), over = v > b;
    return `<article class="card budget-card">
      <div class="card-head"><h2><span class="dot" style="background:${c.color}"></span>${c.label}</h2><span class="badge ${over ? "over" : "ok"}">${over ? "Over by " + money(v - b) : money(b - v) + " left"}</span></div>
      <p class="big">${money(v)} <span class="muted">of ${money(b)}</span></p>
      <div class="progress"><div class="progress-fill ${over ? "over" : ""}" style="width:${Math.min(100, p)}%;background:${over ? "#c25e4b" : c.color}"></div></div>
      <p class="muted">${p}% of budget used</p>
      <form class="budget-edit" data-budget="${c.id}">
        <label>Monthly budget $<input type="number" name="amount" min="0" step="1" value="${b}" aria-label="${c.label} budget"></label>
        <button class="btn small" type="submit">Save</button>
      </form>
    </article>`;
  }).join("")}
  </div>
  <section class="card tip">
    <h2>How the Alvarez family budgets</h2>
    <p>Housing is the biggest slice at ${money(state.budgets.housing)} — rent plus insurance. Groceries are capped at ${money(state.budgets.groceries)} with one big weekly shop, and the fun budget of ${money(state.budgets.fun)} is protected: if dining runs over, fun doesn&rsquo;t pay for it. Edit any amount above and the dashboard, reports and totals update immediately.</p>
  </section>`;
}

export function viewGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede"><strong>${money(totalSaved)}</strong> saved toward <strong>${money(totalTarget)}</strong> of goals — ${pct(totalSaved, totalTarget)}% of the way there. November&rsquo;s saving of <strong>${money(totals(state).saved)}</strong> is split across these goals at the end of the month.</p>
  <div class="goal-grid">
  ${state.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return `<article class="card goal-card">
      <h2>${esc(g.name)}</h2>
      <p class="muted">${esc(g.note)}</p>
      <p class="big">${money(g.saved)} <span class="muted">of ${money(g.target)}</span></p>
      <div class="progress"><div class="progress-fill" style="width:${Math.min(100, p)}%"></div></div>
      <p><strong>${p}% funded</strong> · ${money(g.target - g.saved)} to go</p>
      <form class="goal-add" data-goal="${g.id}">
        <label>Add $<input type="number" name="amount" min="1" step="1" value="100" aria-label="Amount to add to ${esc(g.name)}"></label>
        <button class="btn small primary" type="submit">Add money</button>
      </form>
    </article>`;
  }).join("")}
  </div>`;
}

function trendSVG() {
  const max = 7500, W = 640, H = 260, base = 220, bw = 34, gap = 26;
  const bars = TREND.map((m, i) => {
    const x = 30 + i * (bw * 2 + gap);
    const ih = (m.income / max) * 180, sh = (m.spent / max) * 180;
    return `<rect x="${x}" y="${base - ih}" width="${bw}" height="${ih}" rx="4" fill="#2e7d5b"><title>${m.month} income ${money(m.income)}</title></rect>
    <rect x="${x + bw + 4}" y="${base - sh}" width="${bw}" height="${sh}" rx="4" fill="#c98a2b"><title>${m.month} spent ${money(m.spent)}</title></rect>
    <text x="${x + bw}" y="${base + 20}" text-anchor="middle" class="chart-label">${m.month}</text>
    <text x="${x + bw}" y="${base - sh - 6}" text-anchor="middle" class="chart-val">${money0(m.spent)}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Income and spending, June to November 2026">
    <line x1="20" y1="${base}" x2="${W - 10}" y2="${base}" stroke="#d8cfc0" stroke-width="1" />${bars}
  </svg>
  <p class="legend-line"><span class="dot" style="background:#2e7d5b"></span>Income <span class="dot" style="background:#c98a2b"></span>Spent</p>`;
}

export function viewReports(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const needs = spent.housing + spent.groceries + spent.transport + spent.utilities + spent.health;
  const wants = spent.dining + spent.fun + spent.kids;
  const avgDaily = t.spent / 28;
  const top = [...CATEGORIES].sort((a, b) => spent[b.id] - spent[a.id])[0];
  const best = TREND.reduce((a, m) => (m.income - m.spent > a.income - a.spent ? m : a), TREND[0]);
  const avgSaved = TREND.reduce((s, m) => s + (m.income - m.spent), 0) / TREND.length;
  const rows = [
    ["Needs — housing, groceries, transport, utilities, health", needs, 50],
    ["Wants — dining, fun, kids", wants, 30],
    ["Savings", t.saved, 20],
  ];
  return `
  <h1>Reports</h1>
  <p class="lede">Six months of the Alvarez household, June to November 2026. Average saving over the period: <strong>${money(avgSaved)}</strong> a month.</p>
  <section class="card">
    <div class="card-head"><h2>Income vs spending — last 6 months</h2><span class="muted">Best saving month: ${best.month} (${money(best.income - best.spent)})</span></div>
    ${trendSVG()}
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>The 50 / 30 / 20 rule</h2>
      <p class="muted">How November&rsquo;s ${money(t.income)} of income actually split, against the classic targets.</p>
      ${rows.map(([label, val, target]) => `<div class="split-row"><div><strong>${label}</strong><span class="muted"> · target ${target}%</span></div><b>${money(val)} · ${pct(val, t.income)}%</b></div>
      <div class="progress"><div class="progress-fill" style="width:${pct(val, t.income)}%"></div></div>`).join("")}
      <p>Savings are running at <strong>${pct(t.saved, t.income)}%</strong> — well above the 20% target, because wants stayed low this month.</p>
    </div>
    <div class="card">
      <h2>What the numbers say</h2>
      <ul class="insights">
        <li><strong>Biggest cost: ${top.label}.</strong> ${money(spent[top.id])} in November — ${pct(spent[top.id], t.spent)}% of all spending. Rent is fixed, so the lever is elsewhere.</li>
        <li><strong>Groceries are under budget.</strong> ${money(spent.groceries)} of ${money(state.budgets.groceries)} — ${money(state.budgets.groceries - spent.groceries)} spare, thanks to the big Costco shop on 15 November.</li>
        <li><strong>Average day: ${money(avgDaily)}.</strong> That is ${money(avgDaily * 30)} a month at the current pace — inside the ${money(t.budgetTotal)} budget.</li>
        <li><strong>August was the dearest month.</strong> ${money(4360)} spent, the only month over ${money(4200)} — a summer trip pushed it up, and September pulled straight back.</li>
        <li><strong>Emergency fund is ${pct(state.goals[0].saved, state.goals[0].target)}% funded.</strong> At November&rsquo;s saving rate it reaches its ${money(state.goals[0].target)} target in about ${Math.ceil((state.goals[0].target - state.goals[0].saved) / Math.max(1, t.saved))} more months of saving like this.</li>
      </ul>
    </div>
  </section>`;
}

export function viewBills(state) {
  const paid = state.bills.filter((b) => b.paid);
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due));
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  return `
  <h1>Bills</h1>
  <p class="lede"><strong>${paid.length} of ${state.bills.length} bills paid</strong> — ${money(paidTotal)} paid, <strong>${money(unpaidTotal)}</strong> still to pay.</p>
  <section class="cards">
    <div class="stat"><span class="muted">Paid this month</span><strong class="pos">${money(paidTotal)}</strong><span class="muted">${paid.length} bills</span></div>
    <div class="stat highlight"><span class="muted">Still to pay</span><strong>${money(unpaidTotal)}</strong><span class="muted">${unpaid.length} bills</span></div>
    <div class="stat"><span class="muted">Biggest upcoming</span><strong>${unpaid.length ? money(Math.max(...unpaid.map((b) => b.amount))) : "$0.00"}</strong><span class="muted">${unpaid.length ? esc(unpaid.reduce((a, b) => (b.amount > a.amount ? b : a)).name) : "—"}</span></div>
  </section>
  <section class="card">
    <h2>All recurring bills</h2>
    <ul class="bill-list big">
      ${[...state.bills].sort((a, b) => a.due.localeCompare(b.due)).map((b) => `<li>
        <label class="bill-check"><input type="checkbox" data-bill="${b.id}" ${b.paid ? "checked" : ""}> <span class="check-label">${b.paid ? "Paid" : "Mark paid"}</span></label>
        <div class="bill-main"><strong>${esc(b.name)}</strong><span class="muted">${catLabel(b.category)} · due ${fmtDate(b.due)}</span></div>
        <b>${money(b.amount)}</b>
        <span class="badge ${b.paid ? "ok" : "due"}">${b.paid ? "Paid" : "Due"}</span>
      </li>`).join("")}
    </ul>
    <p class="muted">Tick a bill to mark it paid — the totals above and the dashboard&rsquo;s upcoming list update straight away. Untick it to put it back.</p>
  </section>`;
}
