import { admin } from "@/lib/admin";
import { verifyStripeSignature } from "@/lib/stripe";
import { PLANS } from "@/lib/plans";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook not configured", { status: 503 });
  const raw = await req.text();
  if (!verifyStripeSignature(raw, req.headers.get("stripe-signature"), secret)) return new Response("Bad signature", { status: 400 });
  const event = JSON.parse(raw);
  const o = event.data.object;
  let error: unknown = null;

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const plan = (["starter", "growth", "scale"] as const).find(p => PLANS[p].price * 100 === o.amount_subtotal);
    // client_reference_id is the signed-in user's id, added by the Billing tab.
    if (o.payment_status === "paid" && o.currency === "usd" && plan && o.client_reference_id) {
      ({ error } = await admin().from("subscriptions").upsert({
        user_id: o.client_reference_id, plan, status: "active",
        stripe_customer_id: o.customer, stripe_subscription_id: o.subscription, updated_at: new Date().toISOString(),
      }));
    } else console.warn("Checkout not applied", o.id, o.payment_status, o.amount_subtotal);
  } else if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    ({ error } = await admin().from("subscriptions")
      .update({ status: o.status, updated_at: new Date().toISOString() }).eq("stripe_subscription_id", o.id));
  }
  if (error) { console.error(error); return new Response("Database error", { status: 500 }); }
  return Response.json({ received: true });
}
