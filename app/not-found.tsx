import Link from "next/link";
export default function NotFound() {
  return (<main className="mx-auto max-w-xl px-6 py-24 text-center">
    <h1 className="display text-6xl">Page not found</h1>
    <p className="mt-4">The address may have changed. <Link href="/" className="underline">Return to the homepage</Link>.</p>
  </main>);
}
