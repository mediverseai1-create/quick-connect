export function parseCsv(text: string): string[][] {
  const rows: string[][] = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], row = rows[rows.length - 1];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
      else if (c === '"') quoted = false;
      else row[row.length - 1] += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  return rows.filter(r => r.some(v => v.trim()));
}
// The leading quote stops spreadsheets from running a cell as a formula.
export function toCsv(rows: (string | number)[][]) {
  return rows.map(r => r.map(v => {
    const s = String(v);
    const risky = /^[=+\-@\t\r]/.test(s) && !/^\+[\d ()-]+$/.test(s);
    return `"${(risky ? "'" + s : s).replace(/"/g, '""')}"`;
  }).join(",")).join("\n");
}
export function download(name: string, rows: (string | number)[][]) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv" }));
  a.download = name; a.click(); URL.revokeObjectURL(a.href);
}
