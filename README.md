[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/xeraaGH/black-friday-deal-finder-01-e3/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/xeraaGH/black-friday-deal-finder-01-e3/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# True-Low Saturday — Black Friday Deal Finder

A deal finder for Black Friday 2026, built for the [Black Friday deal finder bounty](https://make.fun/c/black-friday-deal-finder-01) on make.fun.

**124 deals, checked on the morning of Saturday 28 November 2026** — every price read from a deals roundup or store page that names the store, with an honest verdict on whether each one is really a deal:

- **61 true lows** — the lowest price ever tracked, or the best in 12 months
- **59 strong deals** — a genuinely good discount on a real usual price
- **4 routine sales** — a small cut, or a price that only matches an earlier one (flagged honestly, with the evidence on the card)

15 stores, 14 categories, and **8 headline products compared across stores** (AirPods Pro 3, AirPods Max 2, Beats Solo 4, Beats Studio Buds Plus, the Switch 2 Mario Kart bundle, Sonos Arc Ultra, the LG C6 65" OLED, and the Dell XPS 13).

## The site

Static files under `app/` — no build step, no network loads, vanilla JavaScript:

- `app/data.js` — the 124 deals and the 8 cross-store comparisons
- `app/filters.js` — search, category / store / verdict filters, and sorting
- `app/views.js` — the deal list, deal detail pages, and comparison tables
- `app/main.js` — hash routing (`#/` and `#/deal/<id>`) and filter wiring
- `app/index.html`, `app/style.css` — the page and its original design

Search, category chips, store / verdict / sort controls and a "true lows only" toggle all work; each deal has its own detail page with its verdict evidence, check time, where the price was read, and — where one exists — a cross-store price table naming the cheapest store.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
