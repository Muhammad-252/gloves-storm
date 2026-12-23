/**
 * Custom hoodie manufacturing guide series for US brands: one main guide (custom hoodie
 * manufacturer) and four sub-guides (hoodie fits, acid wash vs garment dye, printing methods,
 * labels and hang tags). Same layout and markup as the startup brand series
 * (scripts/blog-startup-brand/series.mjs).
 *
 * The series is released one article a week. Each article has a publishOn date: publish.mjs
 * only publishes articles whose date has come, and render() links only to articles that are
 * live, so no page ever links to an article that is not published yet. Links in the text to
 * a later article become plain text until that article goes live; run publish.mjs again each
 * week to add them.
 */
import fs from "fs";

// "Today" for deciding which articles are live. Override with RELEASE_DATE=YYYY-MM-DD for previews.
export const TODAY = process.env.RELEASE_DATE || new Date().toISOString().slice(0, 10);
const label = (d) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// seoTitle: max 45 characters. The journal page cuts longer titles before adding " | Gloves Storm".
export const SERIES = [
  {
    slug: "custom-hoodie-manufacturer-guide",
    file: "scripts/blog-drafts/blog-23-custom-hoodie-manufacturer.html",
    id: "b0000001-0000-0000-0000-000000000029",
    publishOn: "2026-12-23",
    short: "How to work with a custom hoodie manufacturer",
    title: "Custom Hoodie Manufacturer Guide (2026): How US Brands Get Hoodies Made from 30 Pieces",
    seoTitle: "Custom Hoodie Manufacturer Guide (2026)",
    description:
      "How to get custom hoodies made for your brand: fabrics and GSM, fits, decoration, low MOQ, sample and bulk timelines, real prices per piece and how to vet a hoodie manufacturer.",
    image: "/images/journal/hoodie-guides/custom-hoodie-production-process.webp",
  },
  {
    slug: "hoodie-fit-guide-oversized-boxy-regular",
    file: "scripts/blog-drafts/blog-24-hoodie-fit-guide.html",
    id: "b0000001-0000-0000-0000-000000000030",
    publishOn: "2026-12-30",
    short: "Oversized vs boxy vs regular hoodie fit",
    title: "Oversized vs Boxy vs Regular Fit Hoodies: Measurements and Size Charts for Brands",
    seoTitle: "Oversized vs Boxy Hoodie Fit for Brands",
    description:
      "Oversized vs boxy vs regular fit hoodies explained with real measurements: body width, length, drop shoulder, sleeves and ribs, a US size chart and how to brief your factory.",
    image: "/images/journal/hoodie-guides/hoodie-fit-comparison.webp",
  },
  {
    slug: "acid-wash-vs-garment-dyed-hoodies",
    file: "scripts/blog-drafts/blog-25-acid-wash-vs-garment-dye.html",
    id: "b0000001-0000-0000-0000-000000000031",
    publishOn: "2027-01-06",
    short: "Acid wash vs garment dyed hoodies",
    title: "Acid Wash vs Garment Dyed Hoodies: Looks, Cost, Shrinkage and How They're Made",
    seoTitle: "Acid Wash vs Garment Dyed Hoodies",
    description:
      "Acid wash, garment dye, pigment dye, mineral and enzyme wash compared for hoodies: how each is made, cost per piece, shrinkage, color variation and print order.",
    image: "/images/journal/hoodie-guides/hoodie-wash-finishes.webp",
  },
  {
    slug: "best-printing-method-for-hoodies",
    file: "scripts/blog-drafts/blog-26-hoodie-printing-methods.html",
    id: "b0000001-0000-0000-0000-000000000032",
    publishOn: "2027-01-13",
    short: "Best printing method for custom hoodies",
    title: "Best Printing Method for Hoodies: Screen Print vs DTF vs DTG vs Embroidery (2026)",
    seoTitle: "Best Printing Method for Hoodies (2026)",
    description:
      "Which printing method is best for custom hoodies? Screen print, DTF, DTG, embroidery, puff and patches compared on cost per piece, feel, durability, detail and order size.",
    image: "/images/journal/hoodie-guides/hoodie-printing-methods.webp",
  },
  {
    slug: "custom-clothing-labels-and-hang-tags-guide",
    file: "scripts/blog-drafts/blog-27-labels-and-hang-tags.html",
    id: "b0000001-0000-0000-0000-000000000033",
    publishOn: "2027-01-20",
    short: "Custom labels and hang tags for your hoodies",
    title: "Custom Clothing Labels and Hang Tags: What US Brands Need on Every Hoodie (2026)",
    seoTitle: "Custom Clothing Labels & Hang Tags Guide",
    description:
      "Woven, printed and care labels, neck prints and hang tags for clothing brands: the FTC rules for US labels, label types and costs, what to put on a hang tag and how to order.",
    image: "/images/journal/hoodie-guides/clothing-label-anatomy.webp",
  },
];

