import Link from "next/link";
const cols: [string, [string, string][]][] = [
  ["Product", [["Operator", "/product/operator"], ["Scout", "/product/scout"], ["Coach", "/product/coach"], ["Salesfloor", "/platform/salesfloor"], ["Integrations", "/platform/integrations"], ["International Calling", "/platform/international"], ["Security & Compliance", "/platform/security"], ["Pricing", "/pricing"]]],
  ["Resources", [["Resources", "/resources"], ["Customers", "/customers"]]],
  ["Company", [["About us", "/company"], ["Sign in", "/signin"], ["Sign up", "/signup"]]],
];
export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] px-14 py-16 text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-4">
        <div className="text-3xl font-extrabold">✣ quickconnect</div>
        {cols.map(([t, links]) => (
          <div key={t}><div className="mono-btn mb-4 text-xs text-white/60">{t}</div>
            <ul className="grid gap-2">{links.map(([n, h]) => <li key={n}><Link href={h}>{n}</Link></li>)}</ul></div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-[1400px] text-sm text-white/60">© 2026 QuickConnect</p>
    </footer>
  );
}
