// Filtering and sorting for the deal finder. Pure functions over the deal list: the list
// page keeps one filter state object and re-renders through applyFilters whenever it changes.

export const VERDICTS = ["true-low", "strong", "routine"];

export const VERDICT_LABEL = {
  "true-low": "True low",
  strong: "Strong deal",
  routine: "Routine sale",
};

export function defaultState() {
  return { query: "", category: "all", store: "all", verdict: "all", trueLowOnly: false, sort: "discount" };
}

// A deal passes when it matches every active filter. The query matches title, store and
// category; the true-low toggle is a shortcut for verdict === "true-low".
export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (state.trueLowOnly && d.verdict !== "true-low") return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  return sortDeals(shown, state.sort);
}

export function discountOf(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function sortDeals(list, sort) {
  const copy = [...list];
  if (sort === "discount") return copy.sort((a, b) => discountOf(b) - discountOf(a) || a.price - b.price);
  if (sort === "price-asc") return copy.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return copy.sort((a, b) => b.price - a.price);
  if (sort === "saving") return copy.sort((a, b) => b.was - b.price - (a.was - a.price));
  // "true-low": true lows first, then the biggest discounts.
  const rank = (d) => (d.verdict === "true-low" ? 0 : d.verdict === "strong" ? 1 : 2);
  return copy.sort((a, b) => rank(a) - rank(b) || discountOf(b) - discountOf(a));
}

// Distinct values for the filter controls, in first-seen order.
export function distinct(deals, key) {
  const seen = [];
  for (const d of deals) if (!seen.includes(d[key])) seen.push(d[key]);
  return seen;
}
