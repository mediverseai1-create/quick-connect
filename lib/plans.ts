export const PLANS = {
  free: { name: "Free", price: 0, reviews: 5 },
  starter: { name: "Starter", price: 47, reviews: 100 },
  growth: { name: "Growth", price: 57, reviews: 300 },
  scale: { name: "Scale", price: 97, reviews: 1000 },
} as const;
export type PlanId = keyof typeof PLANS;
export const paymentLinks = {
  starter: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
  growth: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH,
  scale: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE,
};
export function activePlan(sub: { plan: string; status: string } | null): PlanId {
  return sub && sub.status === "active" && sub.plan in PLANS ? (sub.plan as PlanId) : "free";
}
export function monthStart() {
  const d = new Date();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString();
}
