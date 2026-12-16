import Link from "next/link";
import { details } from "@/lib/details";
import { ScoutMock, OperatorMock, CoachMock } from "./Mocks";

const visuals: Record<string, React.ReactNode> = { Scout: <ScoutMock />, Operator: <OperatorMock />, Coach: <CoachMock /> };

function Actions() {
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <Link href="/signup" className="mono-btn btn-primary px-7 py-4">Sign up</Link>
      <Link href="/pricing" className="mono-btn btn-ghost border border-[var(--ink)] px-7 py-4">See pricing</Link>
    </div>);
}

export default function InfoPage({ name, tagline, points }: { name: string; tagline: string; points: string[] }) {
  const visual = visuals[name];
  return (<main>
    <section className="bg-[var(--cream)]">
      <div className={`mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-14 lg:px-14 lg:py-20 ${visual ? "lg:grid-cols-2" : ""}`}>
        <div>
          <h1 className="display text-5xl sm:text-7xl">{name}</h1>
          <p className="mt-6 max-w-xl text-xl leading-8 text-[var(--teal)]">{tagline}</p>
          <Actions />
        </div>
        {visual && <div className="flex justify-center">{visual}</div>}
      </div>
    </section>
    <section className="mx-auto max-w-[1400px] px-6 py-14 lg:px-14 lg:py-20">
      <div className="grid gap-6 md:grid-cols-3">
        {points.map((p, i) => (
          <div key={p} className="border border-neutral-200 p-8">
            <div className="mono-btn text-neutral-500">0{i + 1}</div>
            <h2 className="mt-4 text-2xl font-semibold">{p}</h2>
            <p className="mt-3 leading-7 text-[var(--teal)]">{details[name]?.[i]}</p>
          </div>))}
      </div>
    </section>
    <section className="bg-[var(--ink)] px-6 py-14 text-center text-white lg:py-20">
      <h2 className="display text-4xl sm:text-5xl">Start your next session with QuickConnect</h2>
      <Link href="/signup" className="mono-btn mt-8 inline-block bg-[var(--lime)] px-7 py-4 text-[var(--ink)]">Sign up</Link>
    </section>
  </main>);
}