// Stand-alone articles that belong with the series but sit outside its weekly order and its
// "part of" box. They show the series box as related reading and link into the series.
export const EXTRA = [
  {
    slug: "best-hoodie-manufacturers-for-small-brands",
    file: "scripts/blog-drafts/blog-28-best-hoodie-manufacturers-small-brands.html",
    id: "b0000001-0000-0000-0000-000000000034",
    publishOn: "2026-12-23",
    extra: true,
    short: "Best hoodie manufacturers for small brands",
    title: "Best Hoodie Manufacturers for Small Brands (2027)",
    seoTitle: "Best Hoodie Manufacturers for Small Brands",
    description:
      "Compare hoodie manufacturers for small US brands: low MOQs, fleece GSM, sample costs and shipping, with facts from each maker's own site.",
    image: "/images/journal/hoodie-guides/hoodie-manufacturers-minimums-compared.webp",
  },
];

export const isLive = (a) => a.publishOn <= TODAY;
export const ALL = [...SERIES, ...EXTRA];
export const LIVE = ALL.filter(isLive);

// Older articles the series links to (checked by publish.mjs)
export const KNOWN_ARTICLES = [
  "low-moq-clothing-manufacturers-for-startups",
  "private-label-clothing-manufacturer-guide",
  "how-much-does-it-cost-to-make-a-hoodie",
  "how-to-calculate-landed-cost-clothing",
  "us-import-duty-on-clothing-from-pakistan",
  "pakistan-vs-china-clothing-manufacturer",
  "from-tech-pack-to-bulk-production-oem-manufacturing-guide",
  "mastering-450-gsm-french-terry-luxury-streetwear-guide",
  "oem-vs-odm-vs-private-label-clothing-manufacturing-guide",
  "private-label-activewear-manufacturer-guide",
  "custom-gym-wear-manufacturer-guide",
  "how-to-start-a-clothing-brand",
  "how-much-does-it-cost-to-start-a-clothing-brand",
  "clothing-manufacturer-mistakes-startups",
  "puff-print-vs-screen-print",
  "how-long-does-a-clothing-sample-take",
  "importing-clothing-tariffs-duties-landed-cost-guide",
];

export const LINK =
  'class="text-neutral-900 font-bold underline decoration-[#FFB900] decoration-2 underline-offset-4 hover:text-[#FFB900] transition-colors"';

