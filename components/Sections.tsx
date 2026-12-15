import Link from "next/link";
import { ScoutMock, OperatorMock, CoachMock } from "./Mocks";
const mocks = [<ScoutMock key="s" />, <OperatorMock key="o" />, <CoachMock key="c" />];

const cta = (
  <div className="mt-8 flex gap-4">
    <Link href="/signup" className="mono-btn btn-primary px-7 py-4">Sign up</Link>
    <Link href="/signin" className="mono-btn btn-ghost border border-[var(--ink)] px-7 py-4">Sign in</Link>
  </div>
);

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-12 lg:px-14 lg:py-16 lg:grid-cols-2">
      <div>
        <h1 className="display text-[48px] leading-[1] sm:text-[64px] lg:text-[80px] lg:leading-[80px]">AI sales dialer with a crew of agents behind every rep</h1>
        <p className="mt-8 max-w-xl text-xl leading-8 text-[var(--teal)]">QuickConnect hands your reps cleaner numbers, faster pickups and sharper calls, so the phone turns into the most dependable source of qualified pipeline you have.</p>
        {cta}
      </div>
      <div className="relative h-[380px] bg-gradient-to-br lg:h-[520px] from-amber-900 to-neutral-800" style={{ clipPath: "polygon(14% 0,100% 0,100% 100%,0 100%)" }}>
        <div className="absolute bottom-24 left-10 w-56 rounded bg-[var(--mint)] p-5 text-[var(--ink)]">
          <div className="text-xs">MATT SMITH</div><div>Meetings Booked</div>
          <div className="mt-2 flex items-end justify-between"><span className="text-5xl">12</span><span className="rounded-full bg-[var(--ink)] px-2 py-1 text-[10px] text-white">NEW RECORD</span></div>
        </div>
        <div className="absolute bottom-6 left-6 rounded bg-white p-4 text-[var(--ink)]">James Henry · <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm">4.0 / 5: Crushing it</span></div>
      </div>
    </section>
  );
}

const agents = [
  { id: "scout", name: "Scout", job: "Finds and verifies the numbers", body: "Before a rep dials, Scout checks direct lines, drops dead ends and ranks who to ring first.", points: ["Direct-dial verification", "Fresh contact discovery", "Ranked call lists per rep"], bg: "bg-[var(--cream)]" },
  { id: "operator", name: "Operator", job: "Gets reps to a live person sooner", body: "Operator paces the dialing, sorts voicemails and gatekeepers, and hands over only real conversations.", points: ["Parallel dialing with safe pacing", "Voicemail and IVR detection", "Automatic notes and CRM logging"], bg: "bg-[var(--mint)]" },
  { id: "coach", name: "Coach", job: "Turns every call into a lesson", body: "Coach reviews each conversation, scores it against your playbook and points each rep at the next skill to build.", points: ["Scored call reviews", "Per-rep skill trends", "Playbook tips after each call"], bg: "bg-[#fdf0ea]" },
];

