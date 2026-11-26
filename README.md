# NusaStat — Indonesia in Numbers

[![competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dwi085/makefun-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dwi085/makefun-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaStat is a national statistics site for **Indonesia**: population, economy, trade, energy, health and education — real published figures, each with its source and year, drawn as charts on canvas. Plain static files, no build step, no network requests; it opens in a desktop browser and on a phone.

## Pages

- **Overview** (`app/index.html`) — key indicators, growth, trade balance, provinces, GDP by sector
- **Economy** (`app/economy.html`) — GDP, growth, inflation, unemployment, poverty, 2015–2024, with a metric switcher and a sortable decade table
- **Population** (`app/population.html`) — 283.5M people, age structure, searchable/sortable province table
- **Trade** (`app/trade.html`) — exports, imports, balance, partners, with an exports/imports toggle
- **Energy** (`app/energy.html`) — primary supply and electricity generation mixes
- **Health** (`app/health.html`) — life expectancy, infant mortality, stunting, facilities
- **Education** (`app/education.html`) — literacy, schooling years, enrolment
- **Sources & method** (`app/about.html`) — where every number comes from

## Sources

BPS (Statistics Indonesia), Bank Indonesia, Ministry of Finance, Ministry of Energy and Mineral Resources, Ministry of Health, World Bank, IMF World Economic Outlook (Oct 2025). Figures are rounded published figures; estimates are labelled "approx." Data last reviewed 26 November 2026.

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```sh
cd app && python3 -m http.server 8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built for the make.fun bounty [best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539) — "Make the best national statistics site".
