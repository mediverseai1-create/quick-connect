import Link from "next/link";
import { PLANS } from "@/lib/plans";
export default function Pricing() {
  return (<main className="mx-auto max-w-5xl px-8 py-16">
    <h1 className="display text-6xl">Pricing</h1>
    <p className="mt-4 text-[var(--teal)]">Every account starts free with {PLANS.free.reviews} AI call reviews a month.</p>
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {(["starter", "growth", "scale"] as const).map(id => (<div key={id} className="border border-neutral-200 p-8">
        <h2 className="text-xl font-semibold">{PLANS[id].name}</h2>
        <div className="my-4 text-5xl">${PLANS[id].price}<span className="text-base">/mo</span></div>
        <ul className="mb-6 grid gap-2 text-sm"><li>{PLANS[id].reviews} AI call reviews a month</li><li>Contacts and call logging</li><li>CSV import and export</li></ul>
        <Link href="/dashboard?tab=billing" className="mono-btn btn-primary block py-4 text-center">Choose plan</Link>
      </div>))}
    </div></main>);
}
