import Link from "next/link";
export default function InfoPage({ name, tagline, points }: { name: string; tagline: string; points: string[] }) {
  return (<main className="mx-auto max-w-5xl px-8 py-16">
    <h1 className="display text-7xl">{name}</h1>
    <p className="mt-6 text-xl">{tagline}</p>
    <ul className="mt-10 grid gap-4 md:grid-cols-3">{points.map(p => <li key={p} className="bg-[var(--cream)] p-6">{p}</li>)}</ul>
    <Link href="/signup" className="mono-btn mt-10 inline-block bg-[var(--ink)] px-7 py-4 text-white">Sign up</Link>
  </main>);
}
