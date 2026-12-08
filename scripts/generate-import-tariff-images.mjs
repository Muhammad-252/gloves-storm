/**
 * Draws the original infographics for the import duties article series (charts, timelines,
 * an Incoterms matrix and a garment label diagram) as SVG, then saves them as WebP in
 * public/images/journal/import-tariffs/. Same frame, colours and fonts as the team uniform
 * series (scripts/generate-team-uniform-images.mjs). Garment prices come from
 * src/lib/data/priceList.ts; duty rates are the 2026 rates quoted in the articles.
 *
 *   node scripts/generate-import-tariff-images.mjs
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const OUT = path.join("public", "images", "journal", "import-tariffs");
fs.mkdirSync(OUT, { recursive: true });

const W = 1200;
const H = 675;
const INK = "#141414";
const MUTED = "#6b6b6b";
const BG = "#F6F4EF";
const GOLD = "#FFB900";
const BRONZE = "#8a7a52";
const LINE = "#dcd8cf";
const FONT = "Arial, Helvetica, sans-serif";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const money = (n) => `$${n.toFixed(2)}`;
const t = (x, y, s, size = 18, opts = {}) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${opts.bold ? 700 : 400}" fill="${opts.fill || INK}"${opts.anchor ? ` text-anchor="${opts.anchor}"` : ""}>${esc(s)}</text>`;

function frame(title, subtitle, body, footer = "Gloves Storm import guides · rates as of December 2026") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect x="0" y="0" width="${W}" height="10" fill="${GOLD}"/>
  ${t(60, 78, title, 38, { bold: true })}
  ${subtitle ? t(60, 116, subtitle, 20, { fill: MUTED }) : ""}
  ${body}
  <line x1="60" y1="${H - 52}" x2="${W - 60}" y2="${H - 52}" stroke="${LINE}" stroke-width="1.5"/>
  ${t(60, H - 22, "GLOVES STORM", 17, { bold: true })}
  ${t(W - 60, H - 22, `${footer} · glovesstorm.com`, 16, { fill: MUTED, anchor: "end" })}
</svg>`;
}

function legend(items, y = H - 92) {
  let x = 60;
  let out = "";
  for (const [color, label] of items) {
    out += `<rect x="${x}" y="${y}" width="18" height="18" rx="3" fill="${color}"/>`;
    out += t(x + 26, y + 15, label, 18);
    x += 40 + label.length * 9.5;
  }
  return out;
}

/** Horizontal timeline with alternating labels above and below the line. */
function timeline(events, highlight = []) {
  const x0 = 110;
  const x1 = W - 110;
  const y = 360;
  const step = (x1 - x0) / (events.length - 1);
  let body = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${INK}" stroke-width="6"/>`;
  events.forEach((e, i) => {
    const x = x0 + i * step;
    const hl = highlight.includes(i);
    const up = i % 2 === 0;
    body += `<line x1="${x}" y1="${y}" x2="${x}" y2="${up ? y - 52 : y + 52}" stroke="${INK}" stroke-width="2"/>`;
    body += `<circle cx="${x}" cy="${y}" r="16" fill="${hl ? GOLD : INK}" stroke="${INK}" stroke-width="4"/>`;
    const ty = up ? y - 150 : y + 88;
    body += t(x, ty, e.date, 19, { bold: true, anchor: "middle", fill: hl ? INK : INK });
    e.lines.forEach((l, j) => {
      body += t(x, ty + 26 + j * 22, l, 16, { anchor: "middle", fill: MUTED });
    });
  });
  return body;
}

const images = {};

// ------------------------------------------------------------------ 1. Pillar hero
// Duty on a $28 heavyweight hoodie (300+ price) by market and origin
images["clothing-import-duty-usa-eu-uk"] = (() => {
  const rows = [
    { name: "USA", sub: "from Pakistan · 16.5% MFN + 10% Sec. 301", rate: 26.5, color: INK },
    { name: "EU", sub: "from Pakistan · GSP+ (fabric knitted in Pakistan)", rate: 0, color: GOLD },
    { name: "UK", sub: "from Pakistan · DCTS Enhanced Preferences", rate: 0, color: GOLD },
    { name: "EU / UK", sub: "from China · standard 12% duty", rate: 12, color: BRONZE },
  ];
  const left = 520;
  const right = W - 190;
  const max = 30;
  let body = "";
  rows.forEach((r, i) => {
    const y = 160 + i * 92;
    body += t(60, y + 24, r.name, 26, { bold: true });
    body += t(60, y + 52, r.sub, 17, { fill: MUTED });
    const w = Math.max(6, ((right - left) * r.rate) / max);
    body += `<rect x="${left}" y="${y + 6}" width="${w}" height="40" rx="6" fill="${r.color}"/>`;
    const duty = (28 * r.rate) / 100;
    body += t(left + w + 14, y + 34, r.rate === 0 ? "0% · $0.00" : `${r.rate}% · ${money(duty)}`, 22, { bold: true });
  });
  body += t(60, H - 78, "Duty on one 450 gsm cotton hoodie with a $28.00 factory price (in the EU and UK, duty is charged on price + freight).", 17, { fill: MUTED });
  return frame("Import duty on the same hoodie, by market", "Where your clothing lands changes the duty more than anything else", body);
})();

