"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { checkoutUrl, PAID } from "@/lib/plans";

// Visitors create an account first, so that each payment can be matched to it.
export default function PricingCta({ plan }: { plan: (typeof PAID)[number] }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { if (data.session) setUrl(checkoutUrl(plan, { id: data.session.user.id, email: data.session.user.email ?? "" })); });
  }, [plan]);
  return <a href={url ?? `/signup?plan=${plan}`} className="mono-btn btn-primary block py-4 text-center">Sign up</a>;
}
