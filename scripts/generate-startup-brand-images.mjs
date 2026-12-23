/**
 * Draws the original infographics for the startup clothing brand article series (a launch
 * roadmap, business model comparison, budget charts, a size curve, print cross-sections and
 * a sampling timeline) as SVG, then saves them as WebP in public/images/journal/startup-brand/.
 * Same frame, colours and fonts as the import duties series
 * (scripts/generate-import-tariff-images.mjs). Garment, sample and add-on prices come from
 * src/lib/data/priceList.ts.
 *
 *   node scripts/generate-startup-brand-images.mjs
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const OUT = path.join("public", "images", "journal", "startup-brand");
fs.mkdirSync(OUT, { recursive: true });

const W = 1200;
const H = 675;
const INK = "#141414";
const MUTED = "#6b6b6b";
const BG = "#F6F4EF";
const GOLD = "#FFB900";
const BRONZE = "#8a7a52";
const GREY = "#adb5bd";
const RED = "#c92a2a";
const LINE = "#dcd8cf";
const FONT = "Arial, Helvetica, sans-serif";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const money = (n) => `$${n.toFixed(2)}`;
const usd = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
const t = (x, y, s, size = 18, opts = {}) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${opts.bold ? 700 : 400}" fill="${opts.fill || INK}"${opts.anchor ? ` text-anchor="${opts.anchor}"` : ""}>${esc(s)}</text>`;

function frame(title, subtitle, body, footer = "Gloves Storm startup guides · 2026–27 prices") {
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

function legend(items, y = H - 92, x0 = 60) {
  let x = x0;
  let out = "";
  for (const [color, label] of items) {
    out += `<rect x="${x}" y="${y}" width="18" height="18" rx="3" fill="${color}"/>`;
    out += t(x + 26, y + 15, label, 17);
    x += 44 + label.length * 8.6;
  }
  return out;
}

/** Flat hoodie outline centred on (x, y). */
function hoodie(x, y, scale, fill, extra = "") {
  const body =
    "M -70,-150 Q -40,-200 0,-202 Q 40,-200 70,-150 L 132,-128 Q 160,-116 168,-86 L 196,96 L 150,108 L 124,-30 L 118,150 L -118,150 L -124,-30 L -150,108 L -196,96 L -168,-86 Q -160,-116 -132,-128 Z";
  const hood = "M -70,-150 Q -58,-96 0,-90 Q 58,-96 70,-150";
  const pocket = "M -76,60 L 76,60 L 92,128 L -92,128 Z";
  return `<g transform="translate(${x},${y}) scale(${scale})">
    <path d="${body}" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${hood}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-14" y1="-92" x2="-18" y2="-30" stroke="${INK}" stroke-width="3"/>
    <line x1="14" y1="-92" x2="18" y2="-30" stroke="${INK}" stroke-width="3"/>
    <path d="${pocket}" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="-118" y="132" width="236" height="18" fill="none" stroke="${INK}" stroke-width="3"/>
    ${extra}
  </g>`;
}

const images = {};

