"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Contact, panel } from "./types";

export type Ranked = { id: string; score: number; reason: string; action: string };

export default function Priorities({ contacts, ranked, setRanked, reload, onError }: { contacts: Contact[]; ranked: Ranked[]; setRanked: (r: Ranked[]) => void; reload: () => void; onError: (m: string) => void }) {
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true); onError("");
    const { data } = await supabase.auth.getSession();
    const res = await fetch("/api/prioritize", { method: "POST", headers: { Authorization: `Bearer ${data.session?.access_token}` }, signal: AbortSignal.timeout(60000) }).catch(() => null);
    const json = await res?.json().catch(() => null);
    setBusy(false);
    if (!res?.ok) return onError(json?.error ?? "The AI ranking did not complete. Try again in a moment.");
    setRanked(json.ranked); reload();
  }
  return (<div className="grid gap-4">
    <div className={panel}>
      <p className="mb-4 text-sm">Scout ranks up to 50 of your newest contacts from their call history. Operator decides the next action for each. One run uses one AI action.</p>
      <button disabled={busy || !contacts.length} onClick={run} className="mono-btn btn-primary px-5 py-3 disabled:opacity-50">{busy ? "Ranking" : "Rank my pipeline"}</button>
      {!contacts.length && <p className="mt-3 text-sm text-neutral-500">Add contacts in the Contacts tab to start.</p>}
    </div>
    {ranked.map((r, i) => { const c = contacts.find(x => x.id === r.id); return c && (
      <article key={r.id} className={panel}>
        <div className="flex justify-between gap-3"><b>{i + 1}. {c.name}{c.company && `, ${c.company}`}</b><span className="text-sm">Score {r.score}</span></div>
        <p className="mt-2 text-sm text-[var(--teal)]">{r.reason}</p>
        <p className="mt-2 bg-[var(--mint)] p-3 text-sm"><b>Next action:</b> {r.action}</p>
      </article>); })}
  </div>);
}
