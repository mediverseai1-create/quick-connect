"use client";
import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Reset() {
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  return (<main className="mx-auto max-w-md px-6 py-20">
    <h1 className="display text-5xl">New password</h1>
    <form className="mt-8 grid gap-4" onSubmit={async e => {
      e.preventDefault();
      const { error } = await supabase.auth.updateUser({ password });
      setMsg(error ? error.message : "Password updated.");
    }}>
      <input required minLength={6} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="New password" className="border border-neutral-300 p-3" />
      <button className="mono-btn btn-primary py-4">Save password</button>
      {msg && <p className="text-sm">{msg} <Link className="underline" href="/dashboard">Go to dashboard</Link></p>}
    </form></main>);
}
