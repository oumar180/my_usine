# Débit

[![CI](https://github.com/oumar180/my_usine/actions/workflows/ci.yml/badge.svg)](https://github.com/oumar180/my_usine/actions/workflows/ci.yml)

Débit tracks a plant that produces drinking water in sachets, day after day. Each day you enter production, sales and expenses. The application works out the stock, the revenue and the profit.

In French, *débit* means both the flow of water and a debit in accounting. The interface is in French.

![Dashboard with fictional data](docs/tableau-de-bord.png)

## Questions it answers

- **How much is left in stock?** Stock is computed from the last day entered, even after several days without an entry.
- **Was the day profitable?** The dashboard shows the profit of the day and of the month.
- **Does production keep pace with sales?** A chart compares the two over the last 14 days entered.
- **What if I made a mistake?** A past day can be corrected from the history, and the stock of the following days is recomputed.
- **How can I reuse the figures?** The history exports to CSV, ready for Excel.

The interface adapts to phones.

## Try it

You need Node.js 22 or later. By default the application opens with fictional data: no database is needed and nothing is saved.

```bash
git clone https://github.com/oumar180/my_usine.git
cd my_usine/frontend
npm install
npm start
```

The application then runs on http://localhost:3000.

## Calculations

| Value | Rule |
|---|---|
| Stock | stock of the last day entered + production − sales |
| Revenue | sales × price of a sachet at the time of entry |
| Net profit | revenue − expenses |

Changing the price of a sachet does not alter the days already saved.

## Under the hood

React and Vite for the interface, Supabase (PostgreSQL) for the data, Vitest for the tests. The chart is drawn in SVG, without a library.

```
frontend/src/
  calculs.js      calculation rules, no network and no display
  donnees.js      Supabase access and demo data
  components/     application screens
supabase/
  schema.sql      tables and access rules
```

| Command | What it does |
|---|---|
| `npm start` | starts the application, with fictional data if no database is configured |
| `npm test` | checks the calculations |
| `npm run build` | builds the site into `frontend/build` |

## Using a real database

1. Create a Supabase project, then an account in *Authentication > Users*. Disable public sign-ups.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the *SQL Editor*. It creates the tables and restricts access to signed-in users.
3. Copy `frontend/.env.example` to `frontend/.env`, fill in the address and the public key, and set `VITE_REQUIRE_LOGIN=1`.

The Supabase public key is visible in the browser, and that is expected. The access rules created in step 2 are what protects the data.

## Author

[oumar180](https://github.com/oumar180)