// ------------------------------------------------------------------ 1. Pillar hero: launch roadmap
images["clothing-brand-launch-roadmap"] = (() => {
  const steps = [
    { t: "Niche & brand", d: ["Customer, name,", "logo, price point"], time: "Weeks 1–3" },
    { t: "Business setup", d: ["LLC, EIN, bank,", "trademark search"], time: "Weeks 2–4" },
    { t: "Design & tech pack", d: ["Sketches, sizes,", "fabric, artwork"], time: "Weeks 3–6" },
    { t: "Samples", d: ["1–2 rounds,", "wear-test, fix fit"], time: "Weeks 6–10" },
    { t: "Bulk production", d: ["30–300 pcs a style,", "QC before shipping"], time: "Weeks 10–15" },
    { t: "Launch", d: ["Store, photos,", "pre-orders, drop"], time: "Weeks 14–18" },
  ];
  const x0 = 110;
  const step = (W - 220) / (steps.length - 1);
  const y = 330;
  let body = `<line x1="${x0}" y1="${y}" x2="${W - 110}" y2="${y}" stroke="${INK}" stroke-width="6"/>`;
  steps.forEach((s, i) => {
    const x = x0 + i * step;
    const hl = i === 3 || i === 4;
    body += `<circle cx="${x}" cy="${y}" r="30" fill="${hl ? GOLD : INK}" stroke="${INK}" stroke-width="4"/>`;
    body += t(x, y + 11, String(i + 1), 30, { bold: true, anchor: "middle", fill: hl ? INK : "#fff" });
    body += t(x, y - 92, s.t, 21, { bold: true, anchor: "middle" });
    body += t(x, y - 62, s.time, 18, { anchor: "middle", fill: BRONZE, bold: true });
    s.d.forEach((l, j) => (body += t(x, y + 74 + j * 24, l, 17, { anchor: "middle", fill: MUTED })));
  });
  body += `<rect x="${W / 2 - 400}" y="${H - 150}" width="800" height="56" rx="28" fill="${INK}"/>`;
  body += t(W / 2, H - 113, "About 4 months from idea to first drop with a low-MOQ factory", 23, { bold: true, anchor: "middle", fill: GOLD });
  return frame("How to start a clothing brand: the 6-stage roadmap", "A realistic timeline for a US founder launching a private label or cut-and-sew line", body);
})();

// ------------------------------------------------------------------ 2. Pillar: business models
images["clothing-business-models-compared"] = (() => {
  const cols = ["Print on demand", "Blanks + print", "Private label", "Cut & sew"];
  const rows = [
    ["Minimum order", ["1 piece", "12–50 pieces", "30–300 pieces", "30–500 pieces"]],
    ["Typical cost, hoodie", ["$25–40", "$18–30", "$28–35", "$28–45"]],
    ["Your margin", ["Thin", "Medium", "Good", "Best"]],
    ["Fabric & fit control", ["None", "Low", "High", "Full"]],
    ["Your own labels", ["Print only", "Relabel", "Yes", "Yes"]],
    ["Time to launch", ["1–2 weeks", "2–4 weeks", "2–4 months", "3–6 months"]],
  ];
  const left = 330;
  const colW = (W - 60 - left) / cols.length;
  const top = 150;
  const rowH = 66;
  let body = "";
  cols.forEach((c, i) => {
    const x = left + i * colW;
    const hl = i === 2;
    body += `<rect x="${x + 6}" y="${top}" width="${colW - 12}" height="${rowH * rows.length + 54}" rx="14" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 3 : 1.5}"/>`;
    body += t(x + colW / 2, top + 36, c, 20, { bold: true, anchor: "middle" });
  });
  rows.forEach(([label, vals], r) => {
    const y = top + 54 + r * rowH;
    body += `<line x1="60" y1="${y}" x2="${W - 60}" y2="${y}" stroke="${LINE}" stroke-width="1"/>`;
    body += t(60, y + 40, label, 19, { bold: true });
    vals.forEach((v, i) => (body += t(left + i * colW + colW / 2, y + 40, v, 19, { anchor: "middle", fill: i === 2 ? INK : "#333" })));
  });
  return frame("Four ways to start a clothing line", "What each business model costs you in money, control and time", body);
})();

// ------------------------------------------------------------------ 3. Cost hero: three budgets
images["clothing-brand-startup-cost"] = (() => {
  const parts = [
    ["Inventory (factory price)", INK],
    ["Samples & trims", BRONZE],
    ["Shipping & US duty", RED],
    ["Brand, legal & store", GREY],
    ["Launch marketing", GOLD],
  ];
  const budgets = [
    { name: "Lean test drop", sub: "2 styles · 100 pieces", v: [2525, 220, 1000, 1250, 500] },
    { name: "Streetwear capsule", sub: "3 styles · 350 pieces", v: [7646, 700, 3200, 2700, 3000] },
    { name: "Premium launch", sub: "4 styles · 1,000 pieces", v: [23715, 2400, 8000, 6500, 8000] },
  ];
  const left = 330;
  const right = W - 160;
  const max = 56000;
  let body = "";
  budgets.forEach((b, i) => {
    const y = 160 + i * 120;
    body += t(60, y + 30, b.name, 24, { bold: true });
    body += t(60, y + 58, b.sub, 18, { fill: MUTED });
    let x = left;
    b.v.forEach((v, j) => {
      const w = ((right - left) * v) / max;
      body += `<rect x="${x}" y="${y + 6}" width="${w}" height="48" fill="${parts[j][1]}"/>`;
      x += w;
    });
    const total = b.v.reduce((a, c) => a + c, 0);
    body += t(x + 14, y + 40, `≈ ${usd(total)}`, 24, { bold: true });
  });
  body += legend(parts.map(([n, c]) => [c, n]), H - 100);
  return frame("What it costs to start a clothing brand in 2026", "Three real budgets built from our 2026–27 factory prices, delivered to the USA", body);
})();

