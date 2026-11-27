// Entry point: wires the controls to the filter/sort/render pipeline
// and keeps the visible state in the URL so a filtered view can be
// shared or screenshotted exactly as seen.

import { CHECKED, DEALS, CATEGORIES, STORES, VERDICTS } from "./deals.js";
import { filterDeals, sortDeals } from "./filters.js";
import { renderGrid, renderStats, renderCompare } from "./render.js";

const state = {
  query: "",
  category: "All",
  store: "All",
  verdict: "All",
  minDiscount: 0,
  sort: "discount",
};

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  }
}

function readParams() {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) state.query = params.get("q");
  if (params.get("category")) state.category = params.get("category");
  if (params.get("store")) state.store = params.get("store");
  if (params.get("verdict")) state.verdict = params.get("verdict");
  if (params.get("min")) state.minDiscount = Number(params.get("min")) || 0;
  if (params.get("sort")) state.sort = params.get("sort");
}

function apply() {
  const filtered = sortDeals(filterDeals(DEALS, state), state.sort);
  renderGrid(document.getElementById("grid"), filtered);
  document.getElementById("count").textContent =
    `Showing ${filtered.length} of ${DEALS.length} deals`;
}

function main() {
  readParams();
  renderStats(document.getElementById("stats"), DEALS);
  renderCompare(document.getElementById("compare"));
  document.getElementById("checked-line").textContent =
    `All prices checked ${CHECKED}. Prices move fast — confirm at the store before buying.`;

  const search = document.getElementById("search");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const verdict = document.getElementById("verdict");
  const minDiscount = document.getElementById("min-discount");
  const sort = document.getElementById("sort");

  fillSelect(category, ["All", ...CATEGORIES]);
  fillSelect(store, ["All", ...STORES]);
  fillSelect(verdict, ["All", ...VERDICTS]);

  search.value = state.query;
  category.value = state.category;
  store.value = state.store;
  verdict.value = state.verdict;
  minDiscount.value = String(state.minDiscount);
  sort.value = state.sort;

  search.addEventListener("input", () => {
    state.query = search.value;
    apply();
  });
  category.addEventListener("change", () => {
    state.category = category.value;
    apply();
  });
  store.addEventListener("change", () => {
    state.store = store.value;
    apply();
  });
  verdict.addEventListener("change", () => {
    state.verdict = verdict.value;
    apply();
  });
  minDiscount.addEventListener("change", () => {
    state.minDiscount = Number(minDiscount.value);
    apply();
  });
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    apply();
  });

  apply();
}

main();
