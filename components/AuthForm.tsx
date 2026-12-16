"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Logo from "./Logo";

const field = "border border-neutral-300 p-3";
function destination() {
  const plan = new URLSearchParams(window.location.search).get("plan");
  return plan && /^(starter|growth|scale)$/.test(plan) ? `/dashboard?tab=billing&plan=${plan}` : "/dashboard";
}
const friendly = (m: string) => /fetch|abort|timeout|network/i.test(m) ? "We could not reach the service. Check your connection and try again." : m;

export default function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok?: boolean }>({ text: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.get("error_description")) setMsg({ text: hash.get("error_description")! });
    supabase.auth.getSession().then(({ data }) => { if (data.session) window.location.replace(destination()); });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg({ text: "" });
    try {
      const { data, error } = mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + destination() } });
      if (error) setMsg({ text: friendly(error.message) });
      else if (!data.session) setMsg({ ok: true, text: "Check your email and open the confirmation link to activate your account." });
      else { window.location.href = destination(); return; }
    } catch { setMsg({ text: friendly("network") }); }
    setBusy(false);
  }
  async function reset() {
    if (!email) return setMsg({ text: "Enter your email address first." });
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/reset-password" });
    setMsg(error ? { text: friendly(error.message) } : { ok: true, text: "Check your email for the password reset link." });
  }
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <Logo />
      <h1 className="display mt-6 text-5xl">{mode === "signin" ? "Sign in" : "Create account"}</h1>
      <form onSubmit={submit} className="mt-8 grid gap-4">
        <input required type="email" autoComplete="email" aria-label="Work email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Work email" className={field} />
        <input required minLength={6} type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} aria-label="Password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (6 characters or more)" className={field} />
        <button disabled={busy} className="mono-btn btn-primary py-4 disabled:opacity-60">{mode === "signin" ? "Sign in" : "Create account"}</button>
        {mode === "signin" && <a href="#" onClick={e => { e.preventDefault(); reset(); }} className="text-sm underline">Forgot password?</a>}
        {msg.text && <p role="status" className={`text-sm ${msg.ok ? "text-emerald-800" : "text-red-700"}`}>{msg.text}</p>}
      </form>
      <p className="mt-6 text-sm">{mode === "signin" ? <>New to QuickConnect? <Link className="underline" href="/signup">Create account</Link></> : <>Already have an account? <Link className="underline" href="/signin">Sign in</Link></>}</p>
    </main>);
}
