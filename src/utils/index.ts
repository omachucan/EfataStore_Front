export function formatCurrency(
  amount: number,
  locale = "es-PE",
  currency = "PEN"
) {
  if (!Number.isFinite(amount)) {
    if (import.meta.env.DEV) {
      throw new Error("Invalid amount for currency formatting");
    }
    return formatCurrency(0, locale, currency);
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount);
}

export function toBoolean(str: string) {
  return str.toLowerCase() === "true" || str.toLowerCase() === "on";
}
