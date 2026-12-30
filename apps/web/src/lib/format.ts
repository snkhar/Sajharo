export function rupees(amount: number): string {
  return `Rs ${amount.toLocaleString("en-US")}`;
}

/** Reads a whole, positive number typed by a person. Returns null for anything else. */
export function parseAmount(value: string): number | null {
  const digits = value.trim().replace(/,/g, "");
  if (!/^\d{1,7}$/.test(digits)) {
    return null;
  }
  const amount = Number(digits);
  return amount > 0 ? amount : null;
}

/** Nepali mobile numbers are ten digits starting with 9, with or without +977. */
export function parseMobile(value: string): string | null {
  const digits = value.replace(/\D/g, "").replace(/^977(?=\d{10}$)/, "");
  return /^9\d{9}$/.test(digits) ? digits : null;
}
