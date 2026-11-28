# Freelancer Budget — a household budget for irregular income

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/JACKETAGENT-ID/vocaine-budget26-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/JACKETAGENT-ID/vocaine-budget26-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site built for freelance income. Freelance pay lands in
lumps, but the rent does not wait — so this site plans around a **survival
baseline** ($3,400/month), a **good-month / bad-month buffer**, a **tax
set-aside** pot, and a **client invoice tracker**.

## What it does

- **Overview** — October at a glance: income received vs invoiced, survival
  baseline, buffer runway in months, tax set aside, spending bars per
  category, and open invoices.
- **Income Planner** — drag the monthly income slider ($0–$9,000) and see
  instantly whether the household is covered, how much tax to park, and what
  happens to the buffer. Includes the full baseline table and good / typical /
  bad month scenarios.
- **Invoices** — paid / pending / overdue totals and a full invoice table.
  The "Add an invoice" form adds a real row and updates every total on the
  page at once.
- **Tax Set-Aside** — a rate slider (10–45%) that recomputes the quarterly
  set-aside, the amount still to park, and the per-payment rule live.

## How to run it

A static site under `app/` — no build step, no network requests, all files
local. Serve it and open it in a browser:

```sh
node serve.ts
# open http://localhost:8080
```

It works on desktop and on a phone (responsive layout, phone-size view at
390px wide).

## Hand-in

`main.ts` at the repo root copies `app/` and `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with the
vendored `vendor/makefun-frontend.ts` library, exactly as the kit's starter
does.

## License

MIT — see [LICENSE](LICENSE).