// ------------------------------------------------------------------ 4. Cost: hoodie unit economics
images["hoodie-unit-economics"] = (() => {
  // 100 heavyweight hoodies: 29.75 factory, +2.00 puff, +0.50 label & tag, +0.30 bag
  const steps = [
    { name: "Factory price", v: 29.75, color: INK, note: "450 gsm, 100 pcs" },
    { name: "Puff print + trims", v: 2.8, color: BRONZE, note: "puff $2, label $0.50, bag $0.30" },
    { name: "Freight", v: 4.5, color: GREY, note: "courier, estimate" },
    { name: "US duty 26.5%", v: 8.63, color: RED, note: "16.5% MFN + 10% Sec. 301" },
    { name: "Card fees", v: 3.06, color: "#868e96", note: "2.9% + 30¢ on $95" },
  ];
  const retail = 95;
  const base = 560;
  const scale = 4.0;
  const bw = 110;
  const gap = 44;
  let x = 90;
  let acc = 0;
  let body = "";
  steps.forEach((s) => {
    const y = base - (acc + s.v) * scale;
    body += `<rect x="${x}" y="${y}" width="${bw}" height="${s.v * scale}" fill="${s.color}"/>`;
    body += t(x + bw / 2, y - 10, money(s.v), 19, { bold: true, anchor: "middle" });
    body += t(x + bw / 2, base + 28, s.name, 15, { bold: true, anchor: "middle" });
    body += t(x + bw / 2, base + 48, s.note, 13, { anchor: "middle", fill: MUTED });
    acc += s.v;
    x += bw + gap;
  });
  // profit
  const profit = retail - acc;
  body += `<rect x="${x}" y="${base - retail * scale}" width="${bw}" height="${profit * scale}" fill="${GOLD}"/>`;
  body += t(x + bw / 2, base - retail * scale - 10, money(profit), 19, { bold: true, anchor: "middle" });
  body += t(x + bw / 2, base + 28, "Gross profit", 15, { bold: true, anchor: "middle" });
  body += t(x + bw / 2, base + 48, `${Math.round((profit / retail) * 100)}% of retail`, 13, { anchor: "middle", fill: MUTED });
  x += bw + gap;
  body += `<rect x="${x}" y="${base - retail * scale}" width="${bw}" height="${retail * scale}" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  body += t(x + bw / 2, base - retail * scale - 10, money(retail), 19, { bold: true, anchor: "middle" });
  body += t(x + bw / 2, base + 28, "Retail price", 15, { bold: true, anchor: "middle" });
  body += t(x + bw / 2, base + 48, "sold on your store", 13, { anchor: "middle", fill: MUTED });
  body += `<line x1="70" y1="${base}" x2="${W - 70}" y2="${base}" stroke="${INK}" stroke-width="2"/>`;
  return frame("Where the money goes on one $95 hoodie", "Heavyweight puff-print hoodie, 100 pieces, delivered to the USA", body);
})();

// ------------------------------------------------------------------ 5. Mistakes hero
images["clothing-manufacturer-mistakes"] = (() => {
  const items = [
    "Ordering bulk before approving a sample",
    "Sending ideas instead of a tech pack",
    "Choosing on unit price, not landed cost",
    "Ordering the same quantity in every size",
    "Skipping a written spec and quality standard",
    "Paying 100% up front",
    "Using a fabric no one has wear-tested",
    "Ignoring US label and care-label rules",
    "Setting a launch date before the sample",
  ];
  let body = "";
  items.forEach((s, i) => {
    const col = i < 5 ? 0 : 1;
    const row = i < 5 ? i : i - 5;
    const x = 60 + col * 560;
    const y = 160 + row * 86;
    body += `<rect x="${x}" y="${y}" width="520" height="70" rx="14" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>`;
    body += `<circle cx="${x + 38}" cy="${y + 35}" r="22" fill="${i === 0 ? GOLD : INK}"/>`;
    body += t(x + 38, y + 43, String(i + 1), 22, { bold: true, anchor: "middle", fill: i === 0 ? INK : GOLD });
    body += t(x + 78, y + 42, s, 19, { bold: true });
  });
  body += `<rect x="620" y="${160 + 4 * 86}" width="520" height="70" rx="14" fill="${INK}"/>`;
  body += t(880, 160 + 4 * 86 + 43, "Each one costs a first drop money and time", 19, { bold: true, anchor: "middle", fill: GOLD });
  return frame("9 mistakes startup brands make with factories", "And every one of them is avoidable before you pay a deposit", body);
})();

// ------------------------------------------------------------------ 6. Mistakes: size curve
images["us-size-curve-first-order"] = (() => {
  const sizes = ["XS", "S", "M", "L", "XL", "2XL"];
  const even = [17, 17, 17, 17, 16, 16];
  const curve = [4, 14, 28, 28, 18, 8];
  const left = 140;
  const base = 520;
  const scale = 10;
  const groupW = (W - left - 120) / sizes.length;
  let body = "";
  sizes.forEach((s, i) => {
    const x = left + i * groupW;
    const h1 = even[i] * scale;
    const h2 = curve[i] * scale;
    body += `<rect x="${x + 18}" y="${base - h1}" width="56" height="${h1}" fill="${GREY}"/>`;
    body += `<rect x="${x + 80}" y="${base - h2}" width="56" height="${h2}" fill="${i === 2 || i === 3 ? GOLD : INK}"/>`;
    body += t(x + 46, base - h1 - 8, String(even[i]), 17, { anchor: "middle", fill: MUTED });
    body += t(x + 108, base - h2 - 8, String(curve[i]), 19, { bold: true, anchor: "middle" });
    body += t(x + 77, base + 30, s, 22, { bold: true, anchor: "middle" });
  });
  body += `<line x1="${left}" y1="${base}" x2="${W - 120}" y2="${base}" stroke="${INK}" stroke-width="2"/>`;
  body += legend([[GREY, "Same quantity in every size"], [INK, "Typical US unisex size curve"]], H - 100, 140);
  return frame("Split 100 hoodies by size: even vs a real size curve", "M and L sell out first in most US unisex streetwear drops; XS and 2XL sit on the shelf", body);
})();

// ------------------------------------------------------------------ 7. Puff vs screen hero: cross-section
images["puff-print-vs-screen-print"] = (() => {
  let body = "";
  // two hoodies
  body += hoodie(260, 340, 0.68, "#2b2b2b", `<text x="0" y="-10" font-family="${FONT}" font-size="44" font-weight="700" fill="#f1f1f1" text-anchor="middle">BRAND</text>`);
  body += hoodie(860, 340, 0.68, "#2b2b2b", `<text x="0" y="-10" font-family="${FONT}" font-size="44" font-weight="700" fill="#f1f1f1" text-anchor="middle" stroke="#bdbdbd" stroke-width="2.5">BRAND</text><text x="3" y="-6" font-family="${FONT}" font-size="44" font-weight="700" fill="none" stroke="#000" stroke-opacity="0.35" stroke-width="2" text-anchor="middle">BRAND</text>`);
  body += t(260, 172, "Screen print", 26, { bold: true, anchor: "middle" });
  body += t(860, 172, "3D puff print", 26, { bold: true, anchor: "middle" });
  // cross-sections
  const cs = (cx, puff) => {
    let s = `<rect x="${cx - 150}" y="500" width="300" height="20" fill="#5c5c5c"/>`;
    for (let i = 0; i < 15; i++) s += `<line x1="${cx - 150 + i * 20}" y1="500" x2="${cx - 140 + i * 20}" y2="520" stroke="#3a3a3a" stroke-width="2"/>`;
    if (puff) s += `<path d="M ${cx - 90},500 Q ${cx - 90},470 ${cx - 60},468 L ${cx + 60},468 Q ${cx + 90},470 ${cx + 90},500 Z" fill="#f1f1f1" stroke="${INK}" stroke-width="2"/>`;
    else s += `<rect x="${cx - 90}" y="492" width="180" height="8" fill="#f1f1f1" stroke="${INK}" stroke-width="1.5"/>`;
    return s;
  };
  body += cs(260, false);
  body += cs(860, true);
  body += t(260, 548, "Cross-section: ink film ≈ 0.1 mm, flat", 16, { anchor: "middle", fill: MUTED });
  body += t(860, 548, "Cross-section: ink rises ≈ 1–2 mm when cured", 16, { anchor: "middle", fill: MUTED });
  body += t(560, 300, "vs", 40, { bold: true, anchor: "middle", fill: BRONZE });
  body += t(260, 590, "Included in most garment prices", 19, { bold: true, anchor: "middle" });
  body += t(860, 590, "+$2.00 per print location", 19, { bold: true, anchor: "middle" });
  return frame("Puff print vs screen print", "Same ink system, different finish: flat colour vs a raised, soft 3D print", body);
})();

// ------------------------------------------------------------------ 8. Puff vs screen: comparison bars
images["print-method-comparison"] = (() => {
  const methods = [
    { name: "Screen print", add: 1.0, scores: [5, 2, 5, 5] },
    { name: "3D puff print", add: 2.0, scores: [4, 5, 2, 3] },
    { name: "Puff embroidery", add: 2.0, scores: [5, 5, 1, 2] },
    { name: "DTF print", add: 1.5, scores: [3, 1, 5, 4] },
  ];
  const crit = ["Durability", "3D texture", "Fine detail", "Big prints"];
  const left = 330;
  const colW = 150;
  let body = "";
  crit.forEach((c, i) => (body += t(left + i * colW + colW / 2, 170, c, 18, { bold: true, anchor: "middle" })));
  body += t(left + 4 * colW + 70, 170, "Extra location", 18, { bold: true, anchor: "middle" });
  methods.forEach((m, r) => {
    const y = 200 + r * 92;
    body += `<rect x="60" y="${y}" width="${W - 120}" height="76" rx="14" fill="${r === 1 ? "#fff3cc" : "#fff"}" stroke="${r === 1 ? GOLD : LINE}" stroke-width="${r === 1 ? 3 : 1.5}"/>`;
    body += t(84, y + 46, m.name, 22, { bold: true });
    m.scores.forEach((s, i) => {
      const cx = left + i * colW + colW / 2 - 44;
      for (let d = 0; d < 5; d++) body += `<circle cx="${cx + d * 22}" cy="${y + 38}" r="8" fill="${d < s ? INK : "none"}" stroke="${INK}" stroke-width="2"/>`;
    });
    body += t(left + 4 * colW + 70, y + 46, money(m.add), 22, { bold: true, anchor: "middle" });
  });
  body += t(60, H - 76, "Dots are our factory rating from 1 to 5. Prices are per extra print location on our 2026–27 price list; one print is included in most garments.", 16, { fill: MUTED });
  return frame("Choosing a print: puff, screen, embroidery or DTF", "How the four logo methods for hoodies and tees compare", body);
})();

