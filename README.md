# Burger Builder

A responsive React portfolio app for designing a custom burger. The preview changes as you add or remove ingredients, while the estimated price and recipe summary update immediately.

## What it does

- Choose cheese, lettuce, patty and bacon with accessible add/remove controls.
- Preview the burger as CSS artwork, with a limit of five per ingredient and ten layers total.
- See a price derived from the current recipe, review a detailed summary, or start over.
- Use the same builder on desktop and mobile screens.

All prices are **demo amounts in CAD**. The review screen does not submit an order or process a payment. This project has no backend.

## Run locally

Use Node.js and npm:

```bash
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). To run the tests use `npm test -- --watch=false`, and to create a production bundle use `npm run build`.

## Code guide

Search for `FEATURE:` in VS Code to jump directly to the sections for design, preview, limits, pricing, reset and review.

- `src/data/burger.js` defines the ingredient catalog, limits and price calculation.
- `src/containers/BurgerBuilder/Burger.js` owns the recipe state and review dialog.
- `src/components/Bread/` renders the burger and ingredient controls.
- `src/components/Layout/` provides navigation and the footer.
- `src/App.test.js` covers pricing, limits, reset and the review flow.

The original project used a manually updated price and a purchase flag that did not respond to ingredient changes. This version derives both from the ingredient counts, so the displayed total and available actions stay in sync.
