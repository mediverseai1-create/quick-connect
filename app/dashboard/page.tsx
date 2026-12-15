"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Dashboard() {
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) { window.location.href = "/signin"; return; }
      setEmail(data.session.user.email ?? ""); setReady(true);
    });
  }, []);
  if (!ready) return <main className="p-10">Loading…</main>;
  return (<main className="mx-auto max-w-5xl px-8 py-12">
    <h1 className="display text-5xl">Dashboard</h1>
    <p className="mt-4">Signed in as {email}</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {["Calls today","Meetings booked","Connect rate"].map(k => <div key={k} className="bg-[var(--mint)] p-6"><div className="text-sm">{k}</div><div className="text-4xl">—</div><div className="text-xs">No data yet</div></div>)}
    </div>
    <button onClick={async () => { await supabase.auth.signOut(); window.location.href = "/"; }} className="mono-btn mt-8 border border-[var(--ink)] px-6 py-3">Sign out</button>
  </main>);
}
