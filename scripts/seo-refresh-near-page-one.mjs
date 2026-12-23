/**
 * SEO refresh (2026-12-23) for the three journal posts closest to page 1 in Search Console
 * (last 3 months, read 2026-12-23). wahab approved improving them.
 *
 *   custom-team-uniforms-manufacturer-guide  -> "branded team uniforms" (position 9.5)
 *   low-moq-clothing-manufacturers-for-startups -> "streetwear brand manufacturer low minimum" (9.2),
 *                                                "low moq clothing manufacturer" (36), low MOQ activewear /
 *                                                sportswear manufacturer (47–70)
 *   bjj-rash-guard-manufacturer-guide         -> "rash guard manufacturer" (15.9), rash guard queries (~43)
 *
 * Each post gets new sections that answer those searches in their own words (H2 + first sentence),
 * inserted before an existing H2, and an updated "Last updated" date. Sections are skipped if their
 * id is already in the post, so running this twice changes nothing. The live post in Supabase is
 * the source of truth; the same insertions are applied to the drafts in scripts/blog-drafts/ when
 * the anchor is found there.
 *
 *   node scripts/seo-refresh-near-page-one.mjs           -> dry run
 *   node scripts/seo-refresh-near-page-one.mjs --apply   -> update the drafts and the live posts
 *   node scripts/seo-refresh-near-page-one.mjs --apply --drafts-only -> update the drafts only
 *   node scripts/seo-refresh-near-page-one.mjs --preview out.html -> write the new sections to a page
 */
import fs from "fs";
import { createClient } from "@supabase/supabase-js";
import { tokens } from "./blog-hoodie-guides/series.mjs";

const apply = process.argv.includes("--apply");
const previewAt = process.argv.indexOf("--preview");
const draftsOnly = process.argv.includes("--drafts-only");

const T = tokens({ publishOn: "2026-12-23" });
const fill = (html) => {
  let out = html;
  for (const key of Object.keys(T).sort((a, b) => b.length - a.length)) out = out.split(key).join(T[key]);
  const left = out.match(/\{\{[A-Z_]+\}\}/);
  if (left) throw new Error(`unknown placeholder ${left[0]}`);
  return out;
};

