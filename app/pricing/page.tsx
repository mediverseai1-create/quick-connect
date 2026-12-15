const plans = [
  { name: "Starter", price: 47, link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER },
  { name: "Growth", price: 57, link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH },
  { name: "Scale", price: 97, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE },
];
export default function Pricing() {
  return (<main className="mx-auto max-w-5xl px-8 py-16">
    <h1 className="display text-6xl">Pricing</h1>
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {plans.map(p => (<div key={p.name} className="border border-neutral-200 p-8">
        <h2 className="text-xl font-semibold">{p.name}</h2>
        <div className="my-4 text-5xl">${p.price}<span className="text-base">/mo</span></div>
        <a href={p.link} className="mono-btn block bg-[var(--ink)] py-4 text-center text-white">Sign up</a>
      </div>))}
    </div></main>);
}
