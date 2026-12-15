export const products: Record<string, { name: string; tagline: string; points: string[] }> = {
  operator: { name: "Operator", tagline: "Automation that makes every dialing session count.", points: ["Parallel dialing with smart pacing", "Automatic voicemail and gatekeeper handling", "Call notes and CRM sync without typing"] },
  scout: { name: "Scout", tagline: "Start every session with numbers worth calling.", points: ["Verified direct dials", "Fresh contact discovery", "Prioritised call lists per rep"] },
  coach: { name: "Coach", tagline: "Steady, measurable rep improvement at scale.", points: ["Scored call reviews", "Skill trends per rep", "Playbook suggestions after each call"] },
};
export const platform: Record<string, { name: string; tagline: string; points: string[] }> = {
  salesfloor: { name: "Salesfloor", tagline: "One live view of your whole team on the phones.", points: ["Real-time rep status", "Live listen and whisper", "Daily activity leaderboards"] },
  international: { name: "International Calling", tagline: "Reach buyers in more regions with local presence.", points: ["Local caller IDs", "Regional calling-hour rules", "Per-country call quality tracking"] },
  integrations: { name: "Integrations", tagline: "Works with the tools your team already uses.", points: ["CRM sync", "Calendar booking", "Webhooks and exports"] },
  security: { name: "Security & Compliance", tagline: "Built to meet your security review.", points: ["Role-based access", "Call recording consent controls", "Do-not-call list enforcement"] },
};
