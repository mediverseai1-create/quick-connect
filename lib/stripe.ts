import { createHmac, timingSafeEqual } from "node:crypto";
export function verifyStripeSignature(raw: string, header: string | null, secret: string, now = Date.now() / 1000) {
  const parts = (header ?? "").split(",").map(p => p.split("="));
  const t = parts.find(p => p[0] === "t")?.[1];
  if (!t || !(Math.abs(now - Number(t)) <= 300)) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${raw}`).digest();
  return parts.some(([k, v]) => {
    if (k !== "v1" || !v) return false;
    const got = Buffer.from(v, "hex");
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
}
