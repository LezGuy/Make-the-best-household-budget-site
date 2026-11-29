// HomeLedger — seeded data for the Alvarez household, November 2026.
// Every figure below reconciles: income $6,850.00, spending $4,012.00,
// saved $2,838.00. Category spending sums exactly to the transaction list.
export const HOUSEHOLD = {
  name: "Alvarez household",
  members: "Maya & Daniel Alvarez, Sofia (9) and Leo (6)",
  month: "November 2026",
  asOf: "28 November 2026",
  currency: "USD",
};

export const CATEGORIES = [
  { id: "housing",    label: "Housing",    color: "#1e4d3b", budget: 1850 },
  { id: "groceries",  label: "Groceries",  color: "#2e7d5b", budget: 720 },
  { id: "transport",  label: "Transport",  color: "#c98a2b", budget: 420 },
  { id: "utilities",  label: "Utilities",  color: "#4a7fa5", budget: 310 },
  { id: "dining",     label: "Dining out", color: "#c25e4b", budget: 280 },
  { id: "kids",       label: "Kids",       color: "#7a5ea8", budget: 350 },
  { id: "fun",        label: "Fun & leisure", color: "#d17a9e", budget: 220 },
  { id: "health",     label: "Health",     color: "#5b8c8a", budget: 180 },
];

export const SEED_TRANSACTIONS = [
  // income — $6,850.00
  { id: "t01", date: "2026-11-01", desc: "Maya Alvarez — salary, Northside Clinic", category: "income", type: "income", amount: 4200.00 },
  { id: "t02", date: "2026-11-15", desc: "Daniel Alvarez — salary, Riverbend Logistics", category: "income", type: "income", amount: 2450.00 },
  { id: "t03", date: "2026-11-20", desc: "Interest — HomeLedger savings account", category: "income", type: "income", amount: 200.00 },
  // housing — $1,850.00
  { id: "t04", date: "2026-11-01", desc: "Monthly rent — 14 Maple Court", category: "housing", type: "expense", amount: 1750.00 },
  { id: "t05", date: "2026-11-03", desc: "Home insurance — Maple Mutual", category: "housing", type: "expense", amount: 100.00 },
  // groceries — $648.00
  { id: "t06", date: "2026-11-02", desc: "GreenMart — weekly shop", category: "groceries", type: "expense", amount: 142.60 },
  { id: "t07", date: "2026-11-07", desc: "GreenMart — weekly shop", category: "groceries", type: "expense", amount: 118.45 },
  { id: "t08", date: "2026-11-12", desc: "Saturday farmers market", category: "groceries", type: "expense", amount: 64.20 },
  { id: "t09", date: "2026-11-15", desc: "Costco — pantry & household", category: "groceries", type: "expense", amount: 186.90 },
  { id: "t10", date: "2026-11-19", desc: "GreenMart — weekly shop", category: "groceries", type: "expense", amount: 96.30 },
  { id: "t11", date: "2026-11-24", desc: "GreenMart — top-up shop", category: "groceries", type: "expense", amount: 39.55 },
  // transport — $386.00
  { id: "t12", date: "2026-11-04", desc: "Fuel — Shell, Route 9", category: "transport", type: "expense", amount: 48.20 },
  { id: "t13", date: "2026-11-09", desc: "Metro passes — Maya & Daniel", category: "transport", type: "expense", amount: 96.00 },
  { id: "t14", date: "2026-11-11", desc: "Toll — Harbor Bridge", category: "transport", type: "expense", amount: 80.00 },
  { id: "t15", date: "2026-11-14", desc: "Fuel — Shell, Route 9", category: "transport", type: "expense", amount: 52.40 },
  { id: "t16", date: "2026-11-18", desc: "Ride share — airport run", category: "transport", type: "expense", amount: 28.75 },
  { id: "t17", date: "2026-11-22", desc: "Fuel — Shell, Route 9", category: "transport", type: "expense", amount: 46.10 },
  { id: "t18", date: "2026-11-26", desc: "City parking — downtown", category: "transport", type: "expense", amount: 34.55 },
  // utilities — $274.00
  { id: "t19", date: "2026-11-05", desc: "Electricity — City Power", category: "utilities", type: "expense", amount: 132.40 },
  { id: "t20", date: "2026-11-10", desc: "Water — City Water", category: "utilities", type: "expense", amount: 48.90 },
  { id: "t21", date: "2026-11-15", desc: "Internet — FiberLink 500", category: "utilities", type: "expense", amount: 69.99 },
  { id: "t22", date: "2026-11-20", desc: "Trash & recycling — City Services", category: "utilities", type: "expense", amount: 22.71 },
  // dining — $241.00
  { id: "t23", date: "2026-11-06", desc: "Thai Kitchen — family dinner", category: "dining", type: "expense", amount: 42.80 },
  { id: "t24", date: "2026-11-13", desc: "Mario's Pizza — Friday night", category: "dining", type: "expense", amount: 36.50 },
  { id: "t25", date: "2026-11-16", desc: "Corner Coffee — Maya & Daniel", category: "dining", type: "expense", amount: 18.25 },
  { id: "t26", date: "2026-11-21", desc: "Sushi Bar Hana — date night", category: "dining", type: "expense", amount: 68.90 },
  { id: "t27", date: "2026-11-25", desc: "Maple Bakery — pastries", category: "dining", type: "expense", amount: 24.75 },
  { id: "t28", date: "2026-11-28", desc: "Taco truck — lunch with Sofia", category: "dining", type: "expense", amount: 49.80 },
  // kids — $312.00
  { id: "t29", date: "2026-11-05", desc: "School lunches — Sofia & Leo", category: "kids", type: "expense", amount: 45.00 },
  { id: "t30", date: "2026-11-08", desc: "Soccer club fees — Sofia", category: "kids", type: "expense", amount: 85.00 },
  { id: "t31", date: "2026-11-14", desc: "Bookshop — reading books", category: "kids", type: "expense", amount: 62.40 },
  { id: "t32", date: "2026-11-20", desc: "Swim lessons — Leo", category: "kids", type: "expense", amount: 75.00 },
  { id: "t33", date: "2026-11-23", desc: "Toy shop — Leo's birthday gift", category: "kids", type: "expense", amount: 44.60 },
  // fun — $148.00
  { id: "t34", date: "2026-11-07", desc: "Cinema — family movie night", category: "fun", type: "expense", amount: 38.50 },
  { id: "t35", date: "2026-11-15", desc: "Streaming — StreamBox monthly", category: "fun", type: "expense", amount: 15.99 },
  { id: "t36", date: "2026-11-22", desc: "Concert tickets — Riverside Hall", category: "fun", type: "expense", amount: 68.00 },
  { id: "t37", date: "2026-11-29", desc: "Board game — Game Night shop", category: "fun", type: "expense", amount: 25.51 },
  // health — $153.00
  { id: "t38", date: "2026-11-10", desc: "Pharmacy — prescriptions", category: "health", type: "expense", amount: 32.40 },
  { id: "t39", date: "2026-11-17", desc: "Dentist — check-up copay", category: "health", type: "expense", amount: 45.00 },
  { id: "t40", date: "2026-11-24", desc: "Gym — Riverside Fitness", category: "health", type: "expense", amount: 75.60 },
];

