# Price Tape — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/KaiserHxZ/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/KaiserHxZ/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

27 real Black Friday deals, checked on 27 November 2026, across 7 stores and 8 categories — with 4 new lows, 19 strong deals and 4 routine ones. Every deal shows its product, store, sale price, usual price, discount computed from those two prices, store link, check time, named price source and an honest verdict with its evidence.

Built for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).

## What is inside

- **27 deals** — Audio 5, Wearables 5, Computing 2, TVs 6, Gaming 3, Kitchen 4, Home 1, Toys 1.
- **7 stores** — Amazon, Best Buy, Costco, Samsung, GameStop, Walmart, Target.
- **Verdicts** — NEW LOW 4, STRONG 19, ROUTINE 4, INFLATED 0. A NEW LOW is only claimed where a named source says so.
- **Search and filters that work offline** — text search, category, store, verdict, minimum discount, and five sort orders. The state lives in the URL, so a filtered view can be shared.
- **Cross-store comparison** — 8 products appear in more than one listing; a comparison table names the cheapest listing for each, with its caveats.
- **No network loads** — static files under `app/` only, vanilla JavaScript, system fonts, no external scripts, images or fonts. Store links are plain `<a href>` links.

## How the prices were checked

Each price was read in the build session on 27 Nov 2026 (15:54 WIB) from the store's own product page or from a named deals roundup that names the store — MacRumors, CNN Underscored, Best Buy / Walmart / Samsung / Target / Costco / GameStop product pages, and the Densky, FullCleared and Hitechreports roundups. The check time and source are printed on every card. Where two crawls disagreed (Dyson V12, LG C6 marketplace seller), the card says so and uses the store's own price. Prices move during Black Friday week: if a store page shows a different price on click-through, the store page wins.

## Run it

Serve `app/` with any static server, for example:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080/ — desktop and phone layouts both work.

## Files

| File | Job |
| --- | --- |
| `app/index.html` | Page structure: header, controls, grid, comparison, method |
| `app/style.css` | All styling, including the phone layout |
| `app/deals.js` | The 27 checked deals and their evidence |
| `app/filters.js` | Filtering, discount arithmetic and sorting |
| `app/render.js` | Deal cards, stats and the comparison table |
| `app/main.js` | Entry point: wires controls to filters and rendering |
| `main.ts` | Copies `app/` and `screenshots/` to `/output` and writes `dossier.json` |
| `screenshots/` | 4 real headless-browser renders of this site |
| `VARIANTS.md` | The design directions considered and how the chosen one won |

## License

MIT — see `LICENSE`.
