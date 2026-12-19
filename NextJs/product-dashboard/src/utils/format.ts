/**
 * Formatting helpers.
 * The price is converted with Number() because the API may send a decimal
 * as text (for example "999.99").
 */
export function formatPrice(value: number | string): string {
  return `$${Number(value).toFixed(2)}`;
}

/**
 * A fixed locale and time zone keep the output identical on the server and
 * in the browser, so the page never has a hydration mismatch.
 */
export function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
}
