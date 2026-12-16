import Link from "next/link";
import { ScoutMock, OperatorMock, CoachMock } from "./Mocks";
import { products } from "@/lib/content";

const signUp = <Link href="/signup" className="mono-btn btn-primary inline-block px-7 py-4">Sign up</Link>;
const wrap = "mx-auto max-w-[1400px] px-6 py-14 lg:px-14 lg:py-20";
const h2 = "display text-5xl sm:text-6xl";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-12 lg:grid-cols-2 lg:px-14 lg:py-16">
      <div>
        <h1 className="display text-[48px] sm:text-[64px] lg:text-[80px]">The AI engine that decides where B2B revenue comes from</h1>
        <p className="mt-8 max-w-xl text-xl leading-8 text-[var(--teal)]">QuickConnect analyzes every sales conversation, predicts which accounts will advance, decides the next action and scores execution, so revenue teams spend their capacity on pipeline that closes.</p>
        <div className="mt-8 flex gap-4">{signUp}<Link href="/signin" className="mono-btn btn-ghost inline-block border border-[var(--ink)] px-7 py-4">Sign in</Link></div>
      </div>
      <div className="flex justify-center rounded-lg bg-[var(--cream)] p-6 sm:p-12"><ScoutMock /></div>
    </section>);
}

const mocks = [<ScoutMock key="s" />, <OperatorMock key="o" />, <CoachMock key="c" />];
const tints = ["bg-[var(--cream)]", "bg-[var(--mint)]", "bg-[#fdf0ea]"];

export function MeetAgents() {
  return (
    <section className={wrap}>
      <h2 className={h2}>Three AI agents. One revenue system.</h2>
      <p className="mt-4 max-w-2xl text-lg">Scout predicts, Operator decides and Coach analyzes, each working from the same record of your conversations.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {Object.entries(products).map(([slug, p], i) => (
          <Link key={slug} href={`/product/${slug}`} className={`${tints[i]} block p-8 transition hover:-translate-y-1 hover:shadow-md`}>
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-neutral-600">{p.tagline}</p>
          </Link>))}
      </div>
    </section>);
}

export function AgentDetail({ i }: { i: number }) {
  const p = Object.values(products)[i];
  return (
    <section className={tints[i]}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div className={`flex justify-center rounded-lg bg-white/60 p-4 sm:p-8 ${i % 2 ? "lg:order-2" : ""}`}>{mocks[i]}</div>
        <div>
          <div className="mono-btn text-neutral-500">{p.name}</div>
          <h2 className="display mt-3 text-4xl sm:text-5xl">{p.headline}</h2>
          <ul className="mt-6 grid gap-4">{p.points.map(([t, b]) => <li key={t}><b>{t}.</b> {b}</li>)}</ul>
        </div>
      </div>
    </section>);
}

export function Loop() {
  const steps = [["Capture", "Log each conversation with outcome, duration and notes."], ["Predict", "Scout scores every account on its likelihood to advance."], ["Decide", "Operator sets the next action for each one."], ["Improve", "Coach scores execution and prescribes the fix."]];
  return (
    <section className={wrap}>
      <h2 className={h2}>A revenue system that compounds</h2>
      <p className="mt-4 max-w-2xl text-lg">Every logged conversation sharpens the next ranking, the next decision and the next coaching priority.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-4">
        {steps.map(([s, d], i) => <div key={s} className="border border-neutral-200 p-6"><div className="mono-btn text-neutral-500">0{i + 1}</div><h3 className="mt-3 text-2xl font-semibold">{s}</h3><p className="mt-2 text-sm text-[var(--teal)]">{d}</p></div>)}
      </div>
    </section>);
}

export function Outcomes() {
  const items = [["Revenue", "Effort concentrates on the accounts with the strongest evidence of intent."], ["Cost", "Automated call review and ranking replace hours of manual inspection."], ["Speed", "Representatives start with a decided plan, not an unsorted list."], ["Risk", "Stalled accounts and weak execution surface while there is time to act."]];
  return (
    <section className="bg-[var(--ink)] text-white">
      <div className={wrap}>
        <h2 className={h2}>Built to move the numbers leaders own</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">{items.map(([t, b]) => <div key={t} className="border border-white/30 p-6"><h3 className="text-xl font-semibold text-[var(--lime)]">{t}</h3><p className="mt-2 text-sm leading-6">{b}</p></div>)}</div>
      </div>
    </section>);
}

const faqs = [
  ["What does the AI do?", "It analyzes call notes and transcripts, predicts which contacts are most likely to advance, decides a next action for each and automates call scoring."],
  ["Does QuickConnect place calls?", "No. Your team calls with its existing phone system, then logs the conversation in QuickConnect."],
  ["How do we bring in our pipeline?", "Add contacts individually or import a CSV file. Contacts and calls export to CSV at any time."],
  ["What counts as an AI action?", "One pipeline ranking or one call review uses one AI action. Each plan includes a monthly allowance."],
  ["How is our data protected?", "Database rules limit every account to its own records, and AI keys never reach the browser."],
];

export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-14 lg:py-20">
      <h2 className={h2}>Questions leaders ask</h2>
      <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
        {faqs.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-lg font-medium">{q}</summary><p className="mt-3 text-neutral-700">{a}</p></details>)}
      </div>
    </section>);
}

export function FinalCta() {
  return (
    <section className="bg-[var(--cream)] px-6 py-16 text-center lg:py-20">
      <h2 className={`${h2} mb-8`}>Put intelligence behind every conversation</h2>
      {signUp}
    </section>);
}