// ------------------------------------------------------------------ 2. Pillar: landed cost USA vs EU
images["landed-cost-usa-vs-eu"] = (() => {
  // per hoodie, 300 pcs: factory 28, freight 4.20, insurance 0.15, broker 0.42, US duty 7.42, MPF 0.12
  const cols = [
    { name: "USA", parts: [[28, INK], [7.42, "#c92a2a"], [4.2, BRONZE], [0.69, "#adb5bd"]], total: 40.31 },
    { name: "EU (GSP+)", parts: [[28, INK], [0, "#c92a2a"], [4.2, BRONZE], [0.57, "#adb5bd"]], total: 32.77 },
    { name: "EU (China, 12%)", parts: [[28, INK], [3.88, "#c92a2a"], [4.2, BRONZE], [0.57, "#adb5bd"]], total: 36.65 },
  ];
  const base = 560;
  const scale = 8;
  const bw = 170;
  let body = "";
  cols.forEach((c, i) => {
    const x = 180 + i * 300;
    let y = base;
    for (const [v, color] of c.parts) {
      const h = v * scale;
      if (h > 0) body += `<rect x="${x}" y="${y - h}" width="${bw}" height="${h}" fill="${color}"/>`;
      y -= h;
    }
    body += t(x + bw / 2, y - 14, money(c.total), 26, { bold: true, anchor: "middle" });
    body += t(x + bw / 2, base + 30, c.name, 20, { bold: true, anchor: "middle" });
  });
  body += legend([[INK, "Factory price"], ["#c92a2a", "Import duty"], [BRONZE, "Air freight"], ["#adb5bd", "Insurance, fees, broker"]], 140);
  return frame("Landed cost per hoodie: USA vs EU", "300 heavyweight hoodies at $28, air freight, before VAT and sales tax", body);
})();

// ------------------------------------------------------------------ 3. US: duty by garment
images["us-duty-by-garment-pakistan"] = (() => {
  const rows = [
    { name: "Heavyweight T-shirt", sub: "cotton knit · 6109.10", mfn: 16.5 },
    { name: "Heavyweight hoodie", sub: "cotton knit · 6110.20", mfn: 16.5 },
    { name: "Sweatpants / joggers", sub: "men's cotton knit · 6103.42", mfn: 16.1 },
    { name: "Sports bra", sub: "6212.10", mfn: 16.9 },
    { name: "Leggings", sub: "women's synthetic knit · 6104.63", mfn: 28.2 },
    { name: "Soccer / basketball jersey", sub: "polyester knit · 6110.30", mfn: 32 },
  ];
  const left = 470;
  const right = W - 170;
  const max = 45;
  let body = "";
  rows.forEach((r, i) => {
    const y = 150 + i * 66;
    body += t(60, y + 22, r.name, 21, { bold: true });
    body += t(60, y + 45, r.sub, 15, { fill: MUTED });
    const w1 = ((right - left) * r.mfn) / max;
    const w2 = ((right - left) * 10) / max;
    body += `<rect x="${left}" y="${y + 6}" width="${w1}" height="34" rx="4" fill="${INK}"/>`;
    body += `<rect x="${left + w1}" y="${y + 6}" width="${w2}" height="34" fill="${GOLD}"/>`;
    body += t(left + w1 + w2 + 12, y + 31, `${(r.mfn + 10).toFixed(1)}%`, 21, { bold: true });
  });
  body += legend([[INK, "Normal (MFN) duty"], [GOLD, "Section 301 tariff on Pakistan, +10%"]]);
  return frame("US duty on clothing from Pakistan, by garment", "Approximate total duty from July 24, 2026 · check your exact 10-digit HTS code", body);
})();

