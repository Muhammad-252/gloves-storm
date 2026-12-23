/**
 * Import duties article series: one main guide (importing custom clothing in 2026: tariffs,
 * duties and landed cost) and four sub-guides. Same layout and markup as the team uniform
 * series (scripts/blog-team-uniforms/series.mjs). Drafts in scripts/blog-drafts/ use
 * {{PLACEHOLDERS}} for repeated markup; render() expands them and inserts the series boxes
 * that link every article to the others.
 */
import fs from "fs";

// Published and updated date shown in the Quick Answer box and saved to Supabase.
export const SERIES_DATE = "2026-12-07";
const SERIES_DATE_LABEL = "December 7, 2026";

// seoTitle: max 45 characters. The journal page cuts longer titles before adding " | Gloves Storm".
export const SERIES = [
  {
    slug: "importing-clothing-tariffs-duties-landed-cost-guide",
    file: "scripts/blog-drafts/blog-13-importing-clothing-guide.html",
    id: "b0000001-0000-0000-0000-000000000019",
    short: "Importing clothing in 2026: tariffs, duties and landed cost",
    title: "Importing Custom Clothing in 2026: Tariffs, Duties and True Landed Cost (USA, UK, EU)",
    seoTitle: "Importing Clothing in 2026: Duties & Costs",
    description:
      "What it really costs to import custom clothing into the USA, UK and EU in 2026: tariffs after the Supreme Court ruling, 0% GSP+ duty, landed cost examples and new EU rules.",
    image: "/images/journal/import-tariffs/clothing-import-duty-usa-eu-uk.webp",
  },
  {
    slug: "us-import-duty-on-clothing-from-pakistan",
    file: "scripts/blog-drafts/blog-14-us-import-duty-pakistan.html",
    id: "b0000001-0000-0000-0000-000000000020",
    short: "US import duty on clothing from Pakistan",
    title: "US Import Duty on Clothing from Pakistan (2026): MFN Rates, the 10% Section 301 Tariff and Real Examples",
    seoTitle: "US Import Duty on Clothing from Pakistan",
    description:
      "US import duty on clothing from Pakistan in 2026: MFN rates by garment, the 10% Section 301 tariff since July 24, worked examples for hoodies, leggings and team kits.",
    image: "/images/journal/import-tariffs/us-duty-by-garment-pakistan.webp",
  },
  {
    slug: "duty-free-clothing-imports-eu-uk-gsp-plus",
    file: "scripts/blog-drafts/blog-15-eu-uk-gsp-plus.html",
    id: "b0000001-0000-0000-0000-000000000021",
    short: "Duty-free clothing into the EU and UK (GSP+)",
    title: "Duty-Free Clothing into the EU and UK: How GSP+ Works for Brands Sourcing from Pakistan",
    seoTitle: "Duty-Free Clothing into the EU & UK (GSP+)",
    description:
      "How EU and UK brands import clothing from Pakistan at 0% duty: GSP+ and DCTS explained, the fabric-origin rule, REX statements, VAT and what it saves vs 12% duty.",
    image: "/images/journal/import-tariffs/eu-duty-pakistan-vs-china.webp",
  },
  {
    slug: "how-to-calculate-landed-cost-clothing",
    file: "scripts/blog-drafts/blog-16-landed-cost.html",
    id: "b0000001-0000-0000-0000-000000000022",
    short: "How to calculate landed cost (FOB vs DDP)",
    title: "How to Calculate Landed Cost for Clothing: FOB vs DDP vs EXW, with Worked Examples",
    seoTitle: "How to Calculate Landed Cost for Clothing",
    description:
      "A step-by-step landed cost formula for clothing brands: factory price, freight, duty, fees and VAT, FOB vs DDP vs EXW explained, with a hoodie and a team kit worked through.",
    image: "/images/journal/import-tariffs/landed-cost-hoodie-usa.webp",
  },
  {
    slug: "eu-clothing-compliance-2026-pfas-labelling-epr-dpp",
    file: "scripts/blog-drafts/blog-17-eu-compliance.html",
    id: "b0000001-0000-0000-0000-000000000023",
    short: "EU clothing compliance 2026: PFAS, labels, EPR, DPP",
    title: "EU Clothing Compliance 2026: PFAS Bans, Labelling, EPR and the Digital Product Passport",
    seoTitle: "EU Clothing Compliance 2026: PFAS to DPP",
    description:
      "The EU rules clothing brands must meet in 2026 and next: PFAS bans, fibre labels, GPSR, the unsold goods ban, green claims, EPR fees and the Digital Product Passport.",
    image: "/images/journal/import-tariffs/eu-clothing-compliance-timeline.webp",
  },
];

// Older articles the series links to (checked by publish.mjs)
export const KNOWN_ARTICLES = [
  "pakistan-vs-china-clothing-manufacturer",
  "how-much-does-it-cost-to-make-a-hoodie",
  "how-much-do-custom-team-uniforms-cost",
  "custom-soccer-uniforms-guide",
  "low-moq-clothing-manufacturers-for-startups",
  "from-tech-pack-to-bulk-production-oem-manufacturing-guide",
  "private-label-activewear-manufacturer-guide",
  "mastering-450-gsm-french-terry-luxury-streetwear-guide",
  "private-label-clothing-manufacturer-guide",
];

const LINK =
  'class="text-neutral-900 font-bold underline decoration-[#FFB900] decoration-2 underline-offset-4 hover:text-[#FFB900] transition-colors"';

const TOKENS = {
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
    Duty rates, tariffs and regulations in this guide are correct to the best of our knowledge as of ${SERIES_DATE_LABEL} and change often. They are general information, not legal or customs advice. Confirm the rate for your exact product code with a licensed customs broker before you order.
  </p>`,
  "{{AUTHOR}}": `<div class="p-6 sm:p-8 rounded-3xl bg-neutral-50 border border-neutral-200 my-8">
    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div class="w-14 h-14 rounded-2xl bg-neutral-900 text-[#FFB900] font-black text-xl flex items-center justify-center shrink-0 border border-neutral-700 shadow-sm">MA</div>
      <div>
        <h4 class="text-base font-bold text-neutral-900 mb-1">About the Author: Muhammad Arslan</h4>
        <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">Muhammad Arslan is the founder of Gloves Storm in Sialkot, Pakistan, which makes streetwear, gym wear and team uniforms for brands, clubs and distributors in the USA, UK and Europe, and ships them door to door, with shipping included in the price.</p>
      </div>
    </div>
  </div>`,
};

function seriesBox(currentSlug, position) {
  const items = SERIES.map((a, i) => {
    const label = i === 0 ? `Main guide: ${a.short}` : a.short;
    if (a.slug === currentSlug) {
      return `<li class="flex items-center gap-2 text-neutral-500"><span class="w-1.5 h-1.5 rounded-full bg-[#FFB900] shrink-0"></span><span>${label} <em>(you are here)</em></span></li>`;
    }
    return `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0"></span><a href="/journal/${a.slug}" ${LINK}>${label}</a></li>`;
  }).join("\n      ");
  const heading =
    position === "top" ? "Part of our import duties and landed cost guides" : "Keep reading: import duties and landed cost guides";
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
  // Longest tokens first so {{TRH}} isn't eaten by {{TR}}
  for (const key of Object.keys(TOKENS).sort((a, b) => b.length - a.length)) {
    html = html.split(key).join(TOKENS[key]);
  }
  const left = html.match(/\{\{[A-Z_]+\}\}/);
  if (left) throw new Error(`${article.slug}: unknown placeholder ${left[0]}`);
  return html.trim();
}
