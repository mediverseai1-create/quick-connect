"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { PLANS, PAID, activePlan, monthStart, checkoutUrl } from "@/lib/plans";
import Contacts from "@/components/dashboard/Contacts";
import Calls from "@/components/dashboard/Calls";
import Priorities, { Ranked } from "@/components/dashboard/Priorities";
import { Call, Contact, Review, OUTCOMES, panel, field } from "@/components/dashboard/types";

const TABS = ["overview", "priorities", "contacts", "calls", "billing", "settings"] as const;
type Tab = (typeof TABS)[number];
type Data = { contacts: Contact[]; calls: Call[]; reviews: Review[]; used: number; sub: { plan: string; status: string } | null };

export default function Dashboard() {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [data, setData] = useState<Data>({ contacts: [], calls: [], reviews: [], used: 0, sub: null });
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [saved, setSaved] = useState("");
  const [ranked, setRanked] = useState<Ranked[]>([]);

  const load = useCallback(async () => {
    const [contacts, calls, reviews, usage, sub] = await Promise.all([
      supabase.from("contacts").select("*").order("created_at", { ascending: false }).limit(1000),
      supabase.from("calls").select("*").order("created_at", { ascending: false }).limit(1000),
      supabase.from("reviews").select("call_id, score, summary, tips"),
      supabase.from("ai_usage").select("id", { count: "exact", head: true }).gte("created_at", monthStart()),
      supabase.from("subscriptions").select("plan, status").maybeSingle(),
    ]);
    const failed = contacts.error || calls.error || reviews.error || sub.error;
    if (failed) setError(`Could not load your data: ${failed.message}`);
    setData({ contacts: contacts.data ?? [], calls: calls.data ?? [], reviews: (reviews.data ?? []) as Review[], used: usage.count ?? 0, sub: sub.data });
  }, []);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab") as Tab;
    if (TABS.includes(t)) setTab(t);
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) { window.location.replace("/signin" + window.location.hash); return; }
      setUser({ id: data.session.user.id, email: data.session.user.email ?? "" });
      load();
    }).catch(() => window.location.replace("/signin"));
  }, [load]);

  if (!user) return <main className="p-10">Loading your workspace</main>;
  const { contacts, calls, reviews, used } = data;
  const plan = activePlan(data.sub);
  const connected = calls.filter(c => ["connected", "meeting_booked", "not_interested"].includes(c.outcome)).length;
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 6 + i);
    return { label: d.toLocaleDateString(undefined, { weekday: "short" }), n: calls.filter(c => new Date(c.created_at).toDateString() === d.toDateString()).length };
  });
  const max = Math.max(1, ...days.map(d => d.n));
  const stats = [["Calls today", days[6].n], ["Meetings booked", calls.filter(c => c.outcome === "meeting_booked").length], ["Connect rate", calls.length ? `${Math.round((connected / calls.length) * 100)}%` : "0%"], ["Contacts", contacts.length]];

  return (<main className="mx-auto grid max-w-[1400px] gap-8 px-6 py-8 lg:grid-cols-[200px_1fr]">
    <aside className="flex flex-wrap content-start gap-1 lg:grid">
      {TABS.map(t => <button key={t} onClick={() => { setTab(t); setError(""); }} className={`px-4 py-2.5 text-left capitalize ${tab === t ? "btn-primary" : "btn-ghost"}`}>{t}</button>)}
      <button onClick={async () => { await supabase.auth.signOut(); window.location.href = "/"; }} className="btn-ghost px-4 py-2.5 text-left">Sign out</button>
    </aside>
    <section className="min-w-0">
      <h1 className="display mb-6 text-5xl">{tab}</h1>
      {error && <p role="alert" className="mb-4 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {tab === "overview" && <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([k, v]) => <div key={k} className="bg-[var(--mint)] p-5"><div className="text-sm">{k}</div><div className="text-4xl">{v}</div></div>)}</div>
        <div className={panel}><b>Calls, last 7 days</b>
          <div className="mt-4 flex h-40 items-end gap-3">{days.map((d, i) => <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1 text-xs"><span>{d.n}</span><div className="w-full bg-[var(--accent)]" style={{ height: `${(d.n / max) * 75}%` }} /><span className="text-neutral-500">{d.label}</span></div>)}</div>
        </div>
        <div className={panel}><b>Outcomes</b>{Object.entries(OUTCOMES).map(([k, v]) => <div key={k} className="mt-2 flex justify-between text-sm"><span>{v}</span><span>{calls.filter(c => c.outcome === k).length}</span></div>)}</div>
      </div>}
      {tab === "priorities" && <Priorities contacts={contacts} ranked={ranked} setRanked={setRanked} reload={load} onError={setError} />}
      {tab === "contacts" && <Contacts contacts={contacts} reload={load} onError={setError} />}
      {tab === "calls" && <Calls calls={calls} contacts={contacts} reviews={reviews} reload={load} onError={setError} />}
      {tab === "billing" && <div className="grid gap-5">
        <div className={panel}>Current plan: <b>{PLANS[plan].name}</b><div className="mt-1 text-sm">AI actions this month: {used} of {PLANS[plan].actions}</div></div>
        <div className="grid gap-4 md:grid-cols-3">{PAID.map(id => <div key={id} className={panel}>
          <b>{PLANS[id].name}</b><div className="my-2 text-3xl">${PLANS[id].price}/mo</div><div className="mb-4 text-sm">{PLANS[id].actions} AI actions a month</div>
          {plan === id ? <span className="text-sm">Your plan</span>
            : plan === "free" && checkoutUrl(id, user) ? <a href={checkoutUrl(id, user)!} className="mono-btn btn-primary block py-3 text-center">Sign up</a>
            : null}
        </div>)}</div>
        <p className="text-sm text-neutral-500">Your plan changes once Stripe confirms the payment, which can take a minute.</p>
      </div>}
      {tab === "settings" && <form className={`${panel} grid max-w-md gap-3`} onSubmit={async e => {
        e.preventDefault();
        const { error } = await supabase.auth.updateUser({ password });
        setSaved(error ? error.message : "Password updated.");
        if (!error) setPassword("");
      }}>
        <div className="text-sm">Signed in as <b>{user.email}</b></div>
        <input required minLength={6} type="password" placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} className={field} />
        <button className="mono-btn btn-primary py-3">Change password</button>
        {saved && <p className="text-sm">{saved}</p>}
      </form>}
    </section>
  </main>);
}