const POSTS = [
  {
    slug: "custom-team-uniforms-manufacturer-guide",
    draft: "scripts/blog-drafts/updated-custom-team-uniforms-manufacturer-guide.html",
    dates: [["Last updated: November 2026", "Last updated: December 23, 2026"]],
    sections: [
      {
        id: "branded-team-uniforms",
        before: '<h2 id="team-uniforms-market-category"',
        html: `<h2 id="branded-team-uniforms" {{H2}}>
    Branded team uniforms: putting your club's brand on every piece
  </h2>

  <p>
    Branded team uniforms are uniforms where every piece carries the same club identity: the same crest, the same colors and the same sponsor layout on the game jersey, the shorts, the warm-up and the bag. That is what makes a team look like a program rather than a group of players in matching shirts, and it is what clubs, schools and team dealers ask a manufacturer for. Here is how to get it right.
  </p>

  <h3 id="branded-crest-and-colors" {{H3}}>
    One crest, one set of colors, every fabric
  </h3>

  <p>
    Your brand colors have to match across different materials: sublimated polyester on jerseys, tricot on tracksuits, embroidery thread on caps and crests. Each takes color differently, so give your manufacturer Pantone (PMS) codes, not screen colors, and approve a physical color standard on the sample. Ask for the crest as a vector file in every size it will be used, from a 3 inch chest crest to a 1 inch sleeve badge, and check that small versions are simplified enough to stay sharp when embroidered.
  </p>

  <h3 id="where-the-brand-goes" {{H3}}>
    Where the brand goes on each piece
  </h3>

  <div {{TW}}>
    <table {{T}}>
      <thead>
        <tr {{THR}}>
          <th {{TH}}>Piece</th>
          <th {{TH}}>Club brand</th>
          <th {{TH}}>Sponsors</th>
          <th {{TH}}>Personalization</th>
        </tr>
      </thead>
      <tbody {{TB}}>
        <tr {{TR}}><td {{TDB}}>Game jersey</td><td {{TD}}>Crest on the left chest, club colors and pattern</td><td {{TD}}>Main sponsor on the front, secondary on the sleeve or upper back</td><td {{TD}}>Name and number on the back, number on the front or shorts</td></tr>
        <tr {{TR}}><td {{TDB}}>Shorts</td><td {{TD}}>Small crest or club mark on the leg</td><td {{TD}}>Optional sponsor on the back of the leg</td><td {{TD}}>Player number</td></tr>
        <tr {{TR}}><td {{TDB}}>Warm-up tracksuit or quarter-zip</td><td {{TD}}>Embroidered crest on the chest</td><td {{TD}}>Usually none, or one on the back</td><td {{TD}}>Initials or number optional</td></tr>
        <tr {{TR}}><td {{TDB}}>Cap and bag</td><td {{TD}}>Embroidered crest or club wordmark</td><td {{TD}}>Rarely</td><td {{TD}}>Player name on the bag if wanted</td></tr>
      </tbody>
    </table>
  </div>

  <h3 id="branded-beyond-the-jersey" {{H3}}>
    Branding beyond the game kit
  </h3>

  <p>
    Most clubs order the game kit first and add the rest over a season. Ordering from one manufacturer keeps the crest and colors consistent across everything. Our published prices at 30 to 99 pieces include a <a href="/products/sportswear-teamwear/custom-tracksuits" {{L}}>team tracksuit</a> at $39 a set, a <a href="/products/sportswear-teamwear/custom-quarter-zip-tops" {{L}}>quarter-zip warm-up top</a> at $23, an <a href="/products/clothing-streetwear/custom-embroidered-caps" {{L}}>embroidered cap</a> at $11, and <a href="/products/sportswear-teamwear/custom-team-bags" {{L}}>team bags</a> made to your colors. For a club shop, add woven club labels and hang tags at $0.50 a piece so fan and parent merchandise looks retail-ready.
  </p>

  <p>
    You can see branded uniforms we have made for basketball, baseball, American football and soccer teams on our <a href="/previous-work" {{L}}>previous work</a> page, and compare costs by sport in <a href="/journal/how-much-do-custom-team-uniforms-cost" {{L}}>how much custom team uniforms cost</a>.
  </p>`,
      },
    ],
  },
  {
    slug: "low-moq-clothing-manufacturers-for-startups",
    draft: "scripts/blog-drafts/updated-low-moq-clothing-manufacturers-for-startups.html",
    dates: [["Last updated: November 2026", "Last updated: December 23, 2026"]],
    sections: [
      {
        id: "streetwear-brand-manufacturer-low-minimum",
        before: '<h2 id="how-to-choose"',
        html: `<h2 id="streetwear-brand-manufacturer-low-minimum" {{H2}}>
    Streetwear brand manufacturer with a low minimum: what to expect
  </h2>

  <p>
    A streetwear brand manufacturer with a low minimum should make your own heavyweight blanks, cut your fit and decorate in-house from about 30 to 100 pieces per style, not just print on stock blanks. Streetwear is where low minimums matter most, because drops are small, colorways change often and the fabric weight is the product. Before you choose a streetwear manufacturer, check these five things:
  </p>

  <ul {{UL}}>
    <li><strong>Heavyweight fabric, stated in GSM:</strong> 450 to 500 GSM French terry or fleece for boxy hoodies and 220 to 260 GSM cotton for heavyweight tees. Ask for the finished weight after washing.</li>
    <li><strong>Your own fit:</strong> boxy, cropped, drop-shoulder or oversized cuts made from your measurements, not a standard size chart. Send a reference garment or a size chart, and approve the fit on a sample.</li>
    <li><strong>Streetwear decoration in-house:</strong> puff print, 3D puff embroidery, chenille, DTF and screen print, plus acid wash and garment dye, so one factory finishes the piece.</li>
    <li><strong>Labels and packaging:</strong> woven neck labels, care labels and hang tags, so the first drop looks like a brand, not merch.</li>
    <li><strong>Sizes mixed within the minimum:</strong> 30 pieces of one design split from S to XXL is a realistic first drop.</li>
  </ul>

  <p>
    At Gloves Storm our minimum is 30 pieces per style with sizes mixed. Published prices at 30 to 99 pieces start at $15.50 for a <a href="/products/clothing-streetwear/custom-heavyweight-t-shirts" {{L}}>heavyweight tee</a>, $35 for a 450 to 500 GSM boxy <a href="/products/clothing-streetwear/custom-hoodies" {{L}}>hoodie</a>, $30 for <a href="/products/clothing-streetwear/custom-flared-sweatpants" {{L}}>flared sweatpants</a> and $58 for a 400 GSM <a href="/products/clothing-streetwear/custom-sweatsuit-sets" {{L}}>sweatsuit set</a>, with shipping to the USA included. Puff print is $2 a position and embroidery $1.50. For a full walk-through, read our <a href="/journal/custom-hoodie-manufacturer-guide" {{L}}>custom hoodie manufacturer guide</a> and the shortlist of <a href="/journal/best-hoodie-manufacturers-for-small-brands" {{L}}>best hoodie manufacturers for small brands</a>.
  </p>`,
      },
      {
        id: "low-moq-activewear-sportswear-manufacturer",
        before: '<h2 id="how-to-choose"',
        html: `<h2 id="low-moq-activewear-sportswear-manufacturer" {{H2}}>
    Low MOQ activewear and sportswear manufacturers
  </h2>

  <p>
    A low MOQ activewear or sportswear manufacturer makes performance garments, such as leggings, sports bras, compression tops, training shorts and team uniforms, in runs of about 30 to 100 pieces per style. Activewear is harder to make in small runs than T-shirts: it needs technical fabrics (nylon-spandex and polyester-spandex), flatlock or coverstitch machines, and usually sublimation printing. Many cut-and-sew factories that take small streetwear orders don't have that setup, so ask specifically.
  </p>

  <div {{TW}}>
    <table {{T}}>
      <thead>
        <tr {{THR}}>
          <th {{TH}}>Product</th>
          <th {{TH}}>What to ask the factory</th>
          <th {{TH}}>Gloves Storm, 30–99 pcs</th>
        </tr>
      </thead>
      <tbody {{TB}}>
        <tr {{TR}}><td {{TDB}}>Leggings</td><td {{TD}}>Nylon-spandex, squat-proof test, high waist, gusset</td><td {{TD}}><a href="/products/gym-fitness-wear/custom-high-waist-seamless-gym-leggings" {{L}}>$17.00</a></td></tr>
        <tr {{TR}}><td {{TDB}}>Sports bras</td><td {{TD}}>Support level, removable pads, band width</td><td {{TD}}><a href="/products/gym-fitness-wear/custom-sports-bras" {{L}}>$13.00</a></td></tr>
        <tr {{TR}}><td {{TDB}}>Compression tops and rash guards</td><td {{TD}}>4-way stretch, flatlock seams, sublimation</td><td {{TD}}>$13.00 compression top</td></tr>
        <tr {{TR}}><td {{TDB}}>2-in-1 training shorts</td><td {{TD}}>Liner fabric, phone pocket, drawcord</td><td {{TD}}>$15.00</td></tr>
        <tr {{TR}}><td {{TDB}}>Fight shorts</td><td {{TD}}>Stretch panel or split side, velcro and drawcord</td><td {{TD}}><a href="/products/gym-fitness-wear/custom-mma-fight-shorts" {{L}}>$17.00 MMA shorts</a></td></tr>
        <tr {{TR}}><td {{TDB}}>Team uniforms</td><td {{TD}}>Full sublimation, names and numbers included</td><td {{TD}}>$21.00 soccer kit, $23.00 basketball set</td></tr>
      </tbody>
    </table>
  </div>

  <p>
    Our minimum for activewear and sportswear is the same 30 pieces per style, with sizes mixed, and samples take 5 to 7 days. For more detail, see our <a href="/journal/private-label-activewear-manufacturer-guide" {{L}}>private label activewear manufacturer guide</a>, the <a href="/journal/custom-gym-wear-manufacturer-guide" {{L}}>custom gym wear manufacturer guide</a> and, for clubs, the <a href="/journal/custom-team-uniforms-manufacturer-guide" {{L}}>custom team uniforms manufacturer guide</a>.
  </p>`,
      },
    ],
  },
  {
    slug: "bjj-rash-guard-manufacturer-guide",
    draft: "scripts/blog-drafts/blog-6-bjj-rash-guard.html",
    dates: [["Last updated: November 4, 2026", "Last updated: December 23, 2026"]],
    sections: [
      {
        id: "rash-guard-manufacturer-for-brands",
        before: '<h2 id="fabric-what-to-ask-for"',
        html: `<h2 id="rash-guard-manufacturer-for-brands" {{H2}}>
    How to choose a rash guard manufacturer for your brand or academy
  </h2>

  <p>
    A good rash guard manufacturer for a BJJ academy, MMA gym or fightwear brand makes the garment from scratch in its own factory: it knits or sources nylon-spandex, prints the full design by sublimation, sews with flatlock seams and adds your labels, from a minimum a gym can sell through. Before you choose one, ask these questions and get the answers in writing:
  </p>

  <ol {{OL}}>
    <li><strong>Do you make custom rash guards from my own design,</strong> or print on stock blanks? Full sublimation on a cut-and-sewn rash guard lets you change every panel color, not just add a logo.</li>
    <li><strong>What fabric, composition and weight?</strong> Look for nylon-spandex at around 200 GSM, explained in the fabric section below.</li>
    <li><strong>What is the minimum per design,</strong> and can sizes, sleeve lengths and men's, women's and kids' fits be mixed within it?</li>
    <li><strong>Can you make ranked rash guards</strong> in belt colors from the same design?</li>
    <li><strong>How long do the sample and bulk take,</strong> and is the sample fee credited against the bulk order?</li>
    <li><strong>How does the order reach the USA,</strong> and what does the price include?</li>
  </ol>

  <h2 id="custom-rash-guards-minimums-and-lead-times" {{H2}}>
    Custom rash guards: minimums, samples and lead times
  </h2>

  <div {{TW}}>
    <table {{T}}>
      <tbody {{TB}}>
        <tr {{TR}}><td {{TDB}}>Minimum order</td><td {{TD}}>30 pieces per design, with sizes, sleeve lengths and fits mixed</td></tr>
        <tr {{TR}}><td {{TDB}}>Sample</td><td {{TD}}>Made in 5–7 working days and sent by express courier; the sample fee is credited against your bulk order</td></tr>
        <tr {{TR}}><td {{TDB}}>Bulk production</td><td {{TD}}>About 3 weeks after you approve the sample</td></tr>
        <tr {{TR}}><td {{TDB}}>Delivery to the USA</td><td {{TD}}>4–7 working days by DHL or FedEx. Shipping is included, and bulk orders are delivered duty paid: we cover the US import duty.</td></tr>
        <tr {{TR}}><td {{TDB}}>Mockup and quote</td><td {{TD}}>Free, within 48 hours of receiving your design</td></tr>
      </tbody>
    </table>
  </div>

  <p>
    Most academies sell rash guards alongside matching shorts and spats. We also make <a href="/products/gym-fitness-wear/custom-mma-fight-shorts" {{L}}>MMA fight shorts</a>, <a href="/products/gym-fitness-wear/custom-grappling-shorts" {{L}}>grappling shorts</a> and <a href="/products/gym-fitness-wear/custom-compression-spats" {{L}}>compression spats</a> in the same sublimated designs, so a full no-gi kit matches. See the full specification on our <a href="/products/gym-fitness-wear/custom-rash-guard-manufacturer" {{L}}>custom rash guard manufacturer page</a> and the rest of our <a href="/fightwear-manufacturer" {{L}}>fightwear range</a>.
  </p>`,
      },
    ],
  },
];

