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

// ============================================================ REVERSIBLE BASKETBALL UNIFORMS

/** Basketball tank jersey, centred on (x, y), with a number. */
function jersey(x, y, fill, trim, num, numFill) {
  return `<g transform="translate(${x},${y})">
    <path d="M -58,-140 Q 0,-96 58,-140 L 92,-140 Q 98,-96 128,-80 L 124,140 L -124,140 L -128,-80 Q -98,-96 -92,-140 Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -58,-140 Q 0,-96 58,-140" fill="none" stroke="${trim}" stroke-width="10"/>
    <path d="M -92,-140 Q -98,-96 -128,-80 M 92,-140 Q 98,-96 128,-80" fill="none" stroke="${trim}" stroke-width="9"/>
    ${t(0, 40, num, 96, { bold: true, anchor: "middle", fill: numFill })}
  </g>`;
}

images["reversible-basketball-uniform-explained"] = (() => {
  let body = "";
  body += jersey(230, 340, NAVY, GOLD, "23", "#ffffff");
  body += jersey(560, 340, "#ffffff", NAVY, "23", NAVY);
  body += `<path d="M 330,250 q 65,-50 130,0" fill="none" stroke="${INK}" stroke-width="3" marker-end="url(#ar)"/>`;
  body += `<defs><marker id="ar" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${INK}"/></marker></defs>`;
  body += t(395, 214, "Turn it inside out", 16, { anchor: "middle", fill: MUTED });
  body += t(230, 514, "Side A: home", 22, { bold: true, anchor: "middle" });
  body += t(560, 514, "Side B: away or practice", 22, { bold: true, anchor: "middle" });
  // cross-section
  const x0 = 770;
  body += `<rect x="${x0}" y="160" width="370" height="380" rx="18" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>`;
  body += t(x0 + 26, 200, "Inside the fabric", 22, { bold: true });
  body += `<rect x="${x0 + 30}" y="236" width="310" height="26" rx="5" fill="${NAVY}"/>`;
  body += t(x0 + 30, 286, "Layer 1: mesh, sublimated design A", 15);
  body += `<rect x="${x0 + 30}" y="306" width="310" height="26" rx="5" fill="#eef1f5" stroke="${NAVY}" stroke-width="2"/>`;
  body += t(x0 + 30, 356, "Layer 2: mesh, sublimated design B", 15);
  body += t(x0 + 30, 404, "· Sewn together at every seam", 16);
  body += t(x0 + 30, 432, "· Number printed on both sides", 16);
  body += t(x0 + 30, 460, "· Shorts reverse too", 16);
  body += `<rect x="${x0 + 30}" y="482" width="230" height="34" rx="17" fill="${INK}"/>`;
  body += t(x0 + 145, 505, "From $27.06 a set", 17, { bold: true, anchor: "middle", fill: GOLD });
  return frame("How a reversible basketball uniform works", "Two layers, two designs, one set: home and away, or practice scrimmage colors", body, "Gloves Storm buyer guides · 2026–27 prices");
})();

images["reversible-basketball-makers-compared"] = (() => {
  const cols = [
    { label: "Maker", w: 240 },
    { label: "What you get", w: 290 },
    { label: "Published minimum", w: 230 },
    { label: "Published price and time", w: 320 },
  ];
  const rows = [
    ["Gloves Storm", ["Custom reversible jersey", "and shorts, sublimated"], ["30 sets", "Sizes mixed"], ["$27.06–$33 a set", "3 weeks after sample"]],
    ["Hoopsbasket", ["Reversible jersey and", "shorts, design templates"], ["12 jerseys per team"], ["$59.90 a uniform (sale)", "About 3–4 weeks"]],
    ["Wooter Apparel", ["Reversible jersey and", "shorts package"], ["1 piece"], ["$92.68 a package", "3–4 week turnaround"]],
    ["BSN Sports (Alleson)", ["Stock reversible jersey", "to decorate"], ["Not stated"], ["$34.10 jersey only", "Not stated"]],
    ["Custom Ink", ["Sublimated jerseys", "and shorts"], ["Not stated"], ["About $56–$70 a piece", "Reversible not stated"]],
  ];
  return frame("Reversible basketball uniforms: who makes what", "Figures from each company's own website, checked December 24, 2026", compareTable(cols, rows), "Gloves Storm buyer guides · verify before you order");
})();

