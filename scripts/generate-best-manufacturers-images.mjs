/**
 * Draws the original infographics for the "Best X manufacturers" buyer guides (fight shorts,
 * tracksuits and sweatsuits, and the posts that follow) as SVG, then saves them as WebP in
 * public/images/journal/best-manufacturers/. Same frame, colours and fonts as the hoodie guides
 * (scripts/generate-hoodie-guide-images.mjs). Gloves Storm prices come from src/lib/data/priceList.ts;
 * other makers' figures come from their own websites, checked on the date in each article.
 *
 *   node scripts/generate-best-manufacturers-images.mjs
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const OUT = path.join("public", "images", "journal", "best-manufacturers");
fs.mkdirSync(OUT, { recursive: true });

const W = 1200;
const H = 675;
const INK = "#141414";
const MUTED = "#6b6b6b";
const BG = "#F6F4EF";
const GOLD = "#FFB900";
const BRONZE = "#8a7a52";
const GREY = "#adb5bd";
const LINE = "#dcd8cf";
const RED = "#c92a2a";
const NAVY = "#24364f";
const FONT = "Arial, Helvetica, sans-serif";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const t = (x, y, s, size = 18, opts = {}) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${opts.bold ? 700 : 400}" fill="${opts.fill || INK}"${opts.anchor ? ` text-anchor="${opts.anchor}"` : ""}>${esc(s)}</text>`;

function frame(title, subtitle, body, footer = "Gloves Storm buyer guides") {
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

/** A callout: dot on the garment, line out to a label. */
const callout = (x1, y1, x2, y2, label, anchor = "start") =>
  `<circle cx="${x1}" cy="${y1}" r="6" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
   <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="1.5"/>
   ${t(anchor === "start" ? x2 + 8 : x2 - 8, y2 + 6, label, 16, { anchor: anchor === "start" ? "start" : "end" })}`;

/** Table-style comparison graphic: rows of [name, cells...], first row highlighted. */
function compareTable(cols, rows, y0 = 150) {
  const x0 = 60;
  const widths = cols.map((c) => c.w);
  const rowH = (H - 52 - 30 - y0 - 48) / rows.length;
  let body = `<rect x="${x0}" y="${y0}" width="${W - 120}" height="48" rx="10" fill="${INK}"/>`;
  let x = x0;
  cols.forEach((c, i) => {
    body += t(x + 18, y0 + 31, c.label, 16, { bold: true, fill: i === 0 ? GOLD : "#fff" });
    x += widths[i];
  });
  rows.forEach((r, ri) => {
    const y = y0 + 48 + ri * rowH;
    const hl = ri === 0;
    body += `<rect x="${x0}" y="${y + 6}" width="${W - 120}" height="${rowH - 10}" rx="10" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 2.5 : 1.2}"/>`;
    let cx = x0;
    r.forEach((cell, ci) => {
      const lines = Array.isArray(cell) ? cell : [cell];
      const mid = y + 6 + (rowH - 10) / 2;
      const top = mid - ((lines.length - 1) * 20) / 2 + 6;
      lines.forEach((l, li) => (body += t(cx + 18, top + li * 20, l, ci === 0 ? 18 : 16, { bold: ci === 0 || (li === 0 && ci === 1 && hl), fill: ci === 0 ? INK : li > 0 ? MUTED : INK })));
      cx += widths[ci];
    });
  });
  return body;
}

