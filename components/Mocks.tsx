const card = "rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5";
const pill = "rounded-full px-2.5 py-1 text-xs font-medium";

export function ScoutMock() {
  const rows = [["Dana Whitfield", "VP Sales · Northwind", "Verified direct"], ["Luis Ortega", "Head of Ops · Brightly", "Verified direct"], ["Priya Nair", "CRO · Harbor Co", "Checking…"], ["Tom Becker", "Dir. RevOps · Alloy", "Verified mobile"]];
  return (
    <div className={`${card} w-full max-w-md`}>
      <div className="mb-3 flex items-center justify-between"><b>Today&apos;s call list</b><span className="mono-btn text-[10px] text-neutral-500">24 ranked</span></div>
      {rows.map(([n, r, s], i) => (
        <div key={n} className="flex items-center justify-between border-t border-neutral-100 py-3 text-sm">
          <div><div className="font-medium">{i + 1}. {n}</div><div className="text-xs text-neutral-500">{r}</div></div>
          <span className={`${pill} ${s.startsWith("Check") ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>{s}</span>
        </div>))}
    </div>);
}

export function OperatorMock() {
  const lines = [["Line 1", "Ringing", "bg-neutral-100"], ["Line 2", "Voicemail skipped", "bg-neutral-100"], ["Line 3", "Live answer", "bg-emerald-100 text-emerald-800"], ["Line 4", "Gatekeeper", "bg-amber-100 text-amber-800"]];
  return (
    <div className={`${card} w-full max-w-md`}>
      <div className="mb-3 flex items-center justify-between"><b>Dial session</b><span className={`${pill} bg-[var(--ink)] text-[var(--lime)]`}>● Live</span></div>
      <div className="grid grid-cols-2 gap-3">
        {lines.map(([l, s, c]) => <div key={l} className="rounded border border-neutral-100 p-3 text-sm"><div className="text-xs text-neutral-500">{l}</div><span className={`${pill} ${c} mt-1 inline-block`}>{s}</span></div>)}
      </div>
      <div className="mt-4 text-xs text-neutral-500">Connected to rep in 4 seconds</div>
    </div>);
}

export function CoachMock() {
  const skills = [["Opening", 82], ["Discovery", 64], ["Objections", 71], ["Next step", 90]] as const;
  return (
    <div className={`${card} w-full max-w-md`}>
      <div className="mb-3 flex items-center justify-between"><b>Call review</b><span className={`${pill} bg-emerald-100 text-emerald-800`}>4.0 / 5</span></div>
      {skills.map(([n, v]) => (
        <div key={n} className="mb-3 text-sm"><div className="mb-1 flex justify-between"><span>{n}</span><span className="text-neutral-500">{v}</span></div>
          <div className="h-2 rounded bg-neutral-100"><div className="h-2 rounded bg-[var(--accent)]" style={{ width: `${v}%` }} /></div></div>))}
      <div className="rounded bg-[var(--cream)] p-3 text-xs">Tip: ask one more follow-up before pitching.</div>
    </div>);
}
