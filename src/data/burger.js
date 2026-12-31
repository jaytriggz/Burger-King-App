// FEATURE: Limits. Keep the per-ingredient and overall caps in one place.
export const BASE_PRICE_CENTS = 650;
export const MAX_PER_INGREDIENT = 5;
export const MAX_TOTAL_LAYERS = 10;

export const INGREDIENTS = [
  { type: "cheese", label: "Cheese", description: "Golden & melty", priceCents: 100, symbol: "◈" },
  { type: "salad", label: "Lettuce", description: "Fresh & crisp", priceCents: 50, symbol: "✳" },
  { type: "meat", label: "Patty", description: "The hearty centre", priceCents: 250, symbol: "●" },
  { type: "bacon", label: "Bacon", description: "A smoky finish", priceCents: 150, symbol: "〰" },
];

export function ingredientCount(ingredients) {
  return INGREDIENTS.reduce((sum, { type }) => sum + ingredients[type], 0);
}

// FEATURE: Pricing formula. Sum each selected layer onto the base bun price.
export function calculatePrice(ingredients) {
  return INGREDIENTS.reduce(
    (total, { priceCents, type }) => total + ingredients[type] * priceCents,
    BASE_PRICE_CENTS
  );
}

export function formatPrice(cents) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(cents / 100);
}
