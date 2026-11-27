// Rendering: builds deal cards and the cross-store comparison table
// from data only. All text goes through textContent; links are set
// with the href property, never through HTML strings.

import { CHECKED, DEALS } from "./deals.js";
import { discountPercent, saving, comparisonGroups } from "./filters.js";

export function money(value) {
  return `$${value.toFixed(2)}`;
}

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function verdictClass(verdict) {
  return `verdict verdict-${verdict.toLowerCase().replace(" ", "-")}`;
}

export function renderCard(deal) {
  const card = el("article", null, "card");
  const head = el("div", null, "card-head");
  head.append(el("span", deal.category, "chip"), el("span", deal.store, "chip store"));
  card.append(head);
  card.append(el("h3", deal.name, "card-name"));
  const prices = el("div", null, "prices");
  prices.append(el("span", money(deal.sale), "sale"));
  prices.append(el("span", `was ${money(deal.usual)}`, "usual"));
  prices.append(el("span", `-${discountPercent(deal)}%`, "pct"));
  card.append(prices);
  card.append(el("p", `You save ${money(saving(deal))}.`, "save-line"));
  const badge = el("span", deal.verdict, verdictClass(deal.verdict));
  card.append(badge);
  card.append(el("p", deal.evidence, "evidence"));
  const meta = el("p", null, "meta");
  meta.append(el("span", `Checked ${CHECKED} · Source: ${deal.source}`));
  card.append(meta);
  card.append(el("p", deal.note, "note"));
  const link = el("a", `View at ${deal.store} →`, "deal-link");
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  card.append(link);
  return card;
}

export function renderGrid(container, deals) {
  container.replaceChildren();
  if (deals.length === 0) {
    container.append(el("p", "No deals match those filters. Clear the search or widen a filter.", "empty"));
    return;
  }
  for (const deal of deals) container.append(renderCard(deal));
}

export function renderStats(container, deals) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const cats = new Set(deals.map((d) => d.category)).size;
  const newLows = deals.filter((d) => d.verdict === "NEW LOW").length;
  container.replaceChildren();
  const items = [
    [`${deals.length}`, "deals checked"],
    [`${stores}`, "stores"],
    [`${cats}`, "categories"],
    [`${newLows}`, "new lows"],
  ];
  for (const [num, label] of items) {
    const box = el("div", null, "stat");
    box.append(el("strong", num), el("span", label));
    container.append(box);
  }
}

export function renderCompare(container) {
  container.replaceChildren();
  const groups = comparisonGroups(DEALS);
  for (const group of groups) {
    const sorted = [...group].sort((a, b) => a.sale - b.sale);
    const title = el("h3", `${sorted[0].name} — ${sorted.length} listings`, "compare-title");
    container.append(title);
    const table = el("table", null, "compare-table");
    const headRow = el("tr");
    for (const label of ["Store", "Sale price", "Usual price", "Discount", "Verdict", "Link"]) {
      headRow.append(el("th", label));
    }
    table.append(headRow);
    for (const deal of sorted) {
      const row = el("tr");
      row.append(el("td", deal.store));
      row.append(el("td", money(deal.sale)));
      row.append(el("td", money(deal.usual)));
      row.append(el("td", `-${discountPercent(deal)}% (save ${money(saving(deal))})`));
      const verdictCell = el("td");
      verdictCell.append(el("span", deal.verdict, verdictClass(deal.verdict)));
      row.append(verdictCell);
      const linkCell = el("td");
      const link = el("a", "View →");
      link.href = deal.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      linkCell.append(link);
      row.append(linkCell);
      table.append(row);
    }
    container.append(table);
    const best = sorted[0];
    container.append(
      el("p", `Cheapest: ${best.store} at ${money(best.sale)} (checked ${CHECKED}).`, "compare-best"),
    );
  }
}
