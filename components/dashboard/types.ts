export type Contact = { id: string; name: string; company: string; title: string; phone: string; created_at: string };
export type Review = { call_id: string; score: number; summary: string; tips: string[] };
export type Call = { id: string; contact_id: string | null; outcome: string; duration_sec: number; notes: string; created_at: string };
export const OUTCOMES: Record<string, string> = { no_answer: "No answer", voicemail: "Voicemail", connected: "Connected", meeting_booked: "Meeting booked", not_interested: "Not interested" };
export const field = "border border-neutral-300 p-2.5 text-sm";
export const panel = "border border-neutral-200 p-5";
