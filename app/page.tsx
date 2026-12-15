import Link from "next/link";
export default function Home() {
  return (
    <main className="mx-auto grid max-w-[1400px] items-center gap-10 px-14 py-16 md:grid-cols-2">
      <div>
        <h1 className="display text-[88px]">AI sales dialer with a crew of agents behind every rep</h1>
        <p className="mt-8 max-w-xl text-xl leading-8">QuickConnect gives your reps cleaner data, quicker connects and sharper calls, so the phone becomes your steadiest source of qualified pipeline.</p>
        <div className="mt-8 flex gap-4">
          <Link href="/signup" className="mono-btn bg-[var(--ink)] px-7 py-4 text-white">Sign up</Link>
          <Link href="/signin" className="mono-btn border border-[var(--ink)] px-7 py-4">Sign in</Link>
        </div>
      </div>
      <div className="relative h-[520px] bg-gradient-to-br from-amber-900 to-neutral-800" style={{clipPath:"polygon(14% 0,100% 0,100% 100%,0 100%)"}}>
        <div className="absolute bottom-24 left-10 rounded bg-[var(--mint)] p-5 text-[var(--ink)]"><div className="text-xs">MATT SMITH</div><div>Meetings Booked</div><div className="text-5xl">12</div></div>
        <div className="absolute bottom-6 left-6 rounded bg-white p-4 text-[var(--ink)]">James Henry · <span className="rounded-full bg-emerald-100 px-3 py-1">4.0 / 5: Crushing it</span></div>
      </div>
    </main>);
}
