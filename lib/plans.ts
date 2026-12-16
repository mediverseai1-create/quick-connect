export const PLANS = {
  free: { name: "Free", price: 0, actions: 5 },
  starter: { name: "Starter", price: 47, actions: 100 },
  growth: { name: "Plus", price: 57, actions: 300 },
  scale: { name: "Pro", price: 97, actions: 1000 },
} as const;
export type PlanId = keyof typeof PLANS;
export const PAID = ["starter", "growth", "scale"] as const;
export const paymentLinks = {
  starter: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
  growth: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH,
  scale: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE,
};
export function checkoutUrl(plan: (typeof PAID)[number], user: { id: string; email: string }) {
  return paymentLinks[plan] ? `${paymentLinks[plan]}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email)}` : null;
}
export function activePlan(sub: { plan: string; status: string } | null): PlanId {
  return sub && sub.status === "active" && sub.plan in PLANS ? (sub.plan as PlanId) : "free";
}
export function monthStart() {
  const d = new Date();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString();
}