images["reversible-vs-two-uniforms-cost"] = (() => {
  const tiers = ["30–99 sets", "100–299 sets", "300+ sets"];
  const two = [46, 41.4, 37.72];
  const rev = [33, 29.7, 27.06];
  const x0 = 380, baseY = 520, scale = 300 / 50, barW = 80;
  let body = "";
  for (let v = 0; v <= 50; v += 10) {
    const y = baseY - v * scale;
    body += `<line x1="${x0 - 30}" y1="${y}" x2="${W - 80}" y2="${y}" stroke="${LINE}" stroke-width="1"/>`;
    body += t(x0 - 40, y + 6, `$${v}`, 15, { anchor: "end", fill: MUTED });
  }
  tiers.forEach((tier, i) => {
    const gx = x0 + i * 250;
    [[two[i], GREY], [rev[i], GOLD]].forEach(([v, c], j) => {
      const x = gx + j * (barW + 14), h = v * scale;
      body += `<rect x="${x}" y="${baseY - h}" width="${barW}" height="${h}" rx="6" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
      body += t(x + barW / 2, baseY - h - 12, `$${v % 1 ? v.toFixed(2) : v}`, 17, { bold: true, anchor: "middle" });
    });
    body += t(gx + barW + 7, baseY + 30, tier, 18, { bold: true, anchor: "middle" });
    body += t(gx + barW + 7, baseY + 54, `Save $${(two[i] - rev[i]).toFixed(2)} a player`, 15, { anchor: "middle", fill: BRONZE });
  });
  body += `<rect x="60" y="190" width="22" height="22" rx="4" fill="${GREY}" stroke="${INK}" stroke-width="2"/>`;
  body += t(92, 208, "Two standard sets", 18, { bold: true });
  body += t(92, 232, "Home + away, $23 each", 15, { fill: MUTED });
  body += `<rect x="60" y="264" width="22" height="22" rx="4" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`;
  body += t(92, 282, "One reversible set", 18, { bold: true });
  body += t(92, 306, "Both designs, $33", 15, { fill: MUTED });
  body += t(60, 380, "Per player, USD,", 15, { fill: MUTED });
  body += t(60, 400, "names and numbers", 15, { fill: MUTED });
  body += t(60, 420, "included", 15, { fill: MUTED });
  return frame("Reversible vs two separate uniforms: cost per player", "Gloves Storm 2026–27 prices, jersey and shorts, fully sublimated", body, "Gloves Storm buyer guides · 2026–27 prices");
})();

// ============================================================ HOODIE GSM GUIDE

images["hoodie-gsm-280-350-465"] = (() => {
  const cols = [
    { g: "280 GSM", oz: "about 8.3 oz", n: "Midweight", thick: 14, feel: ["Soft and flexible", "Drapes close to the body", "Layering, gym, warm climates"], spec: "Our 280 GSM gym hoodie" },
    { g: "350 GSM", oz: "about 10.3 oz", n: "All-season", thick: 24, feel: ["Warm with some structure", "Holds a regular fit", "Everyday brand hoodie"], spec: "Our 350–400 GSM fleece" },
    { g: "465 GSM", oz: "about 13.7 oz", n: "Heavyweight", thick: 38, feel: ["Thick, stiff at first", "Stands away from the body", "Boxy streetwear fits"], spec: "Our 450–500 GSM terry" },
  ];
  const cw = 330, gap = (W - 120 - cw * 3) / 2;
  let body = "";
  cols.forEach((c, i) => {
    const x = 60 + i * (cw + gap), hl = i === 2;
    body += `<rect x="${x}" y="150" width="${cw}" height="410" rx="18" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 3 : 1.5}"/>`;
    body += t(x + 28, 204, c.g, 34, { bold: true });
    body += t(x + 28, 236, `${c.n} · ${c.oz}`, 18, { bold: true, fill: BRONZE });
    const fy = 280;
    body += `<rect x="${x + 28}" y="${fy}" width="${cw - 56}" height="${c.thick}" rx="4" fill="${INK}"/>`;
    for (let k = 0; k < 14; k++) {
      const lx = x + 36 + k * ((cw - 72) / 13);
      body += `<path d="M ${lx - 7},${fy + c.thick} q 7,${10 + c.thick / 3} 14,0" fill="none" stroke="${INK}" stroke-width="3"/>`;
    }
    c.feel.forEach((l, j) => (body += t(x + 28, 380 + j * 30, l, 18)));
    body += t(x + 28, 530, c.spec, 16, { fill: MUTED });
  });
  return frame("280 vs 350 vs 465 GSM hoodies: what each feels like", "Fabric thickness drawn to scale; ounces are per square yard (1 oz/yd² ≈ 34 GSM)", body, "Gloves Storm buyer guides");
})();

images["hoodie-blank-weights-gsm"] = (() => {
  const items = [
    { n: "Gildan 18500 Heavy Blend", s: "7.75 oz, 50/50 cotton-poly", g: 263, c: GREY },
    { n: "Champion Reverse Weave (garment dyed)", s: "12 oz, 82/18 cotton-poly", g: 407, c: GREY },
    { n: "Los Angeles Apparel HF09 Heavy Fleece", s: "14 oz heavy fleece", g: 475, c: GREY },
    { n: "Gloves Storm pullover hoodie", s: "350–400 GSM cotton fleece", g: 400, lo: 350, c: GOLD },
    { n: "Gloves Storm heavyweight hoodie", s: "450–500 GSM French terry", g: 500, lo: 450, c: GOLD },
  ];
  const x0 = 520, maxG = 600, wBar = W - 80 - x0;
  let body = "";
  for (let g = 0; g <= 500; g += 100) {
    const x = x0 + (g / maxG) * wBar;
    body += `<line x1="${x}" y1="150" x2="${x}" y2="${H - 100}" stroke="${LINE}" stroke-width="1"/>`;
    body += t(x, H - 78, `${g}`, 14, { anchor: "middle", fill: MUTED });
  }
  items.forEach((it, i) => {
    const y = 160 + i * 80;
    body += t(60, y + 24, it.n, 18, { bold: true });
    body += t(60, y + 48, it.s, 15, { fill: MUTED });
    const xa = x0 + ((it.lo || 0) / maxG) * wBar, xb = x0 + (it.g / maxG) * wBar;
    if (it.lo) {
      body += `<rect x="${x0}" y="${y + 10}" width="${xa - x0}" height="40" rx="6" fill="${GOLD}" opacity="0.35"/>`;
      body += `<rect x="${xa}" y="${y + 10}" width="${xb - xa}" height="40" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`;
      body += t(xb + 10, y + 37, `${it.lo}–${it.g} GSM`, 17, { bold: true });
    } else {
      body += `<rect x="${x0}" y="${y + 10}" width="${xb - x0}" height="40" rx="6" fill="${it.c}" stroke="${INK}" stroke-width="2"/>`;
      body += t(xb + 10, y + 37, `≈ ${it.g} GSM`, 17, { bold: true });
    }
  });
  body += t(x0, H - 60, "Grams per square meter", 14, { fill: MUTED });
  return frame("How heavy are popular hoodies, in GSM?", "Brands' published ounce weights converted to GSM (1 oz/yd² = 33.9 g/m²), checked December 24, 2026", body, "Gloves Storm buyer guides");
})();

images["how-to-check-hoodie-gsm"] = (() =>
  frame(
    "6 ways to check a hoodie's real GSM",
    "Ask for these before you approve fabric for a bulk order",
    checklist([
      ["Finished, not greige", "Ask for the weight after dyeing and washing"],
      ["Cut and weigh", "A 10 × 10 cm square: grams × 100 = GSM"],
      ["Composition", "Cotton %, poly %, fleece or French terry"],
      ["Shrinkage", "Length and width after three washes, under 5%"],
      ["Swatch first", "Feel the fabric in hand before the sample"],
      ["Same lot in bulk", "Bulk fabric must match the approved sample"],
    ]),
    "Gloves Storm buyer guides"
  ))();

// ============================================================ EMBROIDERY VS CHENILLE VS PUFF VS SCREEN

images["decoration-methods-side-by-side"] = (() => {
  const cw = 250, gap = (W - 120 - cw * 4) / 3;
  const cards = [
    { n: "Screen print", p: "1st location included", p2: "+$1.00 extra location", best: ["Big flat graphics", "1–6 solid colors", "Tees, hoodies, team shirts"] },
    { n: "Embroidery", p: "1st location included", p2: "+$1.50 extra location", best: ["Small chest logos", "Caps, polos, jackets", "Premium, lasts longest"] },
    { n: "3D puff print", p: "+$2.00 per location", p2: "Puff embroidery same price", best: ["Bold raised wordmarks", "Streetwear hoodies", "Thick letters only"] },
    { n: "Chenille patch", p: "+$3.00 per patch", p2: "Large patches quoted", best: ["Varsity letters", "Letterman jackets", "Collegiate crewnecks"] },
  ];
  let body = "";
  cards.forEach((c, i) => {
    const x = 60 + i * (cw + gap), y = 150;
    body += `<rect x="${x}" y="${y}" width="${cw}" height="420" rx="18" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>`;
    // swatch
    const sx = x + 25, sy = y + 22, sw = cw - 50, sh = 120;
    body += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="10" fill="${NAVY}"/>`;
    const cx = sx + sw / 2, cy = sy + sh / 2;
    if (i === 0) {
      body += `<rect x="${cx - 70}" y="${cy - 26}" width="140" height="52" rx="4" fill="${GOLD}"/>`;
      body += t(cx, cy + 10, "FLAT INK", 22, { bold: true, anchor: "middle", fill: NAVY });
    } else if (i === 1) {
      for (let k = 0; k < 16; k++) body += `<line x1="${cx - 64 + k * 8}" y1="${cy - 26}" x2="${cx - 58 + k * 8}" y2="${cy + 26}" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>`;
      body += `<rect x="${cx - 70}" y="${cy - 30}" width="140" height="60" rx="6" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="4 3"/>`;
    } else if (i === 2) {
      body += `<rect x="${cx - 70}" y="${cy - 22}" width="140" height="52" rx="14" fill="#000" opacity="0.35"/>`;
      body += `<rect x="${cx - 74}" y="${cy - 30}" width="140" height="52" rx="14" fill="#ffffff"/>`;
      body += t(cx - 4, cy + 6, "PUFF", 26, { bold: true, anchor: "middle", fill: NAVY });
    } else {
      body += `<circle cx="${cx}" cy="${cy}" r="48" fill="#ffffff" stroke="${GOLD}" stroke-width="8"/>`;
      for (let a = 0; a < 360; a += 30) { const r = (a * Math.PI) / 180; body += `<circle cx="${cx + Math.cos(r) * 26}" cy="${cy + Math.sin(r) * 26}" r="8" fill="none" stroke="${RED}" stroke-width="3"/>`; }
      body += t(cx, cy + 12, "A", 34, { bold: true, anchor: "middle", fill: RED });
    }
    body += t(x + 25, y + 180, c.n, 24, { bold: true });
    body += t(x + 25, y + 210, c.p, 16, { bold: true, fill: BRONZE });
    body += t(x + 25, y + 234, c.p2, 15, { fill: MUTED });
    c.best.forEach((l, j) => (body += t(x + 25, y + 280 + j * 30, "· " + l, 16)));
  });
  return frame("Embroidery vs chenille vs puff print vs screen print", "How each one looks, what it adds to the price, and what it is best for", body, "Gloves Storm buyer guides · 2026–27 prices");
})();

images["logo-size-limits-by-method"] = (() => {
  const cols = [
    { label: "Method", w: 230 },
    { label: "Smallest detail", w: 260 },
    { label: "Typical size", w: 270 },
    { label: "Largest size", w: 320 },
  ];
  const rows = [
    ["Screen print", ["Lines about 0.5 mm", "Text from 6 pt"], ["3–4 in chest", "10–12 in back"], ["About 12 × 14 in", "on an adult garment"]],
    ["Embroidery", ["Text from about 5 mm", "(0.2 in) tall"], ["3–4 in chest logo", "up to ~8,000 stitches"], ["Back designs quoted;", "large ones get stiff"]],
    ["3D puff print", ["Strokes from about", "2–3 mm thick"], ["8–12 in wordmark", "front or back"], ["Full front; keep", "shapes bold"]],
    ["Puff embroidery", ["Letters from about", "0.5 in tall"], ["2–4 in cap front", "or chest"], ["About 2.5 in tall", "on a cap front"]],
    ["Chenille patch", ["Letters from about", "2 in, no fine detail"], ["3–8 in letters", "or crest"], ["10–12 in back", "patches, quoted"]],
  ];
  return frame("Logo size limits for each decoration method", "Our production guidance: below the smallest detail, lines fill in or don't stitch cleanly", compareTable(cols, rows), "Gloves Storm buyer guides · guidance, confirmed on your mockup");
})();

images["decoration-cost-100-hoodies"] = (() => {
  const items = [
    ["Screen print front", 29.75],
    ["Embroidered chest", 29.75],
    ["Embroidered chest + screen print back", 30.75],
    ["Puff print front", 31.75],
    ["Puff print front + screen print back", 32.75],
    ["Chenille patch + embroidered chest", 32.75],
  ];
  const x0 = 560, maxV = 36, wBar = W - 160 - x0;
  let body = "";
  items.forEach(([n, v], i) => {
    const y = 160 + i * 66, w = (v / maxV) * wBar;
    body += t(60, y + 30, n, 18, { bold: true });
    body += `<rect x="${x0}" y="${y + 6}" width="${w}" height="38" rx="6" fill="${i < 2 ? GREY : GOLD}" stroke="${INK}" stroke-width="2"/>`;
    body += t(x0 + w + 12, y + 32, `$${v.toFixed(2)}  ·  $${Math.round(v * 100).toLocaleString("en-US")}`, 17, { bold: true });
  });
  body += t(60, H - 70, "Per hoodie and for 100 heavyweight hoodies at the 100–299 tier, shipping to the USA included", 15, { fill: MUTED });
  return frame("What each decoration adds: 100 heavyweight hoodies", "One screen print or embroidery location is included in the hoodie price", body, "Gloves Storm buyer guides · 2026–27 prices");
})();

// ============================================================ SAMPLE COST

images["sample-cost-by-garment"] = (() => {
  const items = [
    ["Embroidered cap or beanie", 50],
    ["T-shirt or polo", 60],
    ["Pullover hoodie", 70],
    ["Heavyweight hoodie", 80],
    ["Basketball or soccer uniform", 80],
    ["Tracksuit or sweatsuit set", 100],
    ["Varsity jacket", 130],
    ["Genuine leather jacket", 160],
  ];
  const x0 = 480, maxV = 180, wBar = W - 140 - x0;
  let body = "";
  items.forEach(([n, v], i) => {
    const y = 150 + i * 54, w = (v / maxV) * wBar;
    body += t(60, y + 28, n, 18, { bold: true });
    body += `<rect x="${x0}" y="${y + 6}" width="${w}" height="32" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`;
    body += t(x0 + w + 12, y + 29, `$${v}`, 18, { bold: true });
  });
  body += t(60, H - 64, "All-in: pattern, fabric, decoration, making and express courier to the USA. Credited against your bulk order.", 15, { fill: MUTED });
  return frame("What a custom sample costs, by garment", "Gloves Storm 2026–27 sample prices in USD", body, "Gloves Storm buyer guides · 2026–27 prices");
})();

images["sample-fee-credited-to-bulk"] = (() => {
  const steps = [
    ["1. Pay for the sample", "$80", "Heavyweight hoodie,", "made in 5–7 days"],
    ["2. Approve it", "✓", "Fit, fabric, print", "and labels checked"],
    ["3. Order 100 hoodies", "$2,975", "100 × $29.75,", "shipping included"],
    ["4. Sample credited", "−$80", "You pay $2,895", "for the bulk order"],
  ];
  const bw = 240, gap = (W - 120 - bw * 4) / 3;
  let body = "";
  steps.forEach((s, i) => {
    const x = 60 + i * (bw + gap), y = 200, hl = i === 3;
    body += `<rect x="${x}" y="${y}" width="${bw}" height="270" rx="18" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 3 : 1.5}"/>`;
    body += t(x + 22, y + 44, s[0], 19, { bold: true });
    body += t(x + 22, y + 120, s[1], 46, { bold: true, fill: hl ? BRONZE : INK });
    body += t(x + 22, y + 190, s[2], 16, { fill: MUTED });
    body += t(x + 22, y + 214, s[3], 16, { fill: MUTED });
    if (i < 3) body += `<path d="M ${x + bw + 6},${y + 135} l ${gap - 12},0" stroke="${INK}" stroke-width="3" marker-end="url(#ar2)"/>`;
  });
  body += `<defs><marker id="ar2" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${INK}"/></marker></defs>`;
  body += t(W / 2, 530, "The sample is not an extra cost once you order: its fee comes off your first bulk invoice.", 18, { anchor: "middle", bold: true });
  return frame("How the sample fee is credited against your bulk order", "Example: 100 heavyweight hoodies at the 100–299 tier", body, "Gloves Storm buyer guides · 2026–27 prices");
})();