export function tokens(article) {
  const SERIES_DATE_LABEL = label(article.publishOn);
  return {
  "{{L}}": LINK,
  // Outside links: nofollow so they don't pass ranking value, opened in a new tab
  "{{EXT}}": `target="_blank" rel="nofollow noopener noreferrer" ${LINK}`,
  "{{H2}}": 'class="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-900 pt-4"',
  "{{H3}}": 'class="text-lg sm:text-xl font-bold text-neutral-900"',
  "{{TW}}": 'class="overflow-x-auto my-6 rounded-2xl border border-neutral-200 shadow-xs"',
  "{{T}}": 'class="w-full text-left border-collapse text-xs sm:text-sm"',
  "{{THR}}": 'class="bg-neutral-900 text-white font-mono uppercase tracking-wider text-xs border-b-2 border-[#FFB900]"',
  "{{TH}}": 'class="py-3.5 px-4 font-bold"',
  "{{TB}}": 'class="divide-y divide-neutral-100 bg-white"',
  "{{TR}}": 'class="hover:bg-neutral-50 transition-colors"',
  "{{TRH}}": 'class="bg-[#FFB900]/10 hover:bg-[#FFB900]/15 transition-colors border-l-4 border-l-[#FFB900]"',
  "{{TDB}}": 'class="py-3.5 px-4 font-bold text-neutral-900"',
  "{{TD}}": 'class="py-3.5 px-4 text-neutral-700"',
  "{{FIG}}": 'class="rounded-2xl overflow-hidden my-6 border border-neutral-200 shadow-sm bg-white"',
  "{{IMG}}": 'class="w-full h-auto object-cover" loading="lazy" width="1200" height="675"',
  "{{OL}}": 'class="list-decimal pl-6 space-y-3"',
  "{{UL}}": 'class="list-disc pl-6 space-y-2"',
  "{{CARDS}}": 'class="grid sm:grid-cols-2 gap-3 my-6"',
  "{{CARD}}": 'class="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-colors"',
  "{{CT}}": 'class="block text-sm font-bold text-neutral-900"',
  "{{CD}}": 'class="block text-xs text-neutral-600 mt-1"',
  "{{STEPS}}": 'class="space-y-4 my-6"',
  "{{STEP}}": 'class="flex gap-4 p-5 rounded-2xl border border-neutral-200 bg-white"',
  "{{NUM}}": 'class="w-9 h-9 rounded-xl bg-neutral-900 text-[#FFB900] font-black flex items-center justify-center shrink-0"',
  "{{SH}}": 'class="text-base sm:text-lg font-bold text-neutral-900 mb-1"',
  "{{SP}}": 'class="text-xs sm:text-sm text-neutral-600 leading-relaxed"',
  "{{NOTE}}": 'class="p-5 sm:p-6 rounded-2xl border border-[#FFB900]/60 bg-[#FFB900]/10 text-sm text-neutral-800 leading-relaxed"',
  "{{QUICK_START}}": `<div class="p-6 sm:p-8 rounded-3xl bg-neutral-50 border border-neutral-200/90 shadow-xs relative overflow-hidden">
    <div class="flex flex-wrap items-center gap-2 mb-3">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB900] text-black text-xs font-mono font-bold uppercase tracking-wider">Quick Answer</span>
      <span class="text-xs font-mono text-neutral-500 font-medium">Last updated: ${SERIES_DATE_LABEL}</span>
    </div>
    <p class="text-base sm:text-lg text-neutral-900 font-medium leading-relaxed mb-4">`,
  "{{QUICK_END}}": `</p>
    <div class="pt-3 border-t border-neutral-200/70 text-xs text-neutral-500 font-medium">
      Written by <span class="text-neutral-900 font-bold">Muhammad Arslan</span>, Founder &amp; Managing Director of <a href="https://www.glovesstorm.com" title="Gloves Storm" ${LINK}>Gloves Storm</a>
    </div>
  </div>`,
  "{{DISCLAIMER}}": `<p class="text-xs text-neutral-500 leading-relaxed border-t border-neutral-200 pt-4">
    Prices in this guide come from our 2026–27 price list and were correct on ${SERIES_DATE_LABEL}. Third-party fees, duty rates and legal requirements change often; they are general information, not legal, tax or customs advice. Check them with the official source or a qualified adviser before you commit.
  </p>`,
  "{{AUTHOR}}": `<div class="p-6 sm:p-8 rounded-3xl bg-neutral-50 border border-neutral-200 my-8">
    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div class="w-14 h-14 rounded-2xl bg-neutral-900 text-[#FFB900] font-black text-xl flex items-center justify-center shrink-0 border border-neutral-700 shadow-sm">MA</div>
      <div>
        <h4 class="text-base font-bold text-neutral-900 mb-1">About the Author: Muhammad Arslan</h4>
        <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">Muhammad Arslan is the founder of Gloves Storm in Sialkot, Pakistan, which makes streetwear, gym wear and team uniforms from 30 pieces per style for new and growing brands in the USA, UK and Europe.</p>
      </div>
    </div>
  </div>`,
  };
}

function seriesBox(currentSlug, position) {
  const items = SERIES.filter((a) => isLive(a) || a.slug === currentSlug).map((a) => {
    const i = SERIES.indexOf(a);
    const label = i === 0 ? `Main guide: ${a.short}` : a.short;
    if (a.slug === currentSlug) {
      return `<li class="flex items-center gap-2 text-neutral-500"><span class="w-1.5 h-1.5 rounded-full bg-[#FFB900] shrink-0"></span><span>${label} <em>(you are here)</em></span></li>`;
    }
    return `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0"></span><a href="/journal/${a.slug}" ${LINK}>${label}</a></li>`;
  }).join("\n      ");
  const isExtra = EXTRA.some((a) => a.slug === currentSlug);
  const heading = isExtra
    ? "Related: our custom hoodie manufacturing guides"
    : position === "top"
      ? "Part of our custom hoodie manufacturing guides"
      : "Keep reading: custom hoodie manufacturing";
  return `<div class="p-5 sm:p-6 rounded-2xl border border-neutral-200 bg-white">
    <p class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 mb-3">${heading}</p>
    <ul class="space-y-2 text-sm">
      ${items}
    </ul>
  </div>`;
}

export function render(article) {
  let html = fs.readFileSync(article.file, "utf8");
  html = html.replace("{{SERIES_TOP}}", seriesBox(article.slug, "top"));
  html = html.replace("{{SERIES_BOTTOM}}", seriesBox(article.slug, "bottom"));
  // Links in the text to a series article that is not live yet become plain text
  html = html.replace(/<a href="\/journal\/([a-z0-9-]+)" \{\{L\}\}>([\s\S]*?)<\/a>/g, (m, slug, text) => {
    const target = ALL.find((a) => a.slug === slug);
    return target && !isLive(target) && target.slug !== article.slug ? text : m;
  });
  // Longest tokens first so {{TRH}} isn't eaten by {{TR}}
  const TOKENS = tokens(article);
  for (const key of Object.keys(TOKENS).sort((a, b) => b.length - a.length)) {
    html = html.split(key).join(TOKENS[key]);
  }
  const left = html.match(/\{\{[A-Z_]+\}\}/);
  if (left) throw new Error(`${article.slug}: unknown placeholder ${left[0]}`);
  return html.trim();
}
