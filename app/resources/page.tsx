export const metadata = { title: "Resources | QuickConnect" };
const guides: [string, string, string[]][] = [
  ["The discovery call standard", "A structure that qualifies revenue potential in the first conversation.", ["Open with the business problem you believe the account has, then ask the buyer to correct you.", "Quantify the cost of that problem in hours, revenue or risk before discussing your product.", "Close on a dated next step with a named decision-maker."]],
  ["Writing call notes the AI can use", "Precise inputs produce sharper rankings and reviews.", ["Record what the buyer said, not only your interpretation.", "Capture objections, budget signals, timing and who else is involved.", "State the agreed next step and its date."]],
  ["The weekly pipeline review", "A short operating rhythm for revenue leaders.", ["Rank the pipeline and inspect the ten highest scores first.", "Challenge any high score that has no dated next step.", "Select one coaching theme from recent call reviews for the coming week."]],
];
export default function Resources() {
  return (<main className="mx-auto max-w-4xl px-6 py-14 lg:py-20">
    <h1 className="display text-5xl sm:text-6xl">Operating playbooks for revenue teams</h1>
    {guides.map(([title, intro, steps]) => (
      <article key={title} className="mt-12 border-t border-neutral-200 pt-8">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="mt-2 text-[var(--teal)]">{intro}</p>
        <ol className="mt-4 list-decimal space-y-2 pl-5">{steps.map(s => <li key={s}>{s}</li>)}</ol>
      </article>))}
  </main>);
}