// ------------------------------------------------------------------ 9. Sample hero: timeline
images["clothing-sample-timeline"] = (() => {
  const steps = [
    { t: "Tech pack & quote", time: "1–2 days", d: ["Mockup and price", "within 48 hours"] },
    { t: "Pattern & fabric", time: "2–3 days", d: ["Pattern cut, fabric", "and trims sourced"] },
    { t: "Sample made", time: "5–7 days", d: ["Sewn, printed,", "checked against spec"] },
    { t: "Courier to USA", time: "4–7 days", d: ["DHL or FedEx,", "tracked"] },
    { t: "Your review", time: "3–7 days", d: ["Try on, wash,", "send comments"] },
    { t: "Revision", time: "+1–2 weeks", d: ["Only if fit or", "print changes"] },
  ];
  const x0 = 110;
  const step = (W - 220) / (steps.length - 1);
  const y = 330;
  let body = `<line x1="${x0}" y1="${y}" x2="${W - 110}" y2="${y}" stroke="${INK}" stroke-width="6"/>`;
  body += `<line x1="${x0 + 4 * step}" y1="${y}" x2="${W - 110}" y2="${y}" stroke="${BG}" stroke-width="6" stroke-dasharray="0"/>`;
  body += `<line x1="${x0 + 4 * step}" y1="${y}" x2="${W - 110}" y2="${y}" stroke="${INK}" stroke-width="6" stroke-dasharray="14 10"/>`;
  steps.forEach((s, i) => {
    const x = x0 + i * step;
    const hl = i === 2;
    body += `<circle cx="${x}" cy="${y}" r="30" fill="${hl ? GOLD : i === 5 ? "#fff" : INK}" stroke="${INK}" stroke-width="4"/>`;
    body += t(x, y + 11, String(i + 1), 28, { bold: true, anchor: "middle", fill: hl || i === 5 ? INK : "#fff" });
    body += t(x, y - 92, s.t, 20, { bold: true, anchor: "middle" });
    body += t(x, y - 62, s.time, 19, { bold: true, anchor: "middle", fill: BRONZE });
    s.d.forEach((l, j) => (body += t(x, y + 74 + j * 24, l, 16, { anchor: "middle", fill: MUTED })));
  });
  body += `<rect x="${W / 2 - 330}" y="${H - 150}" width="660" height="56" rx="28" fill="${INK}"/>`;
  body += t(W / 2, H - 113, "First sample in your hands in about 2–3 weeks", 24, { bold: true, anchor: "middle", fill: GOLD });
  return frame("How long a custom clothing sample takes", "One sample round with our Sialkot factory, delivered to a US address", body);
})();

