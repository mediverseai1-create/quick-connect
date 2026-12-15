"use client";
import { useState } from "react";
import Link from "next/link";
import { supabase, supabaseConfigured } from "@/lib/supabase";

export default function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const title = mode === "signin" ? "Sign in" : "Sign up";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseConfigured) return setMsg("Authentication is not configured yet. Set the Supabase environment variables.");
    setBusy(true); setMsg("");
    const { data, error } = mode === "signin"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (error) return setMsg(error.message);
    if (mode === "signup" && !data.session) return setMsg("Check your email to confirm your account.");
    window.location.href = "/dashboard";
  }
  async function reset() {
    if (!email) return setMsg("Enter your email first.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/signin" });
    setMsg(error ? error.message : "Password reset email sent.");
  }
  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <h1 className="display text-5xl">{title}</h1>
      <form onSubmit={submit} className="mt-8 grid gap-4">
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="border border-neutral-300 p-3" />
        <input required minLength={6} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="border border-neutral-300 p-3" />
        <button disabled={busy} className="mono-btn bg-[var(--ink)] py-4 text-white disabled:opacity-60">{busy ? "Please wait…" : title}</button>
        {mode === "signin" && <button type="button" onClick={reset} className="text-left text-sm underline">Forgot password?</button>}
        {msg && <p className="text-sm text-red-700">{msg}</p>}
      </form>
      <p className="mt-6 text-sm">{mode === "signin" ? <>New here? <Link className="underline" href="/signup">Sign up</Link></> : <>Have an account? <Link className="underline" href="/signin">Sign in</Link></>}</p>
    </main>);
}