images["sample-cost-compared"] = (() => {
  const cols = [
    { label: "Where the sample is made", w: 330 },
    { label: "Published sample cost", w: 300 },
    { label: "What it covers", w: 450 },
  ];
  const rows = [
    ["Gloves Storm, Sialkot", ["$50–$160 a sample", "Hoodie $70–$80"], ["Pattern, fabric, decoration, making,", "express courier; credited to bulk"]],
    ["US domestic factories", ["$150–$400 a garment", "Pattern often +$150–$400"], ["Maker's Row guide; pattern", "making often billed separately"]],
    ["UK factories and studios", ["Hoodie £80–£200+", "Pattern £25–£50 an hour"], ["Make it British guide;", "\"very rough ballpark figures\""]],
    ["LA development studio", ["From $800 per style", "Programs from $5,000"], ["Bomme Studio; for multi-style", "collections, 200+ units per style"]],
  ];
  return frame("What a clothing sample costs in different places", "Published figures, checked December 28, 2026", compareTable(cols, rows), "Gloves Storm buyer guides · verify before you order");
})();

// ============================================================ SHIPPING PAKISTAN TO USA

images["pakistan-to-usa-shipping-timeline"] = (() => {
  const stages = [
    ["Order finished", "Photos and video", "for your OK", 1, GREY],
    ["Packed, collected", "Cartons, packing list,", "commercial invoice", 1, GREY],
    ["In transit", "DHL or FedEx express,", "tracking number sent", 1, GOLD],
    ["US customs", "Cleared with duty", "already paid by us", 1, NAVY],
    ["Delivered", "To your door,", "nothing to pay", 1, "#2f7d4f"],
  ];
  const x0 = 60, total = stages.reduce((a, s) => a + s[3], 0), wAll = W - 120;
  let body = "", x = x0;
  stages.forEach(([n, a, b, w, c], i) => {
    const bw = (w / total) * wAll;
    body += `<rect x="${x + 3}" y="230" width="${bw - 6}" height="56" rx="10" fill="${c}"/>`;
    body += t(x + 14, 330, n, 18, { bold: true });
    body += t(x + 14, 358, a, 15, { fill: MUTED });
    body += t(x + 14, 380, b, 15, { fill: MUTED });
    x += bw;
  });
  body += t(x0 + ((W - 120) / 5), 205, "Pickup", 16, { bold: true });
  body += t(W - 60, 205, "4–7 working days door to door", 18, { bold: true, anchor: "end" });
  body += `<rect x="60" y="440" width="${W - 120}" height="110" rx="16" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>`;
  body += t(90, 482, "Bulk orders to the USA: shipping included, duty paid, no bill at your door.", 20, { bold: true });
  body += t(90, 516, "Samples: express courier for speed; any US duty on a sample is paid on arrival, or ask for slower duty-paid delivery.", 16, { fill: MUTED });
  return frame("Shipping clothing from Pakistan to the USA: the timeline", "What happens after your bulk order is finished in Sialkot", body, "Gloves Storm buyer guides");
})();