// ------------------------------------------------------------------ 4. US tariff timeline
images["us-tariff-timeline-2025-2026"] = frame(
  "How US tariffs on Pakistani clothing changed",
  "August 2025 to today: what was added, removed and replaced",
  timeline(
    [
      { date: "Aug 7, 2025", lines: ["19% IEEPA 'reciprocal'", "tariff on Pakistan"] },
      { date: "Aug 29, 2025", lines: ["$800 de minimis ends:", "every parcel pays duty"] },
      { date: "Feb 20, 2026", lines: ["Supreme Court strikes", "down IEEPA tariffs"] },
      { date: "Feb 24, 2026", lines: ["10% Section 122", "surcharge (150 days)"] },
      { date: "Apr 20, 2026", lines: ["CBP opens CAPE refunds", "for IEEPA duties paid"] },
      { date: "Jul 24, 2026", lines: ["10% Section 301 tariff", "on Pakistan starts"] },
    ],
    [5]
  )
);

// ------------------------------------------------------------------ 5. EU/UK hero: duty on €10,000
images["eu-duty-pakistan-vs-china"] = (() => {
  const rows = [
    { name: "Pakistan → EU", sub: "GSP+, origin rules met", v: 0, color: GOLD },
    { name: "Pakistan → UK", sub: "DCTS Enhanced Preferences", v: 0, color: GOLD },
    { name: "China → EU or UK", sub: "standard duty, 12%", v: 1200, color: INK },
    { name: "Pakistan, rules not met", sub: "e.g. imported fabric, no REX", v: 1200, color: BRONZE },
  ];
  const left = 480;
  const right = W - 200;
  const max = 1400;
  let body = "";
  rows.forEach((r, i) => {
    const y = 160 + i * 92;
    body += t(60, y + 24, r.name, 25, { bold: true });
    body += t(60, y + 52, r.sub, 17, { fill: MUTED });
    const w = Math.max(6, ((right - left) * r.v) / max);
    body += `<rect x="${left}" y="${y + 6}" width="${w}" height="40" rx="6" fill="${r.color}"/>`;
    body += t(left + w + 14, y + 34, r.v === 0 ? "€0 duty" : `€${r.v.toLocaleString("en-US")} duty`, 22, { bold: true });
  });
  body += t(60, H - 78, "Duty on a €10,000 (CIF) shipment of knitted clothing. Import VAT applies in every case; VAT-registered firms reclaim it.", 17, { fill: MUTED });
  return frame("EU and UK duty on €10,000 of clothing", "The 0% rate only applies when the goods meet the origin rules", body);
})();

// ------------------------------------------------------------------ 6. GSP+ origin diagram
images["gsp-plus-origin-rule"] = (() => {
  const box = (x, y, w, label, sub, fill, color = INK) =>
    `<rect x="${x}" y="${y}" width="${w}" height="92" rx="14" fill="${fill}" stroke="${INK}" stroke-width="3"/>` +
    t(x + w / 2, y + 40, label, 22, { bold: true, anchor: "middle", fill: color }) +
    t(x + w / 2, y + 68, sub, 16, { anchor: "middle", fill: color === "#fff" ? "#e9ecef" : MUTED });
  const arrow = (x1, x2, y) =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 12}" y2="${y}" stroke="${INK}" stroke-width="4"/><path d="M ${x2 - 14},${y - 10} L ${x2},${y} L ${x2 - 14},${y + 10} Z" fill="${INK}"/>`;
  let body = "";
  // Row 1: qualifies
  body += t(60, 180, "QUALIFIES FOR 0%", 20, { bold: true });
  body += box(60, 200, 230, "Yarn", "any origin", "#fff");
  body += arrow(290, 350, 246);
  body += box(350, 200, 260, "Knitting the fabric", "in Pakistan", GOLD);
  body += arrow(610, 670, 246);
  body += box(670, 200, 260, "Cutting & sewing", "in Pakistan", GOLD);
  body += arrow(930, 990, 246);
  body += `<circle cx="1050" cy="246" r="46" fill="${INK}"/>` + t(1050, 256, "0%", 30, { bold: true, anchor: "middle", fill: GOLD });
  // Row 2: does not qualify
  body += t(60, 380, "DOES NOT QUALIFY IN THE EU", 20, { bold: true });
  body += box(60, 400, 550, "Ready-made fabric imported", "e.g. polyester knitted in China", "#fff");
  body += arrow(610, 670, 446);
  body += box(670, 400, 260, "Cutting & sewing", "in Pakistan", "#fff");
  body += arrow(930, 990, 446);
  body += `<circle cx="1050" cy="446" r="46" fill="#fff" stroke="${INK}" stroke-width="3"/>` + t(1050, 456, "12%", 28, { bold: true, anchor: "middle" });
  body += t(60, H - 78, "EU GSP+ rule for knitted clothing (chapter 61): two processing steps in Pakistan. Regional cumulation can count some inputs; ask your broker.", 17, { fill: MUTED });
  return frame("The GSP+ 'double transformation' rule", "Where the fabric is knitted decides whether clothing enters the EU at 0%", body);
})();