function refresh(text, post) {
  let out = text;
  const done = [];
  for (const [a, b] of post.dates) if (out.includes(a)) { out = out.replace(a, b); done.push("date"); }
  for (const s of post.sections) {
    if (out.includes(`id="${s.id}"`)) continue;
    const i = out.indexOf(s.before);
    if (i < 0) { done.push(`MISSING ANCHOR for ${s.id}`); continue; }
    out = out.slice(0, i) + fill(s.html) + "\n\n  " + out.slice(i);
    done.push(`+ ${s.id}`);
  }
  return { out, done };
}

if (previewAt > 0) {
  const body = POSTS.map((p) => `<section class="max-w-3xl mx-auto px-4 py-10 border-b-4 border-neutral-900"><p class="text-xs text-neutral-500">/journal/${p.slug}</p>${p.sections.map((s) => fill(s.html)).join("\n")}</section>`).join("\n");
  fs.writeFileSync(process.argv[previewAt + 1], `<!doctype html><html><head><meta charset="utf-8"><script src="https://cdn.tailwindcss.com/3.4.17"></script><style>body{background:#f6f4ef}p,li{line-height:1.75}</style></head><body><div class="space-y-6">${body}</div></body></html>`);
  console.log("Preview written");
  process.exit(0);
}

for (const p of POSTS) {
  if (!fs.existsSync(p.draft)) continue;
  const { out, done } = refresh(fs.readFileSync(p.draft, "utf8"), p);
  console.log(`draft ${p.draft}: ${done.join(", ") || "no change"}`);
  if (apply && done.length) fs.writeFileSync(p.draft, out);
}

if (draftsOnly) process.exit(0);

const env = {};
for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const i = line.indexOf("=");
  if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
for (const p of POSTS) {
  const { data, error } = await supabase.from("blog_posts").select("id, content").eq("slug", p.slug).single();
  if (error) throw new Error(`${p.slug}: ${error.message}`);
  const { out, done } = refresh(data.content, p);
  console.log(`post ${p.slug}: ${done.join(", ") || "no change"}`);
  if (apply && done.length) {
    const { error: e } = await supabase
      .from("blog_posts")
      .update({ content: out, updated_at: new Date().toISOString() })
      .eq("id", data.id);
    if (e) throw new Error(`${p.slug}: ${e.message}`);
  }
}
console.log(apply ? "Applied." : "Dry run only. Use --apply to save.");
