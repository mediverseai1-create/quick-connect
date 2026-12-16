"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { parseCsv, download } from "@/lib/csv";
import { Contact, field, panel } from "./types";

const empty = { name: "", company: "", title: "", phone: "" };

export default function Contacts({ contacts, reload, onError }: { contacts: Contact[]; reload: () => void; onError: (m: string) => void }) {
  const [form, setForm] = useState(empty);
  const [q, setQ] = useState("");
  const shown = contacts.filter(c => `${c.name} ${c.company} ${c.title} ${c.phone}`.toLowerCase().includes(q.toLowerCase()));

  async function add(rows: typeof empty[]) {
    const { error } = await supabase.from("contacts").insert(rows);
    if (error) return onError(error.message);
    onError(""); setForm(empty); reload();
  }
  async function importFile(file: File) {
    if (file.size > 1_000_000) return onError("CSV must be under 1 MB.");
    const [head, ...body] = parseCsv(await file.text());
    const cols = (head ?? []).map(h => h.replace(/^﻿/, "").trim().toLowerCase());
    if (!cols.includes("name")) return onError("CSV needs a header row with a name column (company, title, phone are optional).");
    const get = (r: string[], k: string, max = 120) => (r[cols.indexOf(k)] ?? "").trim().slice(0, max);
    const rows = body.map(r => ({ name: get(r, "name"), company: get(r, "company"), title: get(r, "title"), phone: get(r, "phone", 40) })).filter(r => r.name);
    if (!rows.length) return onError("No rows with a name were found.");
    if (rows.length > 500) return onError("Import up to 500 contacts at a time.");
    add(rows);
  }
  async function remove(c: Contact) {
    if (!confirm(`Delete ${c.name}?`)) return;
    const { error } = await supabase.from("contacts").delete().eq("id", c.id);
    if (error) onError(error.message); else reload();
  }
  return (<div className="grid gap-5">
    <form onSubmit={e => { e.preventDefault(); add([form]); }} className={`${panel} grid gap-3 md:grid-cols-5`}>
      {(["name", "company", "title", "phone"] as const).map(k => <input key={k} required={k === "name"} maxLength={k === "phone" ? 40 : 120} placeholder={k[0].toUpperCase() + k.slice(1)} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} className={field} />)}
      <button className="mono-btn btn-primary py-2.5">Add contact</button>
    </form>
    <div className="flex flex-wrap items-center gap-3">
      <input placeholder="Search contacts" value={q} onChange={e => setQ(e.target.value)} className={field} />
      <label className="mono-btn btn-ghost cursor-pointer border border-neutral-300 px-4 py-2.5">Import CSV<input type="file" accept=".csv" hidden onChange={e => { const f = e.target.files?.[0]; if (f) importFile(f); e.target.value = ""; }} /></label>
      <button onClick={() => download("contacts.csv", [["name", "company", "title", "phone"], ...shown.map(c => [c.name, c.company, c.title, c.phone])])} className="mono-btn btn-ghost border border-neutral-300 px-4 py-2.5">Export</button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr className="border-b text-neutral-500"><th className="py-2">Name</th><th>Company</th><th>Title</th><th>Phone</th><th /></tr></thead>
        <tbody>{shown.map(c => <tr key={c.id} className="border-b border-neutral-100">
          <td className="py-2.5 font-medium">{c.name}</td><td>{c.company}</td><td>{c.title}</td>
          <td>{c.phone && <a className="underline" href={`tel:${c.phone.replace(/[^\d+]/g, "")}`}>{c.phone}</a>}</td>
          <td><button className="text-red-700" onClick={() => remove(c)}>Delete</button></td>
        </tr>)}</tbody>
      </table>
      {!shown.length && <p className="py-6 text-neutral-500">No contacts found.</p>}
    </div>
  </div>);
}