// ------------------------------------------------------------------ 7. Landed cost hero: hoodie waterfall USA
images["landed-cost-hoodie-usa"] = (() => {
  const steps = [
    { name: "Factory price", v: 28.0, color: INK },
    { name: "Air freight", v: 4.2, color: BRONZE },
    { name: "Insurance", v: 0.15, color: "#adb5bd" },
    { name: "Duty 26.5%", v: 7.42, color: "#c92a2a" },
    { name: "MPF + broker", v: 0.54, color: "#adb5bd" },
  ];
  const total = steps.reduce((s, x) => s + x.v, 0);
  const base = 560;
  const scale = 9.5;
  const bw = 120;
  let body = "";
  let acc = 0;
  steps.forEach((s, i) => {
    const x = 90 + i * 168;
    const y = base - (acc + s.v) * scale;
    body += `<rect x="${x}" y="${y}" width="${bw}" height="${s.v * scale}" fill="${s.color}"/>`;
    body += t(x + bw / 2, y - 10, `+${money(s.v)}`, 19, { bold: true, anchor: "middle" });
    body += t(x + bw / 2, base + 28, s.name, 17, { bold: true, anchor: "middle" });
    if (i < steps.length - 1) {
      const ny = base - (acc + s.v) * scale;
      body += `<line x1="${x + bw}" y1="${ny}" x2="${x + 168}" y2="${ny}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    }
    acc += s.v;
  });
  const tx = 90 + steps.length * 168;
  body += `<rect x="${tx}" y="${base - total * scale}" width="${bw}" height="${total * scale}" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`;
  body += t(tx + bw / 2, base - total * scale - 10, money(total), 24, { bold: true, anchor: "middle" });
  body += t(tx + bw / 2, base + 28, "Landed cost", 17, { bold: true, anchor: "middle" });
  return frame("From $28 factory price to $40.31 landed", "One heavyweight hoodie, 300 pieces, Sialkot to a US warehouse by air", body);
})();

// ------------------------------------------------------------------ 8. Incoterms matrix
images["incoterms-who-pays-what"] = (() => {
  const terms = ["EXW", "FCA", "FOB", "CIF", "DAP", "DDP"];
  const costs = [
    "Export clearance in Pakistan",
    "Main freight (air or sea)",
    "Insurance in transit",
    "Import duty and tariffs",
    "Customs clearance at destination",
    "Delivery to your door",
  ];
  // true = seller (factory) pays
  const seller = {
    EXW: [false, false, false, false, false, false],
    FCA: [true, false, false, false, false, false],
    FOB: [true, false, false, false, false, false],
    CIF: [true, true, true, false, false, false],
    DAP: [true, true, true, false, false, true],
    DDP: [true, true, true, true, true, true],
  };
  const x0 = 470;
  const cw = 110;
  const y0 = 162;
  const rh = 58;
  let body = "";
  terms.forEach((term, j) => {
    body += `<rect x="${x0 + j * cw + 6}" y="${y0 - 6}" width="${cw - 12}" height="40" rx="8" fill="${INK}"/>`;
    body += t(x0 + j * cw + cw / 2, y0 + 21, term, 20, { bold: true, anchor: "middle", fill: GOLD });
  });
  costs.forEach((c, i) => {
    const y = y0 + 48 + i * rh;
    body += `<line x1="60" y1="${y + rh - 6}" x2="${W - 60}" y2="${y + rh - 6}" stroke="${LINE}" stroke-width="1.5"/>`;
    body += t(60, y + 32, c, 19, { bold: true });
    terms.forEach((term, j) => {
      const s = seller[term][i];
      const cx = x0 + j * cw + cw / 2;
      body += s
        ? `<circle cx="${cx}" cy="${y + 26}" r="15" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`
        : `<circle cx="${cx}" cy="${y + 26}" r="15" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    });
  });
  body += `<circle cx="72" cy="${H - 82}" r="10" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>` + t(90, H - 76, "Factory pays", 18);
  body += `<circle cx="252" cy="${H - 82}" r="10" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(270, H - 76, "You (the buyer) pay", 18);
  body += t(W - 60, H - 76, "FOB and CIF are for sea freight; for air, use FCA or CPT", 16, { fill: MUTED, anchor: "end" });
  return frame("Incoterms: who pays for what", "The six terms clothing brands meet most often (Incoterms 2020)", body);
})();

// ------------------------------------------------------------------ 9. EU compliance timeline
images["eu-clothing-compliance-timeline"] = frame(
  "EU rules for clothing: what applies when",
  "In force now, and coming next, for brands selling to EU consumers",
  timeline(
    [
      { date: "Dec 2024", lines: ["GPSR: EU responsible", "person on every product"] },
      { date: "Jan 2026", lines: ["France bans PFAS", "in clothing"] },
      { date: "Jul 2026", lines: ["Denmark PFAS ban;", "unsold goods ban"] },
      { date: "Sep 2026", lines: ["Vague green claims", "banned (ECGT)"] },
      { date: "Oct 2026", lines: ["EU PFHxA limit", "in clothing"] },
      { date: "Dec 2027", lines: ["Forced Labour", "Regulation applies"] },
      { date: "2028+", lines: ["Textile EPR in all", "states; then the DPP"] },
    ],
    [1, 2, 3, 4]
  )
);

// ------------------------------------------------------------------ 10. EU garment label
images["eu-garment-label-checklist"] = (() => {
  let body = "";
  // label
  body += `<rect x="90" y="160" width="300" height="420" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  body += `<rect x="90" y="160" width="300" height="26" fill="${INK}"/>`;
  body += t(240, 230, "YOUR BRAND", 26, { bold: true, anchor: "middle" });
  body += t(240, 280, "80% Coton", 20, { anchor: "middle" });
  body += t(240, 306, "20% Polyester", 20, { anchor: "middle" });
  // care symbols
  const cy = 360;
  body += `<path d="M 130,${cy} L 140,${cy + 30} L 180,${cy + 30} L 190,${cy}" fill="none" stroke="${INK}" stroke-width="3"/>` + t(160, cy + 22, "30", 14, { bold: true, anchor: "middle" });
  body += `<path d="M 210,${cy + 30} L 235,${cy} L 260,${cy + 30} Z" fill="none" stroke="${INK}" stroke-width="3"/><line x1="215" y1="${cy + 2}" x2="255" y2="${cy + 30}" stroke="${INK}" stroke-width="3"/><line x1="255" y1="${cy + 2}" x2="215" y2="${cy + 30}" stroke="${INK}" stroke-width="3"/>`;
  body += `<rect x="280" y="${cy}" width="34" height="30" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="297" cy="${cy + 15}" r="10" fill="none" stroke="${INK}" stroke-width="3"/>`;
  body += t(240, 450, "Made in Pakistan", 18, { anchor: "middle", fill: MUTED });
  body += t(240, 480, "Brand Ltd, 12 Rue X, Paris", 15, { anchor: "middle", fill: MUTED });
  body += t(240, 504, "www.yourbrand.com", 15, { anchor: "middle", fill: MUTED });
  body += t(240, 540, "Style GS-H450 · Lot 2612", 15, { anchor: "middle", fill: MUTED });
  // callouts
  const items = [
    [293, "Fibre composition, in the buyer's language", "Required: EU Textile Labelling Regulation"],
    [375, "Care symbols", "Expected by retailers; not EU-wide law"],
    [450, "Country of origin", "Optional in the EU, required in the USA"],
    [492, "Name and address of the EU business", "Required: GPSR, plus manufacturer contact"],
    [540, "Style and batch number", "Required: GPSR product identifier"],
  ];
  items.forEach(([y, a, b], i) => {
    const ly = 190 + i * 88;
    body += `<line x1="390" y1="${y - 6}" x2="560" y2="${ly + 10}" stroke="${INK}" stroke-width="2"/>`;
    body += `<circle cx="390" cy="${y - 6}" r="6" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`;
    body += t(580, ly + 8, a, 21, { bold: true });
    body += t(580, ly + 34, b, 17, { fill: MUTED });
  });
  return frame("What an EU clothing label needs", "Sewn-in label and packaging checklist for brands selling in the EU", body);
})();

for (const [name, svg] of Object.entries(images)) {
  const file = path.join(OUT, `${name}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(file);
  console.log("wrote", file, Math.round(fs.statSync(file).size / 1024) + " KB");
}
