/**
 * One-off fix (2026-12-23): older journal posts said our prices were "ex-factory" with shipping
 * "quoted for each order" and DDP "on request". wahab confirmed that prices include shipping,
 * bulk orders to the USA are delivered duty paid (we cover the US import duty), samples go by
 * express and any US duty on a sample is paid by the buyer unless they ask for duty-paid delivery,
 * and for the UK and Europe shipping is included and duty-paid delivery is available, confirmed
 * on the quote. Wording matches BUSINESS_CONFIG in src/lib/business.ts.
 *
 * Applies the same text replacements to the published posts in Supabase and to the HTML drafts
 * in scripts/ (so a future re-publish keeps the fix). The hoodie guides are not touched here:
 * they are fixed in their drafts and re-published with scripts/blog-hoodie-guides/publish.mjs.
 *
 *   node scripts/fix-journal-shipping-wording.mjs           -> dry run: list what would change
 *   node scripts/fix-journal-shipping-wording.mjs --apply   -> update the drafts and the live posts
 *   node scripts/fix-journal-shipping-wording.mjs --apply --drafts-only -> update the drafts only
 */
import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

const apply = process.argv.includes("--apply");
const draftsOnly = process.argv.includes("--drafts-only");

const US_BULK = "Bulk orders to the USA are delivered duty paid: we cover the US import duty.";
const SAMPLE =
  "Samples go straight to you by express courier for speed, and any US import duty on a sample is paid by you on arrival; if you prefer, we can send your sample duty paid, which takes a little longer.";
const UK_EU = "For the UK and Europe, shipping is included and duty-paid delivery is available; we confirm the terms on your quote.";

// [old, new]. Each old string is exact text from the posts; where it appears it is replaced everywhere.
const REPLACEMENTS = [
  // Price table intros
  [", ex-factory Sialkot, and include ", " and include shipping to the USA, "],
  ["Prices are in USD, ex-factory Sialkot. They include ", "Prices are in USD and include shipping to the USA. They also include "],
  // Team uniform cost: shipping and duties section
  [
    "Uniform prices are ex-factory. Bulk shipping is quoted for each order based on weight and destination, and goes by DHL or FedEx in 4–7 working days to the USA, UK, Europe and Australia. Import duties depend on your country: since August 2025, the USA charges duty on all imported goods, including small parcels. If you prefer one all-in price, ask for door-to-door DDP delivery, where we handle customs and duties for you.",
    `Uniform prices include shipping, by DHL or FedEx in 4–7 working days to the USA, UK, Europe and Australia. ${US_BULK} Since August 2025 the USA charges duty on all imported goods, including small parcels. ${SAMPLE} ${UK_EU}`,
  ],
  ["Samples are extra, and shipping is quoted for each order.", `Samples are extra. Shipping to the USA is included, and bulk orders are delivered duty paid.`],
  ["Shipping is quoted for each order by weight and destination.", `Shipping to the USA is included, and bulk orders are delivered duty paid.`],
  [", with door-to-door DDP delivery available on request.", ", door to door, with US import duty on bulk orders covered by us."],
  [", with DDP delivery available on request.", ", with US import duty on bulk orders covered by us."],
  ["DDP with duties handled is available on request.", `Shipping is included. ${US_BULK}`],
  ["and can quote DDP (Delivered Duty Paid) delivery on request.", "and bulk orders to the USA are delivered duty paid (DDP)."],
  // Hoodie cost
  [
    "Bulk shipping is quoted separately for each order, based on weight and destination; door-to-door DDP delivery, with customs and duties handled, is available on request.",
    `Shipping to the USA is included in these prices. ${US_BULK}`,
  ],
  // Low MOQ, Pakistan vs China
  [", with DDP available on request.", ", with shipping included and US import duty on bulk orders covered by us."],
  ["(DDP on request)", "(shipping included; US bulk orders duty paid)"],
  // Private label activewear
  ["DDP (Delivered Duty Paid) air freight to the USA, UK and EU (3–5 days)", "Shipping included; US bulk orders delivered duty paid (DDP); 4–7 working days by air"],
  [
    "Yes, we ship DDP to the UK, with air freight taking about 3 to 5 business days and sea freight taking 25 to 35 days for larger consignments.",
    "Yes. Shipping to the UK is included, duty-paid delivery is available and we confirm the terms on your quote. Air delivery takes about 4 to 7 working days.",
  ],
  ["and finished garments ship DDP to the USA, UK and EU.", "and bulk orders to the USA are delivered duty paid, with duty-paid delivery available to the UK and EU."],
  // Author bio in the import guides
  ["and ships them ex-factory or door to door with duties paid.", "and ships them door to door, with shipping included in the price."],
  // EU / GSP+
  ["We ship duty paid from our side; any local charges on arrival, such as import VAT or a courier clearance fee, are paid by you.", `Shipping is included in our prices. ${UK_EU}`],
  // Importing clothing guide: how we handle shipping and duties
  ["Our prices are ex-factory Sialkot, with every price published on our", "Our prices include shipping, with every price published on our"],
  [". We ship by DHL or FedEx in 4–7 working days, duty paid from our side:", ". We ship by DHL or FedEx in 4–7 working days:"],
  [
    "<li><strong>USA:</strong> door to door with duties paid (DDP). US import duty and tariffs are paid by us and included in your quote, so nothing is due when the parcel arrives.</li>",
    `<li><strong>USA:</strong> bulk orders go door to door, delivered duty paid (DDP): we cover the US import duty and tariffs, so nothing is due when the parcel arrives. ${SAMPLE}</li>`,
  ],
  [
    "<li><strong>UK and Europe:</strong> we ship duty paid from Pakistan. Any local charges on arrival, such as import VAT or the courier's clearance fee, are paid by you; VAT-registered businesses reclaim the VAT.</li>",
    "<li><strong>UK and Europe:</strong> shipping is included and duty-paid delivery is available; we confirm the terms, including import VAT, on your quote.</li>",
  ],
  ["\n    <li><strong>Your own forwarder:</strong> if you prefer, we hand the goods ex-factory to your forwarder, who handles freight and customs.</li>", ""],
  ["Whichever you choose, we put", "We also put"],
  ["with a factory price and a delivered, duty-paid price, so you can see", "with a delivered price, so you can see"],
  // US import duty guide
  ["and we will quote both an ex-factory price and a DDP price to your door within 48 hours.", "and we will quote a delivered, duty-paid price to your door within 48 hours."],
  [
    "Because the shipment is under $2,500 it can usually clear as an informal entry through the courier, without a customs broker.",
    "Because the shipment is under $2,500 it can usually clear as an informal entry through the courier, without a customs broker. This is what the order costs a club that imports it itself. Gloves Storm's prices already include shipping, and we deliver US bulk orders duty paid, so with us the club pays the kit price and nothing on arrival.",
  ],
  // Landed cost guide
  [
    "A fair DDP quote should land close to the DAP total; if it is much higher, ask for a breakdown.",
    "A fair DDP quote should land close to the DAP total; if it is much higher, ask for a breakdown. Our own prices already include shipping, and we deliver US bulk orders duty paid.",
  ],
  // Startup cost guide
  [
    "<li><strong>Gross profit:</strong> about <strong>$46.26, or 49%</strong>, before shipping the order to your customer, returns and ads.</li>",
    "<li><strong>Gross profit:</strong> about <strong>$46.26, or 49%</strong>, before shipping the order to your customer, returns and ads.</li>\n    <li><strong>With Gloves Storm:</strong> shipping is already in our price and US bulk orders are delivered duty paid, so the freight and duty lines above are covered by us and the same hoodie lands at about $32.55, for a gross profit of about $59, or 62%.</li>",
  ],
];