function checklist(items) {
  const cw = (W - 120 - 30) / 2;
  let body = "";
  items.forEach(([h, d], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 60 + col * (cw + 30);
    const y = 150 + row * 132;
    body += `<rect x="${x}" y="${y}" width="${cw}" height="112" rx="16" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>`;
    body += `<rect x="${x + 22}" y="${y + 28}" width="40" height="40" rx="9" fill="${INK}"/>`;
    body += `<path d="M ${x + 31},${y + 48} l 8,9 l 15,-18" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    body += t(x + 80, y + 50, `${i + 1}. ${h}`, 23, { bold: true });
    body += t(x + 80, y + 82, d, 16, { fill: MUTED });
  });
  return body;
}

const images = {};

// ============================================================ FIGHT SHORTS

/** MMA board-style fight short, centred on (x, y). Waist at y-120, hem at y+120. */
function mmaShort(x, y, fill) {
  return `<g transform="translate(${x},${y})">
    <path d="M -120,-120 L 120,-120 L 138,96 Q 140,118 118,120 L 18,124 L 0,40 L -18,124 L -118,120 Q -140,118 -138,96 Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-120" y="-120" width="240" height="30" fill="${INK}"/>
    <rect x="-34" y="-114" width="68" height="18" rx="3" fill="${GOLD}"/>
    <path d="M -128,20 L -118,120" stroke="${BG}" stroke-width="6"/>
    <path d="M -132,20 Q -126,60 -112,64" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5"/>
    <path d="M -96,-40 l 50,0 l -20,40 l 34,0" fill="none" stroke="${GOLD}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M 10,-90 L 0,40" stroke="${INK}" stroke-width="3"/>
  </g>`;
}

/** Muay Thai short: high wide waistband, very wide short legs, side slits. */
function muayThaiShort(x, y, fill) {
  return `<g transform="translate(${x},${y})">
    <path d="M -112,-120 L 112,-120 L 112,-64 L 150,80 L 146,96 L 8,96 L 0,30 L -8,96 L -146,96 L -150,80 L -112,-64 Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-112" y="-120" width="224" height="56" fill="${INK}"/>
    ${t(0, -82, "NAK MUAY", 20, { bold: true, anchor: "middle", fill: GOLD })}
    <path d="M -148,88 L -128,38" stroke="${BG}" stroke-width="7"/>
    <path d="M 148,88 L 128,38" stroke="${BG}" stroke-width="7"/>
    <path d="M -132,90 L -132,60 M 132,90 L 132,60" stroke="${GOLD}" stroke-width="3"/>
    <rect x="-150" y="80" width="142" height="16" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
    <rect x="8" y="80" width="142" height="16" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

/** Boxing trunk: high elastic waist, longer shiny leg, side stripe. */
function boxingTrunk(x, y, fill) {
  return `<g transform="translate(${x},${y})">
    <path d="M -110,-120 L 110,-120 L 112,-74 L 134,110 L 14,116 L 0,24 L -14,116 L -134,110 L -112,-74 Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-110" y="-120" width="220" height="46" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
    <path d="M -110,-108 L 110,-108 M -110,-86 L 110,-86" stroke="${INK}" stroke-width="2"/>
    <path d="M -120,-60 L -128,108" stroke="${GOLD}" stroke-width="10"/>
    <path d="M 120,-60 L 128,108" stroke="${GOLD}" stroke-width="10"/>
    <path d="M -60,-40 Q -40,-10 -70,30 M 60,-40 Q 40,-10 70,30" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="10" stroke-linecap="round"/>
  </g>`;
}

images["fight-shorts-styles"] = (() => {
  let body = "";
  const cols = [
    { x: 230, name: "MMA fight shorts", fab: "4-way stretch, sublimated", price: "From $17 / pc", draw: mmaShort(230, 330, NAVY),
      notes: ["Velcro + drawcord closure", "Split side or gusset for kicks", "Mid-thigh length"] },
    { x: 600, name: "Muay Thai shorts", fab: "Satin, wide leg, side slits", price: "From $19 / pc", draw: muayThaiShort(600, 330, RED),
      notes: ["High, wide elastic waistband", "Short, very wide legs", "Embroidered or sublimated"] },
    { x: 970, name: "Boxing trunks", fab: "Satin, high waist", price: "From $19 / pc", draw: boxingTrunk(970, 330, "#1d1d1d"),
      notes: ["Waist above the navel", "Longer, looser leg", "Name on the waistband"] },
  ];
  for (const c of cols) {
    body += c.draw;
    body += t(c.x, 498, c.name, 24, { bold: true, anchor: "middle" });
    body += t(c.x, 524, c.fab, 17, { anchor: "middle", fill: MUTED });
    c.notes.forEach((n, i) => (body += t(c.x, 552 + i * 22, `· ${n}`, 15, { anchor: "middle" })));
    body += `<rect x="${c.x - 74}" y="168" width="148" height="34" rx="17" fill="${INK}"/>`;
    body += t(c.x, 191, c.price, 17, { bold: true, anchor: "middle", fill: GOLD });
  }
  return frame("MMA shorts vs Muay Thai shorts vs boxing trunks", "Three cuts, three fabrics: brief your manufacturer on the right one", body, "Gloves Storm prices at 30–99 pcs");
})();

images["fight-shorts-manufacturers-compared"] = (() => {
  const cols = [
    { label: "Maker", w: 230 },
    { label: "Based / made", w: 270 },
    { label: "Published minimum", w: 260 },
    { label: "Published price", w: 320 },
  ];
  const rows = [
    ["Gloves Storm", ["Sialkot, Pakistan", "Own factory"], ["30 per style", "Sizes mixed"], ["$13.94–$17 MMA shorts", "$15.58–$19 Muay Thai / trunks"]],
    ["Wooter Apparel", ["US phone line", "Made-in not stated"], ["1 piece"], ["$34.99 boxing shorts", "2–3 week turnaround"]],
    ["Eco Jersey", ["Glasgow office", "Sialkot address"], ["50 pieces per style"], ["Not listed", "Quote on request"]],
    ["Boxxerworld", ["Thai phone line", "Made-in not stated"], ["1 pair (single)", "Bulk for gyms, teams"], ["From £79 a pair", "Taxes and duties pre-paid*"]],
    ["YOKKAO", ["Thailand", "Handcrafted"], ["Not stated", "Bulk via sales team"], ["€89 a custom pair", "6–8 weeks production"]],
  ];
  return frame("Fight shorts makers: minimums and prices compared", "Figures from each company's own website, checked December 23, 2026", compareTable(cols, rows), "Gloves Storm buyer guides · verify before you order");
})();

images["fight-shorts-checklist"] = (() =>
  frame(
    "6 things to check on a fight shorts sample",
    "Kick, sprawl and wash it before you approve the bulk order",
    checklist([
      ["Stretch", "4-way stretch panel or a split side, so high kicks don't bind"],
      ["Closure", "Velcro plus drawcord: one alone opens in a scramble"],
      ["Crotch", "A gusset or reinforced seam where MMA shorts tear first"],
      ["Print", "Sublimation can't crack; check colour on light and dark areas"],
      ["Fit", "Length on a real fighter: mid-thigh MMA, short Muay Thai"],
      ["Wash test", "Three hot washes: no shrinking, bleeding or loose velcro"],
    ]),
    "Gloves Storm buyer guides"
  ))();

// ============================================================ TRACKSUITS AND SWEATSUITS

/** Hoodie (fleece) top: simple flat sketch. */
function hoodieTop(x, y, fill) {
  return `<g transform="translate(${x},${y})">
    <path d="M -56,-120 Q -30,-156 0,-158 Q 30,-156 56,-120 L 104,-102 Q 126,-92 132,-68 L 152,70 L 116,80 L 98,-22 L 94,116 L -94,116 L -98,-22 L -116,80 L -152,70 L -132,-68 Q -126,-92 -104,-102 Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -56,-120 Q -46,-76 0,-72 Q 46,-76 56,-120" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M -60,44 L 60,44 L 72,98 L -72,98 Z" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="-94" y="104" width="188" height="14" fill="none" stroke="${INK}" stroke-width="3"/>
  </g>`;
}

/** Track jacket: stand collar, full zip, sleeve stripes. */
function trackJacket(x, y, fill) {
  return `<g transform="translate(${x},${y})">
    <path d="M -46,-136 L 46,-136 L 52,-118 L 104,-102 Q 126,-92 132,-68 L 152,70 L 116,80 L 98,-22 L 94,116 L -94,116 L -98,-22 L -116,80 L -152,70 L -132,-68 Q -126,-92 -104,-102 L -52,-118 Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-46" y="-150" width="92" height="30" rx="6" fill="${fill}" stroke="${INK}" stroke-width="4"/>
    <line x1="0" y1="-150" x2="0" y2="116" stroke="${GOLD}" stroke-width="4"/>
    <path d="M -128,-70 L -150,64 M 128,-70 L 150,64" stroke="#fff" stroke-width="8"/>
    <rect x="-94" y="102" width="188" height="14" fill="${INK}"/>
    <circle cx="-56" cy="-70" r="14" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

/** Pants: jogger (cuffed) or track pant (straight, side stripe). */
function pants(x, y, fill, track) {
  return `<g transform="translate(${x},${y})">
    <path d="M -74,-120 L 74,-120 L 86,${track ? 128 : 116} L 14,${track ? 128 : 116} L 0,-40 L -14,${track ? 128 : 116} L -86,${track ? 128 : 116} Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-74" y="-120" width="148" height="20" fill="${track ? INK : fill}" stroke="${INK}" stroke-width="3"/>
    ${track
      ? `<path d="M -80,-96 L -86,124 M 80,-96 L 86,124" stroke="#fff" stroke-width="7"/>`
      : `<rect x="-84" y="112" width="70" height="16" fill="${fill}" stroke="${INK}" stroke-width="3"/><rect x="14" y="112" width="70" height="16" fill="${fill}" stroke="${INK}" stroke-width="3"/>`}
    <path d="M -8,-110 l 0,24 M 8,-110 l 0,24" stroke="${track ? GOLD : INK}" stroke-width="3"/>
  </g>`;
}

images["tracksuit-vs-sweatsuit"] = (() => {
  let body = "";
  // left panel: fleece sweatsuit
  body += `<rect x="60" y="140" width="525" height="440" rx="18" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>`;
  body += `<rect x="615" y="140" width="525" height="440" rx="18" fill="#fff3cc" stroke="${GOLD}" stroke-width="2.5"/>`;
  body += hoodieTop(210, 330, "#8c8f87");
  body += pants(450, 350, "#8c8f87", false);
  body += trackJacket(765, 330, NAVY);
  body += pants(1005, 350, NAVY, true);
  body += t(322, 524, "Sweatsuit: hoodie + joggers", 24, { bold: true, anchor: "middle" });
  body += t(322, 552, "Cotton-rich fleece, 350–450 gsm · streetwear, lounge, merch", 16, { anchor: "middle", fill: MUTED });
  body += t(877, 524, "Tracksuit: track jacket + track pants", 24, { bold: true, anchor: "middle" });
  body += t(877, 552, "Poly tricot or sublimated poly · teams, clubs, warm-ups", 16, { anchor: "middle", fill: MUTED });
  body += `<rect x="365" y="160" width="200" height="34" rx="17" fill="${INK}"/>`;
  body += t(465, 183, "From $58 a set", 17, { bold: true, anchor: "middle", fill: GOLD });
  body += `<rect x="920" y="160" width="200" height="34" rx="17" fill="${INK}"/>`;
  body += t(1020, 183, "From $39 a set", 17, { bold: true, anchor: "middle", fill: GOLD });
  return frame("Sweatsuit vs tracksuit: what you're actually ordering", "Same idea, matching top and bottom, but different fabric, cut, price and buyer", body, "Gloves Storm prices at 30–99 sets");
})();

images["tracksuit-manufacturers-compared"] = (() => {
  const cols = [
    { label: "Maker", w: 230 },
    { label: "Based / made", w: 270 },
    { label: "Published minimum", w: 300 },
    { label: "Sample and bulk time", w: 280 },
  ];
  const rows = [
    ["Gloves Storm", ["Sialkot, Pakistan", "Own factory"], ["30 sets per style", "Sizes mixed"], ["Sample 5–7 days", "Bulk 3–4 weeks"]],
    ["Fashion Soul Intl", ["Sialkot, Pakistan", "No US office"], ["100 per style, colour", "and size run"], ["Sample 7–14 bus. days", "Bulk 20–35 bus. days"]],
    ["Argus Apparel", ["Los Angeles", "Made in USA"], ["100 per design and colour", "Over 2–3 sizes"], ["Case study: 16-day sample", "25-day bulk"]],
    ["Modaknits", ["Dongguan, China"], ["1–20 pcs small batch", "Suitable projects only"], ["Sample 3–5 days", "Small runs 5–10 days"]],
    ["Custom Ink", ["USA, decorates", "brand-name blanks"], ["No minimum"], ["Ships free in about", "two weeks (standard)"]],
  ];
  return frame("Tracksuit and sweatsuit makers compared", "Figures from each company's own website, checked December 23, 2026", compareTable(cols, rows), "Gloves Storm buyer guides · verify before you order");
})();

images["sweatsuit-set-price-by-quantity"] = (() => {
  const items = [
    { n: "Fleece sweatsuit set", s: "400 gsm hoodie + pants", p: [58, 49.3, 40.6], c: GOLD },
    { n: "Team tracksuit", s: "Tricot jacket + pants", p: [39, 35.1, 31.98], c: NAVY },
  ];
  const tiers = ["30–99 sets", "100–299 sets", "300+ sets"];
  const max = 60;
  const x0 = 400;
  const barW = 74;
  const baseY = 520;
  const scale = 300 / max;
  let body = "";
  for (let v = 0; v <= 60; v += 20) {
    const y = baseY - v * scale;
    body += `<line x1="${x0 - 30}" y1="${y}" x2="${W - 80}" y2="${y}" stroke="${LINE}" stroke-width="1"/>`;
    body += t(x0 - 40, y + 6, `$${v}`, 15, { anchor: "end", fill: MUTED });
  }
  tiers.forEach((tier, ti) => {
    const gx = x0 + ti * 250;
    items.forEach((it, ii) => {
      const v = it.p[ti];
      const x = gx + ii * (barW + 14);
      const h = v * scale;
      body += `<rect x="${x}" y="${baseY - h}" width="${barW}" height="${h}" rx="6" fill="${it.c}" stroke="${INK}" stroke-width="2"/>`;
      body += t(x + barW / 2, baseY - h - 12, `$${v % 1 ? v.toFixed(2) : v}`, 17, { bold: true, anchor: "middle" });
    });
    body += t(gx + barW + 7, baseY + 30, tier, 18, { bold: true, anchor: "middle" });
  });
  items.forEach((it, i) => {
    const y = 190 + i * 74;
    body += `<rect x="60" y="${y}" width="22" height="22" rx="4" fill="${it.c}" stroke="${INK}" stroke-width="2"/>`;
    body += t(92, y + 18, it.n, 18, { bold: true });
    body += t(92, y + 42, it.s, 15, { fill: MUTED });
  });
  body += t(60, 380, "Sample: $100 a set", 17, { bold: true });
  body += t(60, 404, "Credited against", 15, { fill: MUTED });
  body += t(60, 424, "your bulk order", 15, { fill: MUTED });
  body += t(60, 460, "USA shipping included,", 15, { fill: MUTED });
  body += t(60, 480, "bulk ships duty-paid", 15, { fill: MUTED });
  return frame("What a custom set costs at Gloves Storm", "USD per set, one embroidered or printed logo included, 2026–27 price list", body, "Gloves Storm buyer guides · 2026–27 prices");
})();

for (const [name, svg] of Object.entries(images)) {
  const file = path.join(OUT, `${name}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(file);
  console.log("wrote", file, Math.round(fs.statSync(file).size / 1024) + " KB");
}
