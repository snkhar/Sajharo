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

const nepalDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu", year: "numeric", month: "2-digit", day: "2-digit" });
const dayLabel = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });
const timeLabel = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", hour: "numeric", minute: "2-digit" });

/** The date in Nepal as YYYY-MM-DD, a number of days from today. */
export function nepalDay(offset = 0): string {
  return nepalDate.format(Date.now() + offset * 86_400_000);
}

export function formatWhen(date: string, time: string | null): string {
  const day = date === nepalDay() ? "Today" : date === nepalDay(1) ? "Tomorrow" : dayLabel.format(new Date(`${date}T00:00:00Z`));
  return time ? `${day}, ${timeLabel.format(new Date(`${date}T${time.slice(0, 5)}:00Z`)).replace(":00", "")}` : day;
}
