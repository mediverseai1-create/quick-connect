"use client";
import Link from "next/link";
import { useState } from "react";
const products = [
  { name: "Operator", desc: "Intelligent automation makes every dialing session strategic", href: "/product/operator" },
  { name: "Scout", desc: "Every dialing session starts with numbers worth calling", href: "/product/scout" },
  { name: "Coach", desc: "Scalable, continuous, & measurable rep improvement", href: "/product/coach" },
];
const platform = [["Salesfloor","/platform/salesfloor"],["International Calling","/platform/international"],["Integrations","/platform/integrations"],["Security & Compliance","/platform/security"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative border-b border-neutral-200 bg-white" onMouseLeave={() => setOpen(false)}>
      <div className="mx-auto flex h-[66px] max-w-[1400px] items-center justify-between px-7">
        <Link href="/" className="text-3xl font-extrabold tracking-tight">✣ quickconnect</Link>
        <nav className="hidden gap-10 text-[15px] md:flex">
          <button onMouseEnter={() => setOpen(true)} className={open ? "underline underline-offset-8" : ""}>Product</button>
          <Link href="/customers">Customers</Link><Link href="/resources">Resources</Link>
          <Link href="/company">Company</Link><Link href="/pricing">Pricing</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/signin" className="border border-[var(--ink)] px-8 py-3 text-[15px] font-medium">Sign in</Link>
          <Link href="/signup" className="mono-btn border border-neutral-200 px-6 py-3">Sign up</Link>
        </div>
      </div>
      {open && (
        <div className="absolute left-1/2 top-[56px] z-50 w-[925px] -translate-x-1/2 rounded-xl bg-white p-8 shadow-xl">
          <div className="grid grid-cols-3 gap-8">
            {products.map(p => (
              <div key={p.name}>
                <div className="mb-4 h-8 w-8 text-2xl text-[var(--accent)]">✦</div>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="my-2 text-[15px] leading-6">{p.desc}</p>
                <Link href={p.href} className="mono-btn mt-4 inline-block border border-neutral-200 px-5 py-3">Learn more</Link>
              </div>))}
          </div>
          <div className="mt-12 flex items-center gap-10 rounded-lg bg-[var(--cream)] px-5 py-5 text-[15px] font-medium text-neutral-600">
            <span className="mono-btn text-xs text-neutral-500">Platform</span>
            {platform.map(([n,h]) => <Link key={h} href={h}>{n}</Link>)}
          </div>
        </div>)}
    </header>);
}
