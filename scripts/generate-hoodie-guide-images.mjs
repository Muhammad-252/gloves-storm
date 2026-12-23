/**
 * Draws the original infographics for the custom hoodie manufacturing article series
 * (production process, fabric weights, fit silhouettes, size chart, wash swatches, wash order,
 * print methods, decoration costs and label diagrams) as SVG, then saves them as WebP in
 * public/images/journal/hoodie-guides/. Same frame, colours and fonts as the startup brand
 * series (scripts/generate-startup-brand-images.mjs). Prices come from src/lib/data/priceList.ts.
 *
 *   node scripts/generate-hoodie-guide-images.mjs
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const OUT = path.join("public", "images", "journal", "hoodie-guides");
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

function frame(title, subtitle, body, footer = "Gloves Storm hoodie guides · 2026–27 prices") {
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

// Seeded random so the drawings are the same on every run
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

// ------------------------------------------------------------------ 1. Pillar hero: production process
images["custom-hoodie-production-process"] = (() => {
  const steps = [
    { t: "Brief", d: ["Sketch, reference", "or tech pack"], time: "Day 1" },
    { t: "Mockup & quote", d: ["Fabric, fit,", "decoration, price"], time: "48 hours" },
    { t: "Sample", d: ["Bulk fabric,", "real labels"], time: "5–7 days" },
    { t: "Courier", d: ["DHL or FedEx", "to your door"], time: "4–7 days" },
    { t: "Approve", d: ["Wear, wash,", "measure"], time: "Your call" },
    { t: "Bulk", d: ["Cut, sew, print,", "QC, pack"], time: "3–4 weeks" },
    { t: "Delivery", d: ["Courier to", "the USA"], time: "4–7 days" },
  ];
  const x0 = 100;
  const step = (W - 200) / (steps.length - 1);
  const y = 330;
  let body = `<line x1="${x0}" y1="${y}" x2="${W - 100}" y2="${y}" stroke="${INK}" stroke-width="6"/>`;
  steps.forEach((s, i) => {
    const x = x0 + i * step;
    const hl = i === 2 || i === 5;
    body += `<circle cx="${x}" cy="${y}" r="28" fill="${hl ? GOLD : INK}" stroke="${INK}" stroke-width="4"/>`;
    body += t(x, y + 10, String(i + 1), 28, { bold: true, anchor: "middle", fill: hl ? INK : "#fff" });
    body += t(x, y - 92, s.t, 20, { bold: true, anchor: "middle" });
    body += t(x, y - 62, s.time, 18, { bold: true, anchor: "middle", fill: BRONZE });
    s.d.forEach((l, j) => (body += t(x, y + 72 + j * 24, l, 16, { anchor: "middle", fill: MUTED })));
  });
  body += `<rect x="${W / 2 - 420}" y="${H - 150}" width="840" height="56" rx="28" fill="${INK}"/>`;
  body += t(W / 2, H - 113, "From 30 pieces per style, sizes mixed · about 8–10 weeks door to door", 22, { bold: true, anchor: "middle", fill: GOLD });
  return frame("How custom hoodies are made, step by step", "One sample round with our Sialkot factory, delivered to a US address", body);
})();

// ------------------------------------------------------------------ 2. Pillar: fabric weights
images["hoodie-fabric-weights"] = (() => {
  const cols = [
    { n: "Lightweight", g: "240–300 gsm", thick: 14, feel: ["Soft, close drape", "Gym and layering"], price: "Gym hoodie range", retail: "Retail $40–65" },
    { n: "Midweight", g: "350–400 gsm", thick: 26, feel: ["Warm, structured", "Classic pullover"], price: "From $32 / pc", retail: "Retail $55–90" },
    { n: "Heavyweight", g: "450–500 gsm", thick: 40, feel: ["Holds a boxy shape", "Streetwear standard"], price: "From $35 / pc", retail: "Retail $85–160" },
  ];
  const cw = 330;
  const gap = (W - 120 - cw * 3) / 2;
  let body = "";
  cols.forEach((c, i) => {
    const x = 60 + i * (cw + gap);
    const hl = i === 2;
    body += `<rect x="${x}" y="150" width="${cw}" height="400" rx="18" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 3 : 1.5}"/>`;
    body += t(x + 28, 200, c.n, 28, { bold: true });
    body += t(x + 28, 234, c.g, 22, { bold: true, fill: BRONZE });
    // fabric cross-section: loops on the back, flat face on top
    const fy = 290;
    body += `<rect x="${x + 28}" y="${fy}" width="${cw - 56}" height="${c.thick}" rx="4" fill="${INK}"/>`;
    for (let k = 0; k < 14; k++) {
      const lx = x + 36 + k * ((cw - 72) / 13);
      body += `<path d="M ${lx - 7},${fy + c.thick} q 7,${10 + c.thick / 3} 14,0" fill="none" stroke="${INK}" stroke-width="3"/>`;
    }
    body += t(x + 28, fy + c.thick + 50, "Fabric thickness, to scale", 14, { fill: MUTED });
    c.feel.forEach((l, j) => (body += t(x + 28, 410 + j * 28, l, 19)));
    body += t(x + 28, 490, c.price, 21, { bold: true });
    body += t(x + 28, 522, c.retail, 18, { fill: MUTED });
  });
  return frame("Hoodie fabric weights (GSM) compared", "Finished weight in grams per square meter · our 2026–27 prices, one print included", body);
})();

// ------------------------------------------------------------------ 3. Fit hero: three silhouettes
function fitHoodie(cx, top, k, f, fill) {
  // k = pixels per inch. f = { w, l, sh, sl, rib, drop }
  const hw = (f.w * k) / 2;
  const hs = (f.sh * k) / 2;
  const shY = top + (f.drop ? 1.2 : 1.6) * k;
  const armY = top + (f.drop ? 11 : 9.5) * k;
  const hemY = top + f.l * k;
  const ribTop = hemY - f.rib * k;
  const ribIn = (f.drop ? 1.2 : 0.4) * k;
  const neck = 3.6 * k;
  // Sleeves hang down and out at a fixed angle, as in a flat-lay drawing
  const ang = ((f.drop ? 62 : 66) * Math.PI) / 180;
  const sl = f.sl * k;
  const cuffW = 4.4 * k;
  const side = (sgn) => {
    const sx = cx + sgn * hs;
    const ax = cx + sgn * hw;
    const c1x = sx + sgn * Math.cos(ang) * sl;
    const c1y = shY + Math.sin(ang) * sl;
    // cuff runs from the outer point back toward the body
    const c2x = c1x - sgn * Math.sin(ang) * cuffW;
    const c2y = c1y + Math.cos(ang) * cuffW;
    return { sx, ax, c1x, c1y, c2x, c2y };
  };
  const L = side(-1);
  const R = side(1);
  const sleeve = (P) => `M ${P.sx},${shY} L ${P.c1x},${P.c1y} L ${P.c2x},${P.c2y} L ${P.ax},${armY} Z`;
  const body = `M ${cx - neck},${top} L ${L.sx},${shY} L ${L.ax},${armY} L ${cx - hw + ribIn},${ribTop} L ${cx - hw + ribIn},${hemY} L ${cx + hw - ribIn},${hemY} L ${cx + hw - ribIn},${ribTop} L ${R.ax},${armY} L ${R.sx},${shY} L ${cx + neck},${top} Q ${cx},${top + 2.6 * k} ${cx - neck},${top} Z`;
  const hood = `M ${cx - neck},${top} Q ${cx - neck - 0.8 * k},${top - 5.5 * k} ${cx},${top - 6.4 * k} Q ${cx + neck + 0.8 * k},${top - 5.5 * k} ${cx + neck},${top}`;
  const pocketTop = hemY - f.rib * k - 6 * k;
  const pocket = `M ${cx - 4.5 * k},${pocketTop} L ${cx + 4.5 * k},${pocketTop} L ${cx + 5.6 * k},${ribTop - 0.4 * k} L ${cx - 5.6 * k},${ribTop - 0.4 * k} Z`;
  return `<g>
    <path d="${sleeve(L)}" fill="${fill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="${sleeve(R)}" fill="${fill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="${body}" fill="${fill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="${hood}" fill="${fill}" stroke="${INK}" stroke-width="3.5"/>
    <path d="${pocket}" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <line x1="${cx - hw + ribIn}" y1="${ribTop}" x2="${cx + hw - ribIn}" y2="${ribTop}" stroke="${INK}" stroke-width="2.5"/>
    <line x1="${L.sx}" y1="${shY}" x2="${L.ax}" y2="${armY}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>
    <line x1="${R.sx}" y1="${shY}" x2="${R.ax}" y2="${armY}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>
  </g>`;
}

const FITS = {
  regular: { w: 21, l: 27.5, sh: 18.5, sl: 25, rib: 2.5, drop: false },
  boxy: { w: 24, l: 26, sh: 23, sl: 22.5, rib: 3.5, drop: true },
  oversized: { w: 25.5, l: 29, sh: 24, sl: 23, rib: 3, drop: true },
};

images["hoodie-fit-comparison"] = (() => {
  const k = 7.4;
  const top = 290;
  const items = [
    ["Regular fit", FITS.regular, 230, "#ffffff"],
    ["Boxy fit", FITS.boxy, 600, GOLD],
    ["Oversized fit", FITS.oversized, 970, "#ffffff"],
  ];
  let body = "";
  for (const [name, f, cx, fill] of items) {
    body += fitHoodie(cx, top, k, f, fill);
    body += t(cx, 195, name, 26, { bold: true, anchor: "middle" });
    body += t(cx, top + f.l * k + 34, `${f.w}" wide · ${f.l}" long`, 19, { bold: true, anchor: "middle" });
    body += t(cx, top + f.l * k + 60, f.drop ? `Dropped shoulder · ${f.rib}" rib` : `Set-in shoulder · ${f.rib}" rib`, 16, { anchor: "middle", fill: MUTED });
  }
  return frame("Regular vs boxy vs oversized hoodie fit", "Size M, measured flat in inches · drawn to the same scale", body);
})();

// ------------------------------------------------------------------ 4. Fit: boxy size chart
images["boxy-hoodie-size-chart"] = (() => {
  const rows = [
    ["Body width (A)", [22.5, 24, 25.5, 27, 28.5]],
    ["Body length (B)", [25, 26, 27, 28, 29]],
    ["Shoulder (C)", [21.5, 23, 24.5, 26, 27.5]],
    ["Sleeve (D)", [22, 22.5, 23, 23.5, 24]],
    ["Hood height", [14, 14.5, 15, 15, 15.5]],
  ];
  const sizes = ["S", "M", "L", "XL", "XXL"];
  let body = fitHoodie(250, 250, 6.6, FITS.boxy, "#ffffff");
  // measurement arrows on the drawing (size M)
  const k = 6.6;
  const cx = 250;
  const top = 250;
  const armY = top + 11 * k + 8;
  const arrow = (x1, y1, x2, y2, lbl, lx, ly) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${RED}" stroke-width="3"/>
     <circle cx="${x1}" cy="${y1}" r="4" fill="${RED}"/><circle cx="${x2}" cy="${y2}" r="4" fill="${RED}"/>
     ${t(lx, ly, lbl, 20, { bold: true, fill: RED, anchor: "middle" })}`;
  body += arrow(cx - 12 * k, armY, cx + 12 * k, armY, "A", cx, armY - 10);
  body += arrow(cx + 3.6 * k + 14, top, cx + 3.6 * k + 14, top + 26 * k, "B", cx + 3.6 * k + 34, top + 13 * k);
  body += arrow(cx - 11.5 * k, top + 1.2 * k - 16, cx + 11.5 * k, top + 1.2 * k - 16, "C", cx - 6 * k, top + 1.2 * k - 24);
  const tx = 520;
  const cwid = 98;
  body += t(tx, 180, "Inches", 18, { bold: true, fill: MUTED });
  sizes.forEach((s, i) => (body += t(tx + 190 + i * cwid, 180, s, 22, { bold: true, anchor: "middle" })));
  rows.forEach((r, j) => {
    const y = 200 + j * 66;
    const hl = j === 0;
    body += `<rect x="${tx - 14}" y="${y}" width="${W - 60 - tx + 14}" height="54" rx="10" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 2.5 : 1.5}"/>`;
    body += t(tx, y + 34, r[0], 18, { bold: true });
    r[1].forEach((v, i) => (body += t(tx + 190 + i * cwid, y + 35, String(v), 20, { anchor: "middle", fill: i === 1 ? INK : "#333", bold: i === 1 })));
  });
  body += t(tx, 560, "Grade per size: +1.5\" width · +1\" length · +1.5\" shoulder · +0.5\" sleeve", 17, { fill: MUTED });
  body += t(tx, 588, "Tolerance in bulk about ±0.5\". Measured flat after pre-shrinking.", 17, { fill: MUTED });
  return frame("Boxy hoodie size chart (S–XXL)", "A starting block for US streetwear brands, measured flat in inches", body);
})();

// ------------------------------------------------------------------ 5. Wash hero: swatches
function swatch(x, y, w, h, kind, seed) {
  const r = rng(seed);
  const id = `clip${seed}`;
  let inner = "";
  const base = { acid: "#2b2b2e", garment: "#5b6b4e", pigment: "#7d8a86", mineral: "#3d4452", enzyme: "#9c6f55" }[kind];
  inner += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${base}"/>`;
  if (kind === "acid") {
    for (let i = 0; i < 70; i++) {
      const cx = x + r() * w, cy = y + r() * h, rr = 6 + r() * 26;
      inner += `<ellipse cx="${cx}" cy="${cy}" rx="${rr * (1 + r())}" ry="${rr}" fill="#d9d6d0" opacity="${0.35 + r() * 0.5}" transform="rotate(${r() * 180} ${cx} ${cy})"/>`;
    }
    for (let i = 0; i < 40; i++) {
      const cx = x + r() * w, cy = y + r() * h;
      inner += `<ellipse cx="${cx}" cy="${cy}" rx="${4 + r() * 10}" ry="${3 + r() * 6}" fill="${base}" opacity="0.8"/>`;
    }
  } else if (kind === "garment") {
    // even deep color, darker seam lines
    inner += `<rect x="${x}" y="${y + h * 0.62}" width="${w}" height="10" fill="#45523a"/>`;
    inner += `<rect x="${x + w * 0.5 - 5}" y="${y}" width="10" height="${h * 0.62}" fill="#4d5b42"/>`;
    for (let i = 0; i < 18; i++) inner += `<rect x="${x}" y="${y + i * (h / 18)}" width="${w}" height="1.5" fill="#000" opacity="0.06"/>`;
  } else if (kind === "pigment") {
    for (let i = 0; i < 30; i++) {
      const cx = x + r() * w, cy = y + r() * h;
      inner += `<ellipse cx="${cx}" cy="${cy}" rx="${30 + r() * 50}" ry="${18 + r() * 30}" fill="#c9d1cd" opacity="${0.12 + r() * 0.18}"/>`;
    }
    inner += `<rect x="${x}" y="${y + h - 26}" width="${w}" height="26" fill="#cfd6d2" opacity="0.55"/>`;
  } else if (kind === "mineral") {
    for (let i = 0; i < 55; i++) {
      const cx = x + r() * w, cy = y + r() * h, rr = 12 + r() * 30;
      inner += `<ellipse cx="${cx}" cy="${cy}" rx="${rr * 1.4}" ry="${rr}" fill="#8b93a3" opacity="${0.12 + r() * 0.25}"/>`;
    }
  } else if (kind === "enzyme") {
    for (let i = 0; i < 40; i++) {
      const cx = x + r() * w, cy = y + r() * h;
      inner += `<ellipse cx="${cx}" cy="${cy}" rx="${40 + r() * 40}" ry="${30 + r() * 20}" fill="#c99a7f" opacity="${0.08 + r() * 0.1}"/>`;
    }
  }
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></clipPath>
    <g clip-path="url(#${id})">${inner}</g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${INK}" stroke-width="3"/>`;
}

const dots = (x, y, n, max = 5) => {
  let o = "";
  for (let i = 0; i < max; i++) o += `<circle cx="${x + i * 22}" cy="${y}" r="7.5" fill="${i < n ? INK : "none"}" stroke="${INK}" stroke-width="2"/>`;
  return o;
};

images["hoodie-wash-finishes"] = (() => {
  const items = [
    ["Acid wash", "acid", "Marbled, loud", 5, 3],
    ["Garment dye", "garment", "Rich, even", 1, 4],
    ["Pigment dye", "pigment", "Chalky, faded", 3, 4],
    ["Mineral wash", "mineral", "Cloudy, vintage", 3, 3],
    ["Enzyme wash", "enzyme", "Subtle, clean", 1, 5],
  ];
  const sw = 190;
  const gap = (W - 120 - sw * 5) / 4;
  let body = "";
  items.forEach(([name, kind, look, contrast, soft], i) => {
    const x = 60 + i * (sw + gap);
    body += swatch(x, 150, sw, 230, kind, 11 + i * 7);
    body += t(x, 418, name, 22, { bold: true });
    body += t(x, 446, look, 17, { fill: MUTED });
    body += t(x, 484, "Contrast", 15, { fill: MUTED });
    body += dots(x + 8, 504, contrast);
    body += t(x, 540, "Softness", 15, { fill: MUTED });
    body += dots(x + 8, 560, soft);
  });
  return frame("Hoodie washes and dyes compared", "All are garment processes on a finished hoodie · $2.50 per piece on our price list", body);
})();

// ------------------------------------------------------------------ 6. Wash: production order and shrinkage
images["garment-wash-process"] = (() => {
  const steps = [
    ["Cut bigger", ["Pattern + 3–5%", "for shrinkage"]],
    ["Sew", ["Cotton thread so", "it takes the dye"]],
    ["Wash or dye", ["Acid, garment,", "pigment, enzyme"]],
    ["Dry & measure", ["Check against", "your size chart"]],
    ["Print last", ["Screen, puff,", "embroidery, DTF"]],
  ];
  const bw = 190;
  const gap = (W - 120 - bw * 5) / 4;
  let body = "";
  steps.forEach(([n, d], i) => {
    const x = 60 + i * (bw + gap);
    const hl = i === 2 || i === 4;
    body += `<rect x="${x}" y="160" width="${bw}" height="170" rx="16" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 3 : 1.5}"/>`;
    body += `<circle cx="${x + 34}" cy="196" r="20" fill="${INK}"/>`;
    body += t(x + 34, 203, String(i + 1), 20, { bold: true, anchor: "middle", fill: GOLD });
    body += t(x + 20, 252, n, 22, { bold: true });
    d.forEach((l, j) => (body += t(x + 20, 284 + j * 24, l, 16, { fill: MUTED })));
    if (i < 4) body += `<path d="M ${x + bw + 6},245 l ${gap - 12},0 m -10,-9 l 10,9 l -10,9" fill="none" stroke="${INK}" stroke-width="3"/>`;
  });
  // shrinkage bars
  const y0 = 400;
  body += t(60, y0, "What the wash does to a boxy size M (26\" long, 24\" wide)", 20, { bold: true });
  const px = 14;
  const bar = (y, lbl, inches, color) =>
    `<rect x="300" y="${y}" width="${inches * px}" height="34" rx="6" fill="${color}"/>${t(60, y + 24, lbl, 18)}${t(310 + inches * px, y + 24, `${inches}"`, 18, { bold: true })}`;
  body += bar(y0 + 22, "Length before wash", 27.3, GREY);
  body += bar(y0 + 66, "Length after wash", 26, GOLD);
  body += t(60, y0 + 150, "Cut about 1.3\" longer so the finished hoodie lands on your size chart", 18, { fill: MUTED });
  return frame("How washed hoodies are made: the right order", "Wash before you decorate, and cut the pattern bigger for 3–5% shrinkage", body);
})();

// ------------------------------------------------------------------ 7. Print hero: method matrix
images["hoodie-printing-methods"] = (() => {
  const cols = ["Low cost", "Durability", "Fine detail", "Full color", "Soft feel"];
  const rows = [
    ["Screen print", [5, 5, 3, 2, 4]],
    ["DTF", [4, 4, 5, 5, 3]],
    ["DTG", [2, 3, 4, 5, 5]],
    ["Embroidery", [3, 5, 2, 1, 3]],
    ["3D puff print", [3, 4, 1, 1, 4]],
    ["Chenille patch", [2, 5, 1, 1, 3]],
  ];
  const left = 330;
  const colW = (W - 60 - left) / cols.length;
  let body = "";
  cols.forEach((c, i) => (body += t(left + i * colW + colW / 2, 165, c, 18, { bold: true, anchor: "middle", fill: MUTED })));
  rows.forEach((r, j) => {
    const y = 182 + j * 64;
    const hl = j === 0;
    body += `<rect x="50" y="${y}" width="${W - 100}" height="54" rx="10" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 2.5 : 1.5}"/>`;
    body += t(74, y + 35, r[0], 21, { bold: true });
    r[1].forEach((v, i) => (body += dots(left + i * colW + colW / 2 - 44, y + 27, v)));
  });
  body += t(60, H - 78, "Ratings for heavyweight cotton fleece hoodies at 30–300 pieces. 5 = best.", 16, { fill: MUTED });
  return frame("Hoodie printing methods compared", "Screen print, DTF, DTG, embroidery, puff and chenille on custom hoodies", body);
})();

// ------------------------------------------------------------------ 8. Print: decoration cost per hoodie
images["hoodie-decoration-cost"] = (() => {
  const items = [
    ["Screen print front", 29.75],
    ["Screen print front + back", 30.75],
    ["Embroidered chest + screen back", 30.75],
    ["DTF front + DTF back", 31.25],
    ["3D puff front + screen back", 32.75],
    ["Chenille patch + embroidered chest", 32.75],
    ["Acid wash + 3D puff front", 34.25],
  ];
  const left = 420;
  const maxV = 36;
  const scale = (W - 60 - left - 90) / maxV;
  let body = "";
  items.forEach(([n, v], i) => {
    const y = 160 + i * 60;
    const hl = i === 4;
    body += t(60, y + 30, n, 19, { bold: hl });
    body += `<rect x="${left}" y="${y + 6}" width="${29.75 * scale}" height="36" rx="6" fill="${GREY}"/>`;
    if (v > 29.75) body += `<rect x="${left + 29.75 * scale}" y="${y + 6}" width="${(v - 29.75) * scale}" height="36" rx="0" fill="${GOLD}"/>`;
    body += t(left + v * scale + 12, y + 32, money(v), 19, { bold: true });
  });
  body += legend([[GREY, "Hoodie with one print or embroidery included ($29.75)"], [GOLD, "Add-ons"]], H - 92);
  return frame("What decoration adds to a custom hoodie", "Heavyweight 450–500 gsm hoodie at 100 pieces · our 2026–27 price list", body);
})();

// ------------------------------------------------------------------ 9. Labels hero: anatomy
images["clothing-label-anatomy"] = (() => {
  let body = hoodie(330, 400, 1.15, "#ffffff");
  // neck label
  body += `<rect x="306" y="${400 - 1.15 * 92}" width="48" height="20" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>`;
  // side seam care label
  body += `<rect x="${330 + 1.15 * 112}" y="${400 + 1.15 * 70}" width="16" height="44" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>`;
  // hem flag label
  body += `<rect x="${330 - 1.15 * 100}" y="${400 + 1.15 * 130}" width="26" height="14" rx="2" fill="${INK}"/>`;
  // hang tag
  body += `<path d="M 342,${400 - 1.15 * 84} q 30,30 70,40" fill="none" stroke="${INK}" stroke-width="2"/>`;
  body += `<rect x="404" y="${400 - 1.15 * 84 + 30}" width="44" height="66" rx="5" fill="${GOLD}" stroke="${INK}" stroke-width="2.5" transform="rotate(14 426 ${400 - 1.15 * 84 + 63})"/>`;
  const callouts = [
    [1, "Neck label or tagless print", ["Brand, size, Made in Pakistan.", "Origin must be inside center neck."], 294],
    [2, "Care and content label", ["Fiber %, RN or company name,", "care instructions. Side seam."], 388],
    [3, "Hang tag", ["Price, barcode or SKU, story.", "Not required, sells the piece."], 482],
    [4, "Flag or hem label", ["Optional outside branding", "on hem, sleeve or pocket."], 576],
  ];
  const cx = 640;
  callouts.forEach(([n, title, lines], i) => {
    const y = 160 + i * 104;
    body += `<circle cx="${cx}" cy="${y + 16}" r="20" fill="${INK}"/>`;
    body += t(cx, y + 23, String(n), 20, { bold: true, anchor: "middle", fill: GOLD });
    body += t(cx + 36, y + 22, title, 22, { bold: true });
    lines.forEach((l, j) => (body += t(cx + 36, y + 50 + j * 24, l, 17, { fill: MUTED })));
  });
  // numbers on the drawing
  const mark = (x, y, n) => `<circle cx="${x}" cy="${y}" r="15" fill="${INK}"/>${t(x, y + 6, String(n), 16, { bold: true, anchor: "middle", fill: GOLD })}`;
  body += mark(268, 400 - 1.15 * 92 + 10, 1);
  body += mark(330 + 1.15 * 112 + 40, 400 + 1.15 * 70 + 22, 2);
  body += mark(470, 400 - 1.15 * 84 + 30, 3);
  body += mark(330 - 1.15 * 100 - 22, 400 + 1.15 * 130 + 8, 4);
  return frame("Where labels go on a hoodie", "What US brands need on every piece, and what is optional", body);
})();

// ------------------------------------------------------------------ 10. Labels: care label example
function careSymbols(x, y) {
  let o = "";
  // wash tub with one dot (cold)
  o += `<path d="M ${x},${y} l 8,34 l 44,0 l 8,-34" fill="none" stroke="${INK}" stroke-width="3"/><path d="M ${x},${y} q 15,-10 30,0 q 15,10 30,0" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="${x + 30}" cy="${y + 20}" r="3.5" fill="${INK}"/>`;
  // non-chlorine bleach triangle with stripes
  const bx = x + 90;
  o += `<path d="M ${bx},${y + 34} l 30,-46 l 30,46 Z" fill="none" stroke="${INK}" stroke-width="3"/><line x1="${bx + 22}" y1="${y + 30}" x2="${bx + 32}" y2="${y + 8}" stroke="${INK}" stroke-width="2.5"/><line x1="${bx + 32}" y1="${y + 30}" x2="${bx + 42}" y2="${y + 8}" stroke="${INK}" stroke-width="2.5"/>`;
  // tumble dry low: square, circle, one dot
  const dx = x + 180;
  o += `<rect x="${dx}" y="${y - 12}" width="46" height="46" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="${dx + 23}" cy="${y + 11}" r="16" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="${dx + 23}" cy="${y + 11}" r="3.5" fill="${INK}"/>`;
  // iron low with one dot
  const ix = x + 260;
  o += `<path d="M ${ix},${y + 30} l 56,0 l 0,-14 q 0,-24 -30,-24 l -16,0 l -10,38 Z" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="${ix + 32}" cy="${y + 16}" r="3.5" fill="${INK}"/>`;
  // do not dry clean: circle with X
  const cx = x + 360;
  o += `<circle cx="${cx + 20}" cy="${y + 11}" r="20" fill="none" stroke="${INK}" stroke-width="3"/><line x1="${cx - 2}" y1="${y - 11}" x2="${cx + 42}" y2="${y + 33}" stroke="${INK}" stroke-width="3"/><line x1="${cx + 42}" y1="${y - 11}" x2="${cx - 2}" y2="${y + 33}" stroke="${INK}" stroke-width="3"/>`;
  return o;
}

images["us-care-label-example"] = (() => {
  let body = "";
  const lx = 90;
  const lw = 520;
  body += `<rect x="${lx}" y="150" width="${lw}" height="450" rx="10" fill="#ffffff" stroke="${INK}" stroke-width="3"/>`;
  body += `<line x1="${lx}" y1="185" x2="${lx + lw}" y2="185" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 6"/>`;
  const lines = [
    ["YOUR BRAND", 26, true],
    ["RN 123456", 20, false],
    ["Size L", 20, false],
    ["80% Cotton, 20% Polyester", 21, true],
    ["Rib: 95% Cotton, 5% Spandex", 18, false],
    ["Made in Pakistan", 21, true],
    ["Machine wash cold, inside out,", 18, false],
    ["with like colors. Only non-chlorine", 18, false],
    ["bleach when needed. Tumble dry low.", 18, false],
    ["Cool iron, do not iron print.", 18, false],
  ];
  lines.forEach(([s, size, bold], i) => (body += t(lx + lw / 2, 228 + i * 30, s, size, { bold, anchor: "middle" })));
  body += careSymbols(lx + 50, 548);
  const notes = [
    ["Company identity", "Your trading name or free FTC RN number"],
    ["Fiber content", "Generic names, % by weight, largest first"],
    ["Country of origin", "On a neck label too, at inside center neck"],
    ["Care instructions", "Wash, bleach, dry and iron; symbols allowed"],
  ];
  notes.forEach(([h, d], i) => {
    const y = 190 + i * 100;
    body += `<rect x="680" y="${y}" width="460" height="80" rx="14" fill="${i === 2 ? "#fff3cc" : "#fff"}" stroke="${i === 2 ? GOLD : LINE}" stroke-width="${i === 2 ? 2.5 : 1.5}"/>`;
    body += t(704, y + 34, h, 21, { bold: true });
    body += t(704, y + 62, d, 16, { fill: MUTED });
  });
  return frame("A US-compliant hoodie care label", "What the FTC requires on clothing sold in the USA · example only", body, "Gloves Storm hoodie guides · not legal advice");
})();

// ------------------------------------------------------------------ 11. Best manufacturers: published minimums
images["hoodie-manufacturers-minimums-compared"] = (() => {
  const rows = [
    ["Tapstitch", 0, 0, "No minimum, made to order", "Own styles only"],
    ["Gloves Storm", 30, 30, "30 per style, sizes mixed", "Your fabric, fit and labels"],
    ["Affix Apparel", 50, 50, "As low as 50 pieces", "Los Angeles"],
    ["Bryden Apparel", 80, 100, "80–100 per color per design", "480–500 per order, 6 designs"],
    ["Bomme Studio", 150, 150, "150 per style, cut and sew", "Los Angeles · 600 full package"],
  ];
  const left = 300;
  const maxV = 160;
  const scale = (W - 60 - left - 340) / maxV;
  let body = "";
  rows.forEach(([n, lo, hi, label, note], i) => {
    const y = 165 + i * 82;
    const hl = n === "Gloves Storm";
    body += `<rect x="50" y="${y}" width="${W - 100}" height="70" rx="12" fill="${hl ? "#fff3cc" : "#fff"}" stroke="${hl ? GOLD : LINE}" stroke-width="${hl ? 2.5 : 1.5}"/>`;
    body += t(74, y + 43, n, 22, { bold: true });
    if (hi > 0) {
      body += `<rect x="${left}" y="${y + 22}" width="${lo * scale}" height="26" rx="5" fill="${hl ? GOLD : GREY}"/>`;
      if (hi > lo) body += `<rect x="${left + lo * scale}" y="${y + 22}" width="${(hi - lo) * scale}" height="26" rx="0" fill="${hl ? GOLD : GREY}" opacity="0.5"/>`;
    } else {
      body += `<circle cx="${left + 8}" cy="${y + 35}" r="8" fill="${GREY}"/>`;
    }
    const tx = left + Math.max(hi, 2) * scale + 18;
    body += t(tx, y + 32, label, 17, { bold: true });
    body += t(tx, y + 55, note, 15, { fill: MUTED });
  });
  body += t(60, H - 76, "Published minimums from each company's own website, checked December 23, 2026. Confirm before ordering.", 15, { fill: MUTED });
  return frame("Hoodie manufacturers for small brands: published minimums", "Pieces per style or design · bar length to scale", body, "Gloves Storm hoodie guides");
})();

// ------------------------------------------------------------------ 12. Best manufacturers: oz to GSM
images["hoodie-oz-to-gsm"] = (() => {
  const rows = [8, 9, 10, 11, 12, 13, 14, 15, 16];
  const left = 150;
  const bw = (W - 120 - left + 60) / rows.length - 14;
  const base = 530;
  const sc = 0.58;
  let body = "";
  const band = (from, to, label, color) => {
    const x1 = left + (from - 8) * (bw + 14);
    const x2 = left + (to - 8) * (bw + 14) + bw;
    return `<rect x="${x1 - 6}" y="140" width="${x2 - x1 + 12}" height="34" rx="8" fill="${color}"/>${t((x1 + x2) / 2, 163, label, 17, { bold: true, anchor: "middle" })}`;
  };
  body += band(8, 9, "Midweight", "#e9e6df");
  body += band(10, 12, "All-season", "#e9e6df");
  body += band(13, 16, "Heavyweight", "#fff3cc");
  rows.forEach((oz, i) => {
    const gsm = Math.round(oz * 33.906);
    const x = left + i * (bw + 14);
    const h = gsm * sc;
    const hl = oz >= 13;
    body += `<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="6" fill="${hl ? GOLD : GREY}"/>`;
    body += t(x + bw / 2, base - h - 10, `${gsm}`, 18, { bold: true, anchor: "middle" });
    body += t(x + bw / 2, base + 28, `${oz} oz`, 18, { anchor: "middle" });
  });
  body += t(60, base - 6, "GSM", 17, { bold: true, fill: MUTED });
  body += t(60, base + 28, "oz/yd²", 17, { bold: true, fill: MUTED });
  body += t(60, base + 70, "GSM ≈ ounces per square yard × 34. A 14 oz fleece is about 475 GSM.", 18, { fill: MUTED });
  return frame("Hoodie fabric weight: ounces to GSM", "US blank brands list oz per square yard; factories quote grams per square meter", body, "Gloves Storm hoodie guides");
})();

// ------------------------------------------------------------------ 13. Best manufacturers: checklist
images["hoodie-manufacturer-checklist"] = (() => {
  const items = [
    ["Minimum order", "Per style, per color and per order? Sizes mixed?"],
    ["Fabric", "GSM, cotton/poly mix, fleece or French terry, swatches"],
    ["Sample", "Cost, days to make, courier time, credited to bulk?"],
    ["Decoration", "Embroidery, print and labels done in-house or sent out?"],
    ["Shipping", "Courier or sea, DDP or not, what the quote covers"],
    ["Approvals", "Mockup, sample photos and bulk photos before you pay"],
  ];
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
  return frame("6 things to check before you choose a hoodie manufacturer", "Get each answer in writing before you pay a deposit", body, "Gloves Storm hoodie guides");
})();

for (const [name, svg] of Object.entries(images)) {
  const file = path.join(OUT, `${name}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(file);
  console.log("wrote", file, Math.round(fs.statSync(file).size / 1024) + " KB");
}
