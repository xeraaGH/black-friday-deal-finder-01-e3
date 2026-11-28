// HTML for the list page and the deal detail page. Every value from the data is escaped
// before it goes into the page, so a store or product name can never break the markup.

import { CHECKED_LABEL, comparisons } from "./data.js";
import { VERDICT_LABEL, discountOf } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString("en-US")}`;

// Which cross-store comparison belongs to which deal, by deal id.
const COMPARE_FOR = {
  "airpods-pro-3": 0,
  "airpods-max-2": 1,
  "beats-solo-4": 2,
  "beats-studio-buds-plus": 3,
  "switch-2-mario-kart-bundle": 4,
  "sonos-arc-ultra": 5,
  "lg-c6-65": 6,
  "dell-xps-13-2026": 7,
};

export function verdictBadge(d) {
  return `<span class="badge badge-${d.verdict}">${escape(VERDICT_LABEL[d.verdict])}</span>`;
}

export function dealCard(d) {
  const pct = discountOf(d);
  const save = d.was - d.price;
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <em>−${pct}% · save ${usd(save)}</em></p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="meta">Checked ${escape(CHECKED_LABEL)}</p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" rel="noopener" target="_blank">Shop at ${escape(d.store)} ↗</a>
  <a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

function compareRows(c) {
  return c.rows
    .map(
      (r) =>
        `<tr><td>${escape(r.store)}</td><td class="num">${usd(r.price)}</td><td><a href="${escape(r.url)}" rel="noopener" target="_blank">View ↗</a></td></tr>`,
    )
    .join("");
}

export function compareCard(c) {
  return `<article class="compare-card">
  <h3>${escape(c.product)}</h3>
  <table><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>${compareRows(c)}</tbody></table>
  <p class="cheapest">Cheapest: <strong>${escape(c.cheapest)}</strong></p>
  <p class="note">${escape(c.note)}</p>
</article>`;
}

export function compareSection() {
  return `<section class="compare">
  <h2>Same product, compared across stores</h2>
  <p class="section-note">Eight headline products, priced at two or more stores this morning. A tie means no store wins on price — buy where delivery is fastest.</p>
  <div class="compare-grid">${comparisons.map(compareCard).join("")}</div>
</section>`;
}

export function listPage(deals, shown, state, categories, stores) {
  const trueLow = deals.filter((d) => d.verdict === "true-low").length;
  const totalSave = deals.reduce((s, d) => s + (d.was - d.price), 0);
  const catOptions = categories
    .map((c) => `<option value="${escape(c)}"${state.category === c ? " selected" : ""}>${escape(c)}</option>`)
    .join("");
  const storeOptions = stores
    .map((s) => `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${escape(s)}</option>`)
    .join("");
  const chips = categories
    .map(
      (c) =>
        `<button type="button" class="chip${state.category === c ? " active" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`,
    )
    .join("");
  return `<section class="hero">
  <p class="kicker">Black Friday · Saturday 28 November 2026</p>
  <h1>True-Low Saturday</h1>
  <p class="lede">124 deals checked this morning — every price read from a deals roundup or store page that names the store, with an honest verdict on whether each one is really a deal.</p>
  <dl class="stats">
    <div><dt>Deals</dt><dd>${deals.length}</dd></div>
    <div><dt>True lows</dt><dd>${trueLow}</dd></div>
    <div><dt>Stores</dt><dd>${stores.length}</dd></div>
    <div><dt>Categories</dt><dd>${categories.length}</dd></div>
    <div><dt>Total savings</dt><dd>${usd(totalSave)}</dd></div>
  </dl>
  <p class="sweep">Swept ${escape(CHECKED_LABEL)} · prices move fast on Black Friday, so check the store before you buy.</p>
</section>
<section class="filters" aria-label="Search and filter deals">
  <div class="filter-row">
    <label class="search-label">Search <input id="q" type="search" placeholder="Try “AirPods”, “OLED” or “LEGO”…" value="${escape(state.query)}"></label>
    <label>Category <select id="f-cat"><option value="all">All categories</option>${catOptions}</select></label>
    <label>Store <select id="f-store"><option value="all">All stores</option>${storeOptions}</select></label>
    <label>Verdict <select id="f-verdict"><option value="all">Any verdict</option><option value="true-low"${state.verdict === "true-low" ? " selected" : ""}>True low</option><option value="strong"${state.verdict === "strong" ? " selected" : ""}>Strong deal</option><option value="routine"${state.verdict === "routine" ? " selected" : ""}>Routine sale</option></select></label>
    <label>Sort <select id="f-sort"><option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option><option value="true-low"${state.sort === "true-low" ? " selected" : ""}>True lows first</option><option value="price-asc"${state.sort === "price-asc" ? " selected" : ""}>Lowest price</option><option value="price-desc"${state.sort === "price-desc" ? " selected" : ""}>Highest price</option><option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest saving</option></select></label>
    <label class="toggle"><input id="f-truelow" type="checkbox"${state.trueLowOnly ? " checked" : ""}> True lows only</label>
  </div>
  <div class="chips"><button type="button" class="chip${state.category === "all" ? " active" : ""}" data-cat="all">All</button>${chips}</div>
</section>
<p class="count" id="count">Showing ${shown.length} of ${deals.length} deals</p>
<section class="grid" id="grid">${shown.map(dealCard).join("") || '<p class="empty">No deal matches those filters. Try clearing the search or a filter.</p>'}</section>
${compareSection()}
<p class="how"><strong>How a verdict is decided:</strong> <b>True low</b> means the lowest price ever tracked, or the best in 12 months. <b>Strong deal</b> means a genuinely good discount on a real usual price. <b>Routine sale</b> means a small cut, or a price that only matches an earlier one — the evidence note on each card says which. Every deal lists where its price was read.</p>`;
}

export function detailPage(d) {
  const pct = discountOf(d);
  const save = d.was - d.price;
  const c = COMPARE_FOR[d.id] !== undefined ? comparisons[COMPARE_FOR[d.id]] : null;
  const compareHtml = c
    ? `<section class="detail-compare"><h2>Compared across stores</h2><table><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>${compareRows(c)}</tbody></table><p class="cheapest">Cheapest: <strong>${escape(c.cheapest)}</strong></p><p class="note">${escape(c.note)}</p></section>`
    : "";
  return `<p class="back"><a href="#/">&larr; All ${escape(d.category)} deals</a></p>
<article class="detail">
  <div class="card-top"><span class="cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h1>${escape(d.title)}</h1>
  <p class="store big">${escape(d.store)}</p>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <em>−${pct}% · you save ${usd(save)}</em></p>
  <dl class="facts">
    <div><dt>Verdict</dt><dd><strong>${escape(VERDICT_LABEL[d.verdict])}</strong> — ${escape(d.evidence)}</dd></div>
    <div><dt>Checked</dt><dd>${escape(CHECKED_LABEL)}</dd></div>
    <div><dt>Where the price was read</dt><dd>${escape(d.source)}</dd></div>
  </dl>
  <p class="actions"><a class="btn" href="${escape(d.url)}" rel="noopener" target="_blank">Shop at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices move fast on Black Friday — the store's page is the final word. If the price has changed, the deal is gone.</p>
</article>
${compareHtml}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
