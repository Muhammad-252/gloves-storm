/**
 * Startup clothing brand article series: one main guide (how to start a clothing brand) and
 * four sub-guides (startup cost, mistakes with manufacturers, puff vs screen print, sample
 * timeline). Same layout and markup as the import duties series
 * (scripts/blog-import-tariffs/series.mjs). Drafts in scripts/blog-drafts/ use
 * {{PLACEHOLDERS}} for repeated markup; render() expands them and inserts the series boxes
 * that link every article to the others.
 */
import fs from "fs";

// Published and updated date shown in the Quick Answer box and saved to Supabase.
export const SERIES_DATE = "2026-12-23";
const SERIES_DATE_LABEL = "December 23, 2026";

// seoTitle: max 45 characters. The journal page cuts longer titles before adding " | Gloves Storm".
export const SERIES = [
  {
    slug: "how-to-start-a-clothing-brand",
    file: "scripts/blog-drafts/blog-18-start-a-clothing-brand.html",
    id: "b0000001-0000-0000-0000-000000000024",
    short: "How to start a clothing brand from scratch",
    title: "How to Start a Clothing Brand from Scratch in 2026: A Step-by-Step Guide for US Founders",
    seoTitle: "How to Start a Clothing Brand (2026 Guide)",
    description:
      "How to start a clothing brand from scratch in 2026: niche, business setup, tech packs, finding a manufacturer, samples, real costs and a 4-month launch plan for US founders.",
    image: "/images/journal/startup-brand/clothing-brand-launch-roadmap.webp",
  },
  {
    slug: "how-much-does-it-cost-to-start-a-clothing-brand",
    file: "scripts/blog-drafts/blog-19-cost-to-start-a-clothing-brand.html",
    id: "b0000001-0000-0000-0000-000000000025",
    short: "How much it costs to start a clothing brand",
    title: "How Much Does It Cost to Start a Clothing Brand in 2026? Three Real Budgets, from $5,500 to $48,000",
    seoTitle: "Cost to Start a Clothing Brand in 2026",
    description:
      "What it really costs to start a clothing or streetwear brand in 2026: three line-by-line budgets from $5,500, real factory prices, US duty, margins and where to cut.",
    image: "/images/journal/startup-brand/clothing-brand-startup-cost.webp",
  },
  {
    slug: "clothing-manufacturer-mistakes-startups",
    file: "scripts/blog-drafts/blog-20-manufacturer-mistakes.html",
    id: "b0000001-0000-0000-0000-000000000026",
    short: "9 mistakes startup brands make with manufacturers",
    title: "9 Costly Mistakes Startup Clothing Brands Make with Manufacturers (and How to Avoid Them)",
    seoTitle: "Clothing Manufacturer Mistakes to Avoid",
    description:
      "The 9 mistakes that cost new clothing brands money with manufacturers: skipped samples, no tech pack, wrong size splits, 100% deposits, label rules and how to avoid each.",
    image: "/images/journal/startup-brand/clothing-manufacturer-mistakes.webp",
  },
  {
    slug: "puff-print-vs-screen-print",
    file: "scripts/blog-drafts/blog-21-puff-vs-screen-print.html",
    id: "b0000001-0000-0000-0000-000000000027",
    short: "Puff print vs screen print: cost and durability",
    title: "Puff Print vs Screen Print: Cost, Durability and Which to Choose for Your Brand",
    seoTitle: "Puff Print vs Screen Print: Cost & Durability",
    description:
      "Puff print vs screen print for hoodies and tees: how each works, cost per piece, durability, design rules, puff embroidery and DTF compared, and which suits your drop.",
    image: "/images/journal/startup-brand/puff-print-vs-screen-print.webp",
  },
  {
    slug: "how-long-does-a-clothing-sample-take",
    file: "scripts/blog-drafts/blog-22-clothing-sample-timeline.html",
    id: "b0000001-0000-0000-0000-000000000028",
    short: "How long a clothing sample takes (and costs)",
    title: "How Long Does a Clothing Sample Take? The Real Timeline, Costs and Sample Types (2026)",
    seoTitle: "How Long Does a Clothing Sample Take?",
    description:
      "How long a custom clothing sample takes in 2026: the day-by-day timeline, sample costs, the six sample types, how many rounds you need and how to get it right first time.",
    image: "/images/journal/startup-brand/clothing-sample-timeline.webp",
  },
];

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

function seriesBox(currentSlug, position) {
  const items = SERIES.map((a, i) => {
    const label = i === 0 ? `Main guide: ${a.short}` : a.short;
    if (a.slug === currentSlug) {
      return `<li class="flex items-center gap-2 text-neutral-500"><span class="w-1.5 h-1.5 rounded-full bg-[#FFB900] shrink-0"></span><span>${label} <em>(you are here)</em></span></li>`;
    }
    return `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0"></span><a href="/journal/${a.slug}" ${LINK}>${label}</a></li>`;
  }).join("\n      ");
  const heading =
    position === "top" ? "Part of our guides to starting a clothing brand" : "Keep reading: starting a clothing brand";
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
