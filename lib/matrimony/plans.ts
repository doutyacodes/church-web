export type PlanId = "3m" | "6m" | "12m";

/** The plan lengths are decided. The prices are placeholders. */
export const PLANS: { id: PlanId; months: number; price: number }[] = [
  { id: "3m", months: 3, price: 999 },
  { id: "6m", months: 6, price: 1799 },
  { id: "12m", months: 12, price: 2999 },
];

export const getPlan = (id: PlanId) => PLANS.find((p) => p.id === id) ?? PLANS[0];

export const formatRupees = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

/** Always Indian time, so the server and the browser write the same day. */
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

/** Same day of a later month, or that month's last day when it is shorter. */
export function addMonths(from: Date, months: number) {
  const date = new Date(from);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()));
  return date;
}
