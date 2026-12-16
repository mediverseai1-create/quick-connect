const card = "w-full max-w-md rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5";
const pill = "rounded-full px-2.5 py-1 text-xs font-medium";
const Head = ({ title }: { title: string }) => <div className="mb-3 flex items-center justify-between gap-2"><b>{title}</b><span className="mono-btn text-[10px] text-neutral-500">Sample data</span></div>;

export function ScoutMock() {
  const rows = [["Northwind Logistics", "Budget confirmed", 92], ["Brightly Health", "Demo requested", 81], ["Harbor Freight Co", "Awaiting sign-off", 64], ["Alloy Systems", "No reply in 3 weeks", 28]] as const;
  return (
    <div className={card}>
      <Head title="Ranked pipeline" />
      {rows.map(([n, r, s]) => (
        <div key={n} className="flex items-center justify-between gap-3 border-t border-neutral-100 py-3 text-sm">
          <div><div className="font-medium">{n}</div><div className="text-xs text-neutral-500">{r}</div></div>
          <span className={`${pill} ${s > 70 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{s}</span>
        </div>))}
    </div>);
}

export function OperatorMock() {
  const rows = [["Northwind Logistics", "Send the pricing proposal today"], ["Brightly Health", "Confirm the demo with the operations lead"], ["Harbor Freight Co", "Request a meeting with the budget owner"]];
  return (
    <div className={card}>
      <Head title="Next actions" />
      {rows.map(([n, a]) => <div key={n} className="border-t border-neutral-100 py-3 text-sm"><div className="text-xs text-neutral-500">{n}</div><div className="font-medium">{a}</div></div>)}
    </div>);
}

export function CoachMock() {
  const skills = [["Opening", 82], ["Discovery", 64], ["Objections", 71], ["Next step", 90]] as const;
  return (
    <div className={card}>
      <Head title="Call review" />
      {skills.map(([n, v]) => (
        <div key={n} className="mb-3 text-sm"><div className="mb-1 flex justify-between"><span>{n}</span><span className="text-neutral-500">{v}</span></div>
          <div className="h-2 rounded bg-neutral-100"><div className="h-2 rounded bg-[var(--accent)]" style={{ width: `${v}%` }} /></div></div>))}
      <div className="rounded bg-[var(--cream)] p-3 text-xs">Quantify the cost of the problem before presenting the product.</div>
    </div>);
}
