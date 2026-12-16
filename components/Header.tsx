"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Logo from "./Logo";
import { products } from "@/lib/content";

const nav = [["Pricing", "/pricing"], ["Resources", "/resources"], ["Security", "/security"], ["Company", "/company"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); setMobile(false); }, [path]);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSignedIn(Boolean(s)));
    return () => data.subscription.unsubscribe();
  }, []);
  const account = signedIn
    ? <Link href="/dashboard" className="btn-ghost hidden sm:inline-block border border-[var(--ink)] px-5 py-2.5 text-[15px] font-medium">Dashboard</Link>
    : <>
        <Link href="/signin" className="btn-ghost border border-[var(--ink)] px-4 py-2.5 text-[15px] font-medium sm:px-7">Sign in</Link>
        <Link href="/signup" className="mono-btn btn-primary hidden px-6 py-3 sm:inline-block">Sign up</Link>
      </>;
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white" onMouseLeave={() => setOpen(false)}>
      <div className="mx-auto flex h-[66px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-7">
        <Link href="/"><Logo /></Link>
        <nav className="hidden gap-8 text-[15px] lg:flex">
          <button aria-expanded={open} onMouseEnter={() => setOpen(true)} onClick={() => setOpen(o => !o)} className={open ? "underline underline-offset-8" : ""}>Product</button>
          {nav.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          {account}
          <button aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(m => !m)} className="border border-neutral-200 p-2.5 lg:hidden">
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2"><path d="M2 5h16M2 10h16M2 15h16" /></svg>
          </button>
        </div>
      </div>
      {mobile && (
        <nav className="grid gap-1 border-t border-neutral-200 px-7 py-4 text-lg lg:hidden">
          {[...Object.entries(products).map(([slug, p]) => [p.name, `/product/${slug}`]), ...nav, ...(signedIn ? [["Dashboard", "/dashboard"]] : [["Sign up", "/signup"]])].map(([n, h]) => <Link key={h} href={h} className="py-2">{n}</Link>)}
        </nav>)}
      {open && (
        <div className="absolute left-1/2 top-[65px] z-50 hidden w-[925px] max-w-[95vw] -translate-x-1/2 rounded-xl bg-white p-8 shadow-xl lg:block">
          <div className="grid grid-cols-3 gap-8">
            {Object.entries(products).map(([slug, p]) => (
              <Link key={slug} href={`/product/${slug}`} onClick={() => setOpen(false)} className="rounded-lg p-4 hover:bg-[var(--cream)]">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-6">{p.tagline}</p>
              </Link>))}
          </div>
        </div>)}
    </header>);
}
