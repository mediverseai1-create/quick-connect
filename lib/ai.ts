// Server only: shared session, quota and model handling for the AI routes.
import { createClient } from "@supabase/supabase-js";
import { admin } from "@/lib/admin";
import { PLANS, activePlan, monthStart } from "@/lib/plans";

export const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function session(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!token) return { response: fail("Sign in to continue.", 401) };
  const db = admin();
  const { data } = await db.auth.getUser(token);
  if (!data.user) return { response: fail("Your session expired. Sign in again.", 401) };
  // Queries made with this client are limited by row level security.
  const asUser = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false },
  });
  return { uid: data.user.id, db, asUser };
}

// Reserves one AI action before calling the model, so parallel requests cannot exceed the plan.
export async function reserve(db: ReturnType<typeof admin>, uid: string) {
  const { data: sub } = await db.from("subscriptions").select("plan, status").eq("user_id", uid).maybeSingle();
  const limit = PLANS[activePlan(sub)].actions;
  const { data: slot, error } = await db.from("ai_usage").insert({ user_id: uid }).select("id").single();
  if (error) return { response: fail("The service is temporarily unavailable.", 500) };
  const release = async () => { await db.from("ai_usage").delete().eq("id", slot.id); };
  const { count } = await db.from("ai_usage").select("id", { count: "exact", head: true }).eq("user_id", uid).gte("created_at", monthStart());
  if ((count ?? 0) > limit) {
    await release();
    return { response: fail(`You have used all ${limit} AI actions this month. Upgrade your plan in Billing.`, 402) };
  }
  return { release };
}

export async function generateJson(system: string, prompt: string, schema: object) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is missing");
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: "application/json", responseSchema: schema },
  });
  let last: unknown;
  // Overload and timeouts are common enough to try a second, lighter model.
  for (const model of [process.env.GEMINI_MODEL || "gemini-flash-latest", "gemini-flash-lite-latest"]) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, signal: AbortSignal.timeout(20000), body,
      });
      if (!res.ok) throw new Error(`Gemini ${res.status} from ${model}`);
      return JSON.parse((await res.json()).candidates[0].content.parts[0].text);
    } catch (e) { last = e; console.warn(String(e)); }
  }
  throw last;
}
