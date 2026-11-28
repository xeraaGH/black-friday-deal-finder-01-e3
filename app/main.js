// The deal finder app: hash routing, filter state, and rendering.
//
//   #/            the list, with search, filters and sorting
//   #/deal/<id>   one deal, with its cross-store comparison where one exists
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { CHECKED_LABEL, deals } from "./data.js";
import { applyFilters, defaultState, distinct } from "./filters.js";
import { dealCard, detailPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");
const state = defaultState();
const categories = distinct(deals, "category");
const stores = distinct(deals, "store");

function renderList() {
  const shown = applyFilters(deals, state);
  app.innerHTML = listPage(deals, shown, state, categories, stores);
  wireFilters();
  document.title = "True-Low Saturday — Black Friday Deal Finder";
}

function wireFilters() {
  const q = document.getElementById("q");
  const cat = document.getElementById("f-cat");
  const store = document.getElementById("f-store");
  const verdict = document.getElementById("f-verdict");
  const sort = document.getElementById("f-sort");
  const tl = document.getElementById("f-truelow");
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");

  // Re-render just the grid and the count, so typing in the search box never loses focus.
  const refreshGrid = () => {
    const shown = applyFilters(deals, state);
    grid.innerHTML = shown.map(dealCard).join("") || '<p class="empty">No deal matches those filters. Try clearing the search or a filter.</p>';
    count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  };

  q.addEventListener("input", () => {
    state.query = q.value;
    refreshGrid();
  });
  const reRender = (fn) => () => {
    fn();
    renderList();
  };
  cat.addEventListener("change", reRender(() => {
    state.category = cat.value;
  }));
  store.addEventListener("change", reRender(() => {
    state.store = store.value;
  }));
  verdict.addEventListener("change", reRender(() => {
    state.verdict = verdict.value;
  }));
  sort.addEventListener("change", reRender(() => {
    state.sort = sort.value;
  }));
  tl.addEventListener("change", reRender(() => {
    state.trueLowOnly = tl.checked;
  }));
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.cat;
      renderList();
    });
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | True-Low Saturday`;
    app.innerHTML = found ? detailPage(found) : missingPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();

// A one-line summary for anyone opening the console: the sweep, not the code.
console.log(`True-Low Saturday: ${deals.length} Black Friday deals, checked ${CHECKED_LABEL}.`);
