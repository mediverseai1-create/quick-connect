"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { download } from "@/lib/csv";
import { Call, Contact, Review, OUTCOMES, field, panel } from "./types";

const empty = { contact_id: "", outcome: "connected", minutes: "", notes: "" };

export default function Calls({ calls, contacts, reviews, reload, onError }: { calls: Call[]; contacts: Contact[]; reviews: Review[]; reload: () => void; onError: (m: string) => void }) {
  const [form, setForm] = useState(empty);
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState("");
  const name = (id: string | null) => contacts.find(c => c.id === id)?.name ?? "Unknown contact";
  const shown = calls.filter(c => !filter || c.outcome === filter);

  async function log(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("calls").insert({ contact_id: form.contact_id || null, outcome: form.outcome, duration_sec: Math.round(Number(form.minutes || 0) * 60), notes: form.notes });
    if (error) return onError(error.message);
    onError(""); setForm(empty); reload();
  }
  async function review(id: string) {
    setBusy(id); onError("");
    const { data } = await supabase.auth.getSession();
    const res = await fetch("/api/coach", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token}` }, body: JSON.stringify({ callId: id }) }).catch(() => null);
    setBusy("");
    if (!res?.ok) return onError((await res?.json().catch(() => null))?.error ?? "The AI review failed.");
    reload();
  }
  async function remove(id: string) {
    if (!confirm("Delete this call?")) return;
    const { error } = await supabase.from("calls").delete().eq("id", id);
    if (error) onError(error.message); else reload();
  }
  const options = Object.entries(OUTCOMES).map(([k, v]) => <option key={k} value={k}>{v}</option>);
  return (<div className="grid gap-5">
    <form onSubmit={log} className={`${panel} grid gap-3 md:grid-cols-3`}>
      <select value={form.contact_id} onChange={e => setForm({ ...form, contact_id: e.target.value })} className={field}><option value="">No contact</option>{contacts.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      <select value={form.outcome} onChange={e => setForm({ ...form, outcome: e.target.value })} className={field}>{options}</select>
      <input type="number" min={0} max={600} step="0.1" placeholder="Minutes" value={form.minutes} onChange={e => setForm({ ...form, minutes: e.target.value })} className={field} />
      <textarea maxLength={20000} rows={5} placeholder="Notes or transcript (used for the AI review)" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className={`${field} md:col-span-3`} />
      <button className="mono-btn btn-primary py-2.5">Log call</button>
    </form>
    <div className="flex flex-wrap gap-3">
      <select value={filter} onChange={e => setFilter(e.target.value)} className={field}><option value="">All outcomes</option>{options}</select>
      <button onClick={() => download("calls.csv", [["date", "contact", "outcome", "seconds", "notes"], ...shown.map(c => [c.created_at, name(c.contact_id), OUTCOMES[c.outcome], c.duration_sec, c.notes])])} className="mono-btn btn-ghost border border-neutral-300 px-4 py-2.5">Export</button>
    </div>
    {shown.map(c => {
      const r = reviews.find(x => x.call_id === c.id);
      return (<article key={c.id} className={panel}>
        <div className="flex flex-wrap justify-between gap-2"><b>{name(c.contact_id)} · {OUTCOMES[c.outcome]}</b><span className="text-sm text-neutral-500">{new Date(c.created_at).toLocaleString()} · {(c.duration_sec / 60).toFixed(1)} min</span></div>
        {c.notes && <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm">{c.notes}</p>}
        {r && <div className="mt-3 bg-[var(--mint)] p-4 text-sm"><b>AI review: {r.score} / 5</b><p className="mt-1">{r.summary}</p><ul className="mt-2 list-disc pl-5">{r.tips.map((t, i) => <li key={i}>{t}</li>)}</ul></div>}
        <div className="mt-3 flex gap-4 text-sm">
          <button disabled={!!busy} onClick={() => review(c.id)} className="underline disabled:opacity-50">{busy === c.id ? "Reviewing…" : r ? "Review again" : "Get AI review"}</button>
          <button className="text-red-700" onClick={() => remove(c.id)}>Delete</button>
        </div>
      </article>);
    })}
    {!shown.length && <p className="text-neutral-500">No calls found.</p>}
  </div>);
}
