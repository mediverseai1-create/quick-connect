import PricingCta from "@/components/PricingCta";
import { PAID, PLANS } from "@/lib/plans";
export const metadata = { title: "Pricing | QuickConnect" };
export default function Pricing() {
  return (<main className="mx-auto max-w-5xl px-6 py-14 lg:py-20">
    <h1 className="display text-5xl sm:text-6xl">Capacity that scales with your pipeline</h1>
    <p className="mt-4 text-[var(--teal)]">Every account starts with {PLANS.free.actions} AI actions a month at no cost. An AI action is one pipeline ranking or one call review.</p>
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {PAID.map(id => (<div key={id} className="border border-neutral-200 p-8">
        <h2 className="text-xl font-semibold">{PLANS[id].name}</h2>
        <div className="my-4 text-5xl">${PLANS[id].price}<span className="text-base"> per month</span></div>
        <ul className="mb-6 grid gap-2 text-sm"><li>{PLANS[id].actions} AI actions a month</li><li>Scout, Operator and Coach</li><li>CSV import and export</li></ul>
        <PricingCta plan={id} />
      </div>))}
    </div></main>);
}
