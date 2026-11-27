// Filtering and sorting: pure functions over the deal list, no DOM here.

export function discountPercent(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function saving(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function filterDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (state.verdict !== "All" && deal.verdict !== state.verdict) return false;
    if (state.minDiscount > 0 && discountPercent(deal) < state.minDiscount) return false;
    if (q) {
      const hay = `${deal.name} ${deal.store} ${deal.category} ${deal.verdict}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, mode) {
  const list = [...deals];
  switch (mode) {
    case "discount":
      return list.sort((a, b) => discountPercent(b) - discountPercent(a) || a.sale - b.sale);
    case "saving":
      return list.sort((a, b) => saving(b) - saving(a));
    case "price-low":
      return list.sort((a, b) => a.sale - b.sale);
    case "price-high":
      return list.sort((a, b) => b.sale - a.sale);
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return list.sort((a, b) => discountPercent(b) - discountPercent(a) || a.sale - b.sale);
  }
}

export function comparisonGroups(deals) {
  const groups = new Map();
  for (const deal of deals) {
    if (!deal.compare) continue;
    if (!groups.has(deal.compare)) groups.set(deal.compare, []);
    groups.get(deal.compare).push(deal);
  }
  return [...groups.values()].filter((g) => g.length > 1);
}
