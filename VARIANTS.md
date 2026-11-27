# Design directions — Price Tape

Eight genuinely different directions were sketched before any code was written. The first three are the ones every deal site already uses, so they were banned outright.

## The eight directions

1. **The plain table.** One long sortable table, store logos, red sale tags. (BANNED — first idea; every price-comparison site looks like this.)
2. **The store clone.** A fake storefront with hero banners and “trending now” carousels. (BANNED — first idea; copies other sites' brands and buries the evidence.)
3. **The leaderboard.** Ranked top-10 list, one winner per category, the rest as footnotes. (BANNED — first idea; hides most deals and invents a ranking the evidence cannot support.)
4. **The receipt tape.** A till-receipt identity: cream paper, black rules, stamped verdicts, every figure printed like a line on a receipt. Evidence as the fine print.
5. **The courtroom.** Each deal presented as evidence: exhibit number, source, cross-examination notes, verdict delivered like a ruling.
6. **The weather map.** Deals as a forecast: “price fronts” moving across categories, storm warnings for inflated usual prices.
7. **The ledger.** Double-entry bookkeeping: every deal as a debit/credit pair, savings totalled like a balance sheet, honest accounting as the theme.
8. **The market stall.** A noisy bazaar: hand-painted signs, chalk prices, a stallholder's patter per deal, haggling notes.

Stolen details, as the brief requires: from cooking, the receipt tape's “taste before you trust it” fine print; from weather, the storm-warning idea that became the INFLATED verdict label kept in reserve; from carpentry, “measure twice” — the discount is always computed from the two prices, never copied from a headline.

## Three finished candidates, compared pairwise

**A. Receipt tape (built).** Cream paper, serif display type, stamp verdicts, evidence on every card, comparison table below the grid.

**B. Courtroom.** Same data, but each card framed as an exhibit with a case number and a “ruling” verdict. Strong on evidence, but the legal framing made ordinary shoppers slow down: the verdict badge read as a warning, and the comparison table felt like a separate document.

**C. Ledger.** Savings totalled at the top like a balance sheet, deals in ruled rows. Excellent at totals, poor at scanning: prices in rows blurred together at phone width, and the verdict lost its stamp-like punch.

Pairwise, against the bounty criteria:

- **A vs B, criterion 1 (working finder shown in screenshots):** A wins. The receipt layout puts price, discount and verdict in one glance; B's exhibit framing pushed the price below the fold of each card.
- **A vs C, criterion 3 (usefulness):** A wins. Cards sort and filter identically, but A's comparison table sits in the same visual language as the cards, while C's rows made cross-store comparison look like accounting homework.
- **B vs C, criterion 4 (ease of use and look):** B wins on originality of voice, C wins on speed of scanning — a split that confirms neither beats A, which takes B's evidence-first stance and C's scannability.
- **Criterion 5 (speed and structure)** is a tie across all three: same split files, same vanilla code, same first load. A was chosen on criteria 1–4, not on size.

## What survived into the build

The receipt-tape identity, the stamp verdicts, the evidence paragraph and check-time line on every card, and the INFLATED label kept in the code even though no deal earns it — so a weak deal cannot hide behind a missing label. The worst version (a single page shouting “BEST DEALS!!!” with percentages copied from headlines) and its opposite (a page that refuses to call anything a deal at all) were both written first and kept in view while drafting; the build sits between them: willing to say NEW LOW, but only four times, and only where a source says so.