export const SEED_BILLS = [
  { id: "b01", name: "Rent — 14 Maple Court", category: "housing", amount: 1750.00, due: "2026-11-01", paid: true },
  { id: "b02", name: "Home insurance — Maple Mutual", category: "housing", amount: 100.00, due: "2026-11-03", paid: true },
  { id: "b03", name: "Electricity — City Power", category: "utilities", amount: 132.40, due: "2026-11-12", paid: true },
  { id: "b04", name: "Internet — FiberLink 500", category: "utilities", amount: 69.99, due: "2026-11-15", paid: true },
  { id: "b05", name: "Streaming — StreamBox", category: "fun", amount: 15.99, due: "2026-11-15", paid: true },
  { id: "b06", name: "Water — City Water", category: "utilities", amount: 48.90, due: "2026-11-18", paid: true },
  { id: "b07", name: "Gym — Riverside Fitness", category: "health", amount: 75.60, due: "2026-11-24", paid: true },
  { id: "b08", name: "Metro passes — Maya & Daniel", category: "transport", amount: 96.00, due: "2026-11-09", paid: true },
  { id: "b09", name: "Credit card — November statement", category: "housing", amount: 320.00, due: "2026-11-28", paid: false },
  { id: "b10", name: "Phone plan — Family Mobile", category: "utilities", amount: 58.00, due: "2026-11-29", paid: false },
  { id: "b11", name: "Rent — December", category: "housing", amount: 1750.00, due: "2026-12-01", paid: false },
];

export const SEED_GOALS = [
  { id: "g01", name: "Emergency fund", note: "Six months of essentials, kept in a separate savings account.", target: 12000, saved: 8400 },
  { id: "g02", name: "Family holiday", note: "A week by the coast next summer — flights, stay and spending money.", target: 3500, saved: 2180 },
  { id: "g03", name: "New car", note: "Replace the 2014 hatchback with a reliable family car.", target: 15000, saved: 5200 },
  { id: "g04", name: "Home repairs", note: "Fix the roof and repaint the kitchen before winter.", target: 6000, saved: 1450 },
];

// Six-month trend, June–November 2026 (income is steady; August had a small bonus).
export const TREND = [
  { month: "Jun", income: 6850, spent: 3980 },
  { month: "Jul", income: 6850, spent: 4120 },
  { month: "Aug", income: 7010, spent: 4360 },
  { month: "Sep", income: 6850, spent: 3895 },
  { month: "Oct", income: 6850, spent: 4050 },
  { month: "Nov", income: 6850, spent: 4012 },
];

const KEY = "homeledger-v1";

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.transactions) && Array.isArray(s.bills) && Array.isArray(s.goals) && s.budgets) return s;
    }
  } catch { /* fall through to seed */ }
  return seedState();
}

export function seedState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
}

export function resetState() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  return seedState();
}

export const money = (n) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const money0 = (n) => "$" + Math.round(Number(n)).toLocaleString("en-US");
export const catOf = (id) => CATEGORIES.find((c) => c.id === id);
export const catLabel = (id) => (id === "income" ? "Income" : (catOf(id)?.label ?? id));
export const catColor = (id) => catOf(id)?.color ?? "#888888";

export function totals(state) {
  const income = state.transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const spent = state.transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const budgetTotal = Object.values(state.budgets).reduce((s, v) => s + Number(v), 0);
  return { income, spent, saved: income - spent, budgetTotal, remaining: budgetTotal - spent };
}

export function spentByCategory(state) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transactions) {
    if (t.type === "expense" && out[t.category] !== undefined) out[t.category] += t.amount;
  }
  return out;
}

export function fmtDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