const SKIP = new Set(["custom-hoodie-manufacturer-guide", "best-hoodie-manufacturers-for-small-brands"]);

function fix(text) {
  let out = text;
  const used = [];
  for (const [a, b] of REPLACEMENTS) {
    if (out.includes(a)) {
      out = out.split(a).join(b);
      used.push(a.slice(0, 60));
    }
  }
  return { out, used };
}

// Drafts
const draftFiles = [
  ...fs.readdirSync("scripts/blog-drafts").map((f) => path.join("scripts/blog-drafts", f)),
  "scripts/blog-import-tariffs/series.mjs",
  "scripts/build-keyword-articles.py",
].filter((f) => !/blog-2[3-8]-/.test(f));
for (const f of draftFiles) {
  const { out, used } = fix(fs.readFileSync(f, "utf8"));
  if (used.length) {
    console.log(`draft ${f}: ${used.length} change(s)`);
    if (apply) fs.writeFileSync(f, out);
  }
}

// Live posts
if (draftsOnly) process.exit(0);
const env = {};
for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const i = line.indexOf("=");
  if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const { data, error } = await supabase.from("blog_posts").select("id, slug, content");
if (error) throw error;
for (const p of data) {
  if (SKIP.has(p.slug)) continue;
  const { out, used } = fix(p.content || "");
  if (!used.length) continue;
  console.log(`post ${p.slug}: ${used.length} change(s)`);
  used.forEach((u) => console.log(`   - ${u}`));
  if (apply) {
    const { error: e } = await supabase.from("blog_posts").update({ content: out }).eq("id", p.id);
    if (e) throw new Error(`${p.slug}: ${e.message}`);
  }
}
const left = [];
for (const p of data) if (!SKIP.has(p.slug) && /ex-factory|quoted (separately )?for each order|available on request/i.test(fix(p.content || "").out)) left.push(p.slug);
console.log(left.length ? `Still mention ex-factory / quoted / on request: ${left.join(", ")}` : "No ex-factory wording left.");
console.log(apply ? "Applied." : "Dry run only. Use --apply to save.");
