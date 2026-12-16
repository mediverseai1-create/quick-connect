import Link from "next/link";
import type { Page } from "@/lib/content";
import { ScoutMock, OperatorMock, CoachMock } from "./Mocks";

const visuals: Record<string, React.ReactNode> = { Scout: <ScoutMock />, Operator: <OperatorMock />, Coach: <CoachMock /> };

export default function InfoPage({ name, headline, tagline, points }: Page) {
  const visual = visuals[name];
  return (<main>
    <section className="bg-[var(--cream)]">
      <div className={`mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-14 lg:px-14 lg:py-20 ${visual ? "lg:grid-cols-2" : ""}`}>
        <div>
          <div className="mono-btn text-neutral-500">{name}</div>
          <h1 className="display mt-3 text-5xl sm:text-6xl">{headline}</h1>
          <p className="mt-6 max-w-xl text-xl leading-8 text-[var(--teal)]">{tagline}</p>
          <Link href="/signup" className="mono-btn btn-primary mt-8 inline-block px-7 py-4">Sign up</Link>
        </div>
        {visual && <div className="flex justify-center">{visual}</div>}
      </div>
    </section>
    <section className="mx-auto max-w-[1400px] px-6 py-14 lg:px-14 lg:py-20">
      <div className="grid gap-6 md:grid-cols-3">
        {points.map(([title, body]) => (
          <div key={title} className="border border-neutral-200 p-8">
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-3 leading-7 text-[var(--teal)]">{body}</p>
          </div>))}
      </div>
    </section>
  </main>);
}