// ------------------------------------------------------------------ 10. Sample types
images["clothing-sample-types"] = (() => {
  const rows = [
    ["Proto sample", "Checks the idea: shape, fabric, construction", "Before anything else", "Often"],
    ["Fit sample", "Checks fit on a real body in your base size", "After proto, or combined", "Always"],
    ["Size set", "One piece in each size to check grading", "Before bulk, new patterns", "Recommended"],
    ["Salesman sample", "Extra pieces for photos, pre-orders, buyers", "Before launch marketing", "Optional"],
    ["Pre-production (PP)", "Final fabric, trims, labels, print: the standard", "Signed off before bulk", "Always"],
    ["Top of production", "Pulled from the bulk run to confirm it matches PP", "During production", "Recommended"],
  ];
  const cols = [60, 330, 760, 1010];
  let body = "";
  ["Sample", "What it checks", "When", "Needed?"].forEach((h, i) => (body += t(cols[i], 160, h, 18, { bold: true, fill: MUTED })));
  rows.forEach((r, i) => {
    const y = 176 + i * 70;
    const hl = i === 1 || i === 4;
    body += `<rect x="50" y="${y}" width="${W - 100}" height="60" rx="12" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 2.5 : 1.5}"/>`;
    body += t(cols[0] + 10, y + 37, r[0], 20, { bold: true });
    body += t(cols[1], y + 37, r[1], 16);
    body += t(cols[2], y + 37, r[2], 16, { fill: MUTED });
    body += t(cols[3], y + 37, r[3], 17, { bold: true, fill: r[3] === "Always" ? INK : BRONZE });
  });
  return frame("The six clothing sample types, explained", "Most startup brands need only a fit sample and a pre-production sample", body);
})();

for (const [name, svg] of Object.entries(images)) {
  const file = path.join(OUT, `${name}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(file);
  console.log("wrote", file, Math.round(fs.statSync(file).size / 1024) + " KB");
}