export function MeetAgents() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-14 py-14 lg:py-20">
      <h2 className="display text-5xl sm:text-6xl">Meet your agents.</h2>
      <p className="mt-4 max-w-2xl text-lg">Three specialists work in the background of every dialing session, each owning one part of the job.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {agents.map(a => (
          <div key={a.id} className={`${a.bg} p-8 transition hover:-translate-y-1 hover:shadow-md`}>
            <div className="text-3xl text-[var(--accent)]">✦</div>
            <h3 className="mt-4 text-2xl font-semibold">{a.name}</h3>
            <p className="text-neutral-600">{a.job}</p>
            <Link href={`/product/${a.id}`} className="mono-btn mt-6 inline-block border border-neutral-300 bg-white px-5 py-3">Learn more</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AgentDetail({ i }: { i: number }) {
  const a = agents[i];
  const titles = ["your agents for better phone data", "your agents for faster connections", "your agents for sharper conversations"];
  return (
    <section className={`${a.bg} py-14 lg:py-20`}>
      <div className={`mx-auto grid max-w-[1400px] items-center gap-12 px-6 lg:px-14 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
        <div className="flex justify-center rounded-lg bg-white/60 p-8">{mocks[i]}</div>
        <div>
          <h2 className="display text-5xl">{a.name}: {titles[i]}</h2>
          <p className="mt-5 text-lg leading-8">{a.body}</p>
          <ul className="mt-6 grid gap-2">{a.points.map(p => <li key={p}>— {p}</li>)}</ul>
          <Link href={`/product/${a.id}`} className="mono-btn mt-8 inline-block border border-[var(--ink)] px-6 py-3">Explore {a.name}</Link>
        </div>
      </div>
    </section>
  );
}

export function Loop() {
  const steps = [["Dial", "Scout hands reps a ranked, verified list."], ["Connect", "Operator filters out voicemails and dead lines."], ["Review", "Coach scores every live conversation."], ["Improve", "Results tune tomorrow's lists and pacing."]];
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-14 py-14 lg:py-20">
      <h2 className="display text-5xl sm:text-6xl">Every call makes the system smarter</h2>
      <p className="mt-4 max-w-2xl text-lg">Outcomes from each session flow back to the agents, so number quality, pacing and coaching get a little better the next day.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-4">
        {steps.map(([s, d], i) => (
          <div key={s} className="relative border border-neutral-200 p-6 transition hover:-translate-y-1 hover:shadow-md">
            <div className="mono-btn text-neutral-500">0{i + 1}</div><div className="mt-3 text-2xl font-semibold">{s}</div><p className="mt-2 text-sm text-[var(--teal)]">{d}</p>
            {i < 3 && <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 bg-white px-1 text-neutral-400 md:block">→</span>}
          </div>))}
      </div>
    </section>
  );
}

export function Integrations() {
  const tools = ["Salesforce", "HubSpot", "Outreach", "Salesloft", "Slack", "Zoom", "Google Calendar", "Gong"];
  return (
    <section className="bg-[var(--cream)] py-14 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-14">
        <h2 className="display text-5xl sm:text-6xl">Works with the stack you already run</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">{tools.map(t => <div key={t} className="bg-white p-8 text-center text-xl font-semibold tracking-tight text-neutral-700 transition hover:-translate-y-1 hover:shadow-md">{t}</div>)}</div>
        <Link href="/platform/integrations" className="mono-btn mt-8 inline-block border border-[var(--ink)] px-6 py-3">See integrations</Link>
      </div>
    </section>
  );
}

export function Results() {
  const stats = [["2x", "meetings with a smaller team"], ["20%", "more meetings booked"], ["50%", "shorter ramp time"]];
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-14 py-14 lg:py-20">
      <h2 className="display text-5xl sm:text-6xl">What dependable pipeline looks like</h2>
      <p className="mt-3 text-sm text-neutral-500">Illustrative targets, not customer data.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {stats.map(([n, t]) => <div key={n} className="bg-[var(--mint)] p-8 transition hover:-translate-y-1 hover:shadow-md"><div className="display text-6xl lg:text-7xl">{n}</div><p className="mt-3">{t}</p></div>)}
      </div>
    </section>
  );
}

export function Enterprise() {
  const items = ["Role-based access controls", "Call consent and recording settings", "Do-not-call list enforcement", "Detailed audit trails"];
  return (
    <section className="bg-[var(--ink)] py-14 lg:py-20 text-white">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-14">
        <h2 className="display text-5xl sm:text-6xl">Built for enterprise. Ready at scale.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">{items.map(i => <div key={i} className="border border-white/30 p-6">{i}</div>)}</div>
        <Link href="/platform/security" className="mono-btn mt-8 inline-block border border-white px-6 py-3">Security &amp; compliance</Link>
      </div>
    </section>
  );
}

const faqs = [
  ["How does QuickConnect help my team book more meetings?", "It cuts the time spent on dead numbers and voicemails, so reps spend more of each session talking to buyers."],
  ["How is it different from a CRM dialer?", "It adds data checks, pacing automation and call coaching on top of dialing, instead of only placing calls."],
  ["What if two people answer during parallel dialing?", "The first live answer goes to the rep and the other call is ended or rerouted according to your settings."],
  ["Which integrations are supported?", "Major CRMs, sales engagement tools, calendars and chat tools. See the integrations page for the list."],
  ["How do pricing and plans work?", "Three monthly plans, shown on the pricing page. You can sign up and pick one at any time."],
  ["How long does setup take?", "Most teams connect their CRM and start dialing within a day."],
  ["Can it support international teams?", "Yes. Local caller IDs and regional calling-hour rules are built in."],
  ["How does it protect against spam labels?", "Number rotation and health monitoring help keep caller IDs from being flagged."],
  ["What coaching do managers and reps get?", "Scored reviews, skill trends and playbook tips after each call."],
];

export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-8 py-14 lg:py-20">
      <h2 className="display text-5xl sm:text-6xl">Need to know more?</h2>
      <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
        {faqs.map(([q, a]) => <details key={q} className="py-5"><summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">{q}<span className="ml-4 text-2xl text-neutral-400">+</span></summary><p className="mt-3 text-neutral-700">{a}</p></details>)}
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-[var(--cream)] py-14 lg:py-20 text-center">
      <h2 className="display text-5xl sm:text-6xl">Put your phones to work</h2>
      <div className="flex justify-center">{cta}</div>
    </section>
  );
}
