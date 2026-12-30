// Raw filings -> clean yearly data + list of issues. The input is never changed.
const TO_CRORE = { rupees: 1e-7, lakhs: 0.01, crores: 1 };

function fixDate(d) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d || "");   // DD/MM/YYYY
  return m ? `${m[3]}-${m[2]}-${m[1]}` : d;
}
const fyStart = fy => Number(fy.slice(0, 4));
const fyName = y => `${y}-${String(y + 1).slice(2)}`;

function cleanFilings(data) {
  const issues = [];
  if (!data || !Array.isArray(data.filings) || data.filings.length === 0)
    return { error: "No filings found.", years: [], events: [], issues };

  // 1. Dates and exact duplicates
  const seen = new Set(), list = [];
  for (const raw of data.filings) {
    if (!raw || !raw.form) { issues.push("A filing has no form type, so it was skipped."); continue; }
    const f = { ...raw, filed: fixDate(raw.filed) };
    if (f.filed !== raw.filed) issues.push(`${f.id}: date ${raw.filed} rewritten as ${f.filed}.`);
    const key = JSON.stringify(Object.entries(f).sort());
    if (seen.has(key)) { issues.push(`${f.id}: filed twice with the same content. Counted once.`); continue; }
    seen.add(key); list.push(f);
  }
  list.sort((a, b) => String(a.filed).localeCompare(String(b.filed)));

  // 2. Accounts: one row per year, the later filing wins
  const byYear = {};
  for (const f of list.filter(f => f.form === "Accounts")) {
    const k = TO_CRORE[f.unit];
    if (!k || typeof f.revenue !== "number" || typeof f.profit !== "number" || !/^\d{4}-\d{2}$/.test(f.financial_year)) {
      issues.push(`${f.id}: accounts are incomplete or unreadable, so they were left out.`); continue;
    }
    const row = { fy: f.financial_year, id: f.id, revenue: f.revenue * k, profit: f.profit * k,
                  original: `${f.revenue} ${f.unit}` };
    const old = byYear[row.fy];
    if (old) {
      row.previous = old;
      issues.push(`FY ${row.fy}: two sets of accounts (${old.id}: ${old.original}, ${row.id}: ${row.original}). Using the later one, ${row.id}.`);
    }
    byYear[row.fy] = row;
  }
  const years = Object.values(byYear).sort((a, b) => a.fy.localeCompare(b.fy));

  // 3. Likely unit mistake: under 1/20th of both neighbours, and fits when multiplied by 100
  for (let i = 1; i < years.length - 1; i++) {
    const [p, c, n] = [years[i - 1], years[i], years[i + 1]];
    const low = Math.min(p.revenue, n.revenue), high = Math.max(p.revenue, n.revenue);
    const fixed = c.revenue * 100;
    if (c.revenue < low / 20 && fixed > low / 2 && fixed < high * 2) {
      c.revenue = fixed; c.profit *= 100; c.corrected = true;
      issues.push(`FY ${c.fy}: filed as ${c.original}, which looks like a unit mistake. Shown as ${fixed.toFixed(2)} crore. Please verify.`);
    }
  }

  // 4. Missing years
  if (years.length)
    for (let y = fyStart(years[0].fy); y <= fyStart(years.at(-1).fy); y++)
      if (!byYear[fyName(y)]) issues.push(`FY ${fyName(y)}: no accounts in this data. Left blank.`);
  const returns = new Set(list.filter(f => f.form === "Annual return").map(f => f.financial_year));
  const noReturn = years.map(r => r.fy).filter(fy => !returns.has(fy));
  if (noReturn.length) issues.push(`No annual return in this data for FY ${noReturn.join(", ")}.`);

  // 5. Loan repaid before it was registered
  for (const paid of list.filter(f => f.form === "Loan repaid")) {
    const loan = list.find(f => f.form === "Loan registered" && f.lender === paid.lender && f.amount_inr === paid.amount_inr);
    const num = f => Number(String(f.id).replace(/\D/g, ""));
    const byId = [...list].sort((a, b) => num(a) - num(b)), i = byId.indexOf(paid);
    const before = byId[i - 1], after = byId[i + 1];
    const year = d => Number(String(d).slice(0, 4));
    const odd = before && after && year(before.filed) - year(paid.filed) > 1 && year(after.filed) - year(paid.filed) > 1;
    const hint = odd ? ` Its ID sits between filings from ${year(before.filed)} and ${year(after.filed)}, so the date may be mistyped.` : "";
    if (!loan || paid.filed < loan.filed)
      issues.push(`${paid.id}: loan shown repaid on ${paid.filed}, ${loan ? "before it was registered on " + loan.filed : "with no matching loan"}. Please verify.` + hint);
  }

  return { years, events: list.filter(f => f.form !== "Accounts"), issues };
}

if (typeof module !== "undefined") module.exports = { cleanFilings };
