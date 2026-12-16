import Link from "next/link";
import Logo from "./Logo";
const links = [["Scout", "/product/scout"], ["Operator", "/product/operator"], ["Coach", "/product/coach"], ["Pricing", "/pricing"], ["Resources", "/resources"], ["Security", "/security"], ["Company", "/company"]];
export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 px-6 py-10 lg:px-14">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Link href="/"><Logo /></Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">{links.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</nav>
        <p className="text-sm text-neutral-500">© 2026 QuickConnect</p>
      </div>
    </footer>);
}
