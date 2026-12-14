const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

/**
 * Formats a numeric value as USD currency.
 */
export function formatCurrency(value) {
  return currencyFormatter.format(value);
}

/**
 * Formats a category key (e.g. "food") into a display label ("Food").
 */
export function formatCategoryLabel(category) {
  if (!category) return "";
  return category.charAt(0).toUpperCase() + category.slice(1);
}
