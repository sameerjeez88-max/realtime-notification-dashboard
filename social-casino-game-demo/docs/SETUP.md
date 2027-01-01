# Setup Guide — Social Casino Game Demo

> **DEMO ONLY — dummy coins, no real money, no prizes, no cash value.**
> This is a social game UI / portfolio template. It has no deposits, no withdrawals,
> no payment gateway and no cash prizes. Do not use it for real-money gambling.

## Quick start (1 minute)
1. Open `demo/index.html` in any browser — lobby, slots, roulette, cards,
   leaderboard and dummy-coin wallet work immediately on dummy data.
2. Run the logic tests: `npm test` (13/13 pass).

## White-label branding
Edit `config/example.json`: business name, logo, colours, starting dummy coins.
No code changes needed for branding text/colours in your own build.

## Database (optional)
Import `database/schema.sql` into MySQL (phpMyAdmin or CLI) for dummy players
and demo round history. All balances are dummy coins with no cash value.

## Rules baked into the template
- `src/index.js` rejects real-money features (`assertDemoOnly` guard).
- Wallet currency is always `DUMMY_COINS`.
- Every screen shows the DEMO ONLY banner.