images["duty-paid-vs-duty-unpaid"] = (() => {
  const cols = [
    { x: 60, hl: true, h: "Delivered duty paid", s: "How we ship bulk orders to the USA", rows: [
      ["Who pays US duty", "The seller (we cover it)"],
      ["Bill at your door", "None"],
      ["Courier clearance charges", "Paid by the seller"],
      ["Delivery", "Straight to you once cleared"],
      ["Your landed cost", "Known before you order"],
    ] },
    { x: 615, hl: false, h: "Duty unpaid (receiver pays)", s: "How many overseas suppliers ship", rows: [
      ["Who pays US duty", "You, before release"],
      ["Bill at your door", "Duty plus courier charges"],
      ["Courier clearance charges", "Often added to your bill"],
      ["Delivery", "Held until you pay"],
      ["Your landed cost", "Only known on arrival"],
    ] },
  ];
  let body = "";
  cols.forEach((c) => {
    const w = 525;
    body += `<rect x="${c.x}" y="150" width="${w}" height="420" rx="18" fill="${c.hl ? "#fff3cc" : "#fff"}" stroke="${c.hl ? GOLD : LINE}" stroke-width="${c.hl ? 3 : 1.5}"/>`;
    body += t(c.x + 28, 198, c.h, 26, { bold: true });
    body += t(c.x + 28, 228, c.s, 16, { fill: MUTED });
    c.rows.forEach(([k, v], i) => {
      const y = 280 + i * 56;
      body += `<line x1="${c.x + 28}" y1="${y - 26}" x2="${c.x + w - 28}" y2="${y - 26}" stroke="${LINE}" stroke-width="1"/>`;
      body += t(c.x + 28, y, k, 16, { fill: MUTED });
      body += t(c.x + 28, y + 22, v, 18, { bold: true, fill: c.hl ? INK : RED });
    });
  });
  return frame("Duty paid vs duty unpaid: who pays when your order lands", "The terms on your quote decide whether a bill arrives with your boxes", body, "Gloves Storm buyer guides");
})();

images["no-surprise-charges-checklist"] = (() =>
  frame(
    "6 questions that stop surprise charges on delivery",
    "Ask any overseas supplier before you pay the deposit",
    checklist([
      ["Is shipping included?", "To your door, or only to a port or airport?"],
      ["Who pays US duty?", "Delivered duty paid, or paid by you on arrival?"],
      ["Courier and service", "DHL or FedEx express, or sea freight?"],
      ["Paperwork", "Commercial invoice, HTS codes, country of origin labels"],
      ["Samples vs bulk", "Are samples shipped on the same terms as bulk?"],
      ["Tracking and photos", "Tracking number and photos of packed cartons"],
    ]),
    "Gloves Storm buyer guides"
  ))();

for (const [name, svg] of Object.entries(images)) {
  const file = path.join(OUT, `${name}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(file);
  console.log("wrote", file, Math.round(fs.statSync(file).size / 1024) + " KB");
}
