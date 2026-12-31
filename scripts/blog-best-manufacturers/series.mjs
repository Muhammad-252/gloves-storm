/**
 * "Best X manufacturer" buyer guides and the other stand-alone guides from wahab's topic list
 * (2026-12-23): fight shorts, tracksuits and sweatsuits, reversible basketball uniforms, hoodie
 * GSM, decoration methods, sample cost and shipping to the USA. Two are released each week,
 * on Mondays and Thursdays, by their publishOn dates.
 *
 * Each post stands alone (no pillar). Instead of a series box, each shows "More buyer guides":
 * the other guides from this list that are already live, plus the live hoodie manufacturers
 * guide. Links in the text to a guide that is not live yet become plain text, as in the hoodie
 * series. Markup tokens come from scripts/blog-hoodie-guides/series.mjs, so every post looks the same.
 */
import fs from "fs";
import { tokens, LINK, ALL as HOODIE_ALL, KNOWN_ARTICLES as HOODIE_KNOWN, isLive } from "../blog-hoodie-guides/series.mjs";

export { TODAY } from "../blog-hoodie-guides/series.mjs";

// seoTitle: max 45 characters. The journal page cuts longer titles before adding " | Gloves Storm".
export const POSTS = [
  {
    slug: "best-fight-shorts-manufacturers",
    file: "scripts/blog-drafts/blog-29-best-fight-shorts-manufacturers.html",
    id: "b0000001-0000-0000-0000-000000000035",
    publishOn: "2026-12-28",
    short: "Best fight shorts manufacturers for MMA and Muay Thai",
    title: "Best Fight Shorts Manufacturers for MMA and Muay Thai Brands (2027)",
    seoTitle: "Best Fight Shorts Manufacturers (2027)",
    description:
      "Compare custom MMA shorts, Muay Thai shorts and boxing trunks manufacturers: minimums, prices per pair, fabrics, sample costs and lead times for US gyms and fightwear brands.",
    image: "/images/journal/best-manufacturers/fight-shorts-styles.webp",
  },
  {
    slug: "best-custom-tracksuit-sweatsuit-manufacturers",
    file: "scripts/blog-drafts/blog-30-best-tracksuit-sweatsuit-manufacturers.html",
    id: "b0000001-0000-0000-0000-000000000036",
    publishOn: "2026-12-31",
    short: "Best custom tracksuit and sweatsuit manufacturers",
    title: "Best Custom Tracksuit and Sweatsuit Manufacturers for Brands and Teams (2027)",
    seoTitle: "Best Tracksuit & Sweatsuit Manufacturers",
    description:
      "Compare custom tracksuit and sweatsuit manufacturers for US brands and teams: fleece vs tricot, minimums, price per set, sample costs and lead times, from each maker's own site.",
    image: "/images/journal/best-manufacturers/tracksuit-vs-sweatsuit.webp",
  },
  {
    slug: "best-reversible-basketball-uniform-manufacturers",
    file: "scripts/blog-drafts/blog-31-best-reversible-basketball-uniform-manufacturers.html",
    id: "b0000001-0000-0000-0000-000000000037",
    publishOn: "2027-01-04",
    short: "Best reversible basketball uniform manufacturers",
    title: "Best Reversible Basketball Uniform Manufacturers for Leagues and Clubs (2027)",
    seoTitle: "Reversible Basketball Uniforms Guide (2027)",
    description:
      "Compare custom reversible basketball uniform makers for US leagues, AAU clubs and schools: double-layer vs single-ply, minimums, price per set, sample costs and lead times.",
    image: "/images/journal/best-manufacturers/reversible-basketball-uniform-explained.webp",
  },
  {
    slug: "hoodie-gsm-guide",
    file: "scripts/blog-drafts/blog-32-hoodie-gsm-guide.html",
    id: "b0000001-0000-0000-0000-000000000038",
    publishOn: "2027-01-07",
    short: "Hoodie GSM guide: 280 vs 350 vs 465 GSM",
    title: "Hoodie GSM Guide: 280 vs 350 vs 465 GSM Fleece and What Each Feels Like",
    seoTitle: "Hoodie GSM Guide: 280 vs 350 vs 465 GSM",
    description:
      "What GSM means for a hoodie, how 280, 350 and 465 GSM fleece feel, oz to GSM conversion, how popular hoodies compare, what weight does to cost and printing, and how to check it.",
    image: "/images/journal/best-manufacturers/hoodie-gsm-280-350-465.webp",
  },
  {
    slug: "embroidery-vs-chenille-vs-puff-print-vs-screen-print",
    file: "scripts/blog-drafts/blog-33-embroidery-vs-chenille-vs-puff-vs-screen-print.html",
    id: "b0000001-0000-0000-0000-000000000039",
    publishOn: "2027-01-11",
    short: "Embroidery vs chenille vs puff print vs screen print",
    title: "Embroidery vs Chenille vs Puff Print vs Screen Print: Costs, Logo Size Limits and When to Use Each",
    seoTitle: "Embroidery vs Chenille vs Puff vs Screen",
    description:
      "Compare embroidery, chenille, 3D puff print and screen print for custom apparel: cost per piece, smallest and largest logo sizes, durability, and which to pick for hoodies, caps, polos and varsity jackets.",
    image: "/images/journal/best-manufacturers/decoration-methods-side-by-side.webp",
  },
  {
    slug: "custom-clothing-sample-cost",
    file: "scripts/blog-drafts/blog-34-custom-clothing-sample-cost.html",
    id: "b0000001-0000-0000-0000-000000000040",
    publishOn: "2027-01-14",
    short: "How much does a custom clothing sample cost?",
    title: "How Much Does a Custom Clothing Sample Cost? Prices, Sample Credits and How to Save (2027)",
    seoTitle: "Custom Clothing Sample Cost (2027)",
    description:
      "What a custom clothing sample costs in the US, UK and overseas, what the fee should include, how a sample fee credited against bulk works, sample types, and how to keep sample costs down.",
    image: "/images/journal/best-manufacturers/sample-cost-by-garment.webp",
  },
  {
    slug: "shipping-clothing-from-pakistan-to-usa",
    file: "scripts/blog-drafts/blog-35-shipping-clothing-pakistan-to-usa.html",
    id: "b0000001-0000-0000-0000-000000000041",
    publishOn: "2027-01-18",
    short: "Shipping clothing from Pakistan to the USA",
    title: "Shipping Clothing from Pakistan to the USA: Delivery Times, Duty Paid and No Surprise Charges (2027)",
    seoTitle: "Shipping Clothing from Pakistan to the USA",
    description:
      "How long shipping clothing from Pakistan to the USA takes by DHL, FedEx and sea, duty paid vs duty unpaid, why small shipments now owe duty, samples, paperwork, delays and how to avoid surprise charges.",
    image: "/images/journal/best-manufacturers/pakistan-to-usa-shipping-timeline.webp",
  },
];

export const ALL = POSTS;
export const LIVE = POSTS.filter(isLive);

// Live articles outside this list that these posts may link to (checked by publish.mjs)
export const KNOWN_ARTICLES = [
  ...HOODIE_KNOWN,
  ...HOODIE_ALL.map((a) => a.slug),
  "custom-basketball-uniforms-guide",
  "bjj-rash-guard-manufacturer-guide",
  "how-much-do-custom-team-uniforms-cost",
  "custom-team-uniforms-manufacturer-guide",
  "how-to-calculate-landed-cost-clothing",
  "importing-clothing-tariffs-duties-landed-cost-guide",
];

// The hoodie manufacturers guide is live and always listed as related reading
const HOODIE_BEST = HOODIE_ALL.find((a) => a.slug === "best-hoodie-manufacturers-for-small-brands");

function moreGuides(currentSlug) {
  const items = [...POSTS.filter((a) => isLive(a) && a.slug !== currentSlug), ...(isLive(HOODIE_BEST) ? [HOODIE_BEST] : [])]
    .map(
      (a) =>
        `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0"></span><a href="/journal/${a.slug}" ${LINK}>${a.short}</a></li>`
    )
    .join("\n      ");
  return `<div class="p-5 sm:p-6 rounded-2xl border border-neutral-200 bg-white">
    <p class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 mb-3">More buyer guides</p>
    <ul class="space-y-2 text-sm">
      ${items}
    </ul>
  </div>`;
}

export function render(article) {
  let html = fs.readFileSync(article.file, "utf8");
  html = html.replace("{{SERIES_TOP}}", "");
  html = html.replace("{{SERIES_BOTTOM}}", moreGuides(article.slug));
  // Links in the text to a guide that is not live yet become plain text
  html = html.replace(/<a href="\/journal\/([a-z0-9-]+)" \{\{L\}\}>([\s\S]*?)<\/a>/g, (m, slug, text) => {
    const target = [...POSTS, ...HOODIE_ALL].find((a) => a.slug === slug);
    return target && !isLive(target) && target.slug !== article.slug ? text : m;
  });
  const TOKENS = tokens(article);
  for (const key of Object.keys(TOKENS).sort((a, b) => b.length - a.length)) {
    html = html.split(key).join(TOKENS[key]);
  }
  const left = html.match(/\{\{[A-Z_]+\}\}/);
  if (left) throw new Error(`${article.slug}: unknown placeholder ${left[0]}`);
  return html.trim().replace(/\n\s*\n\s*\n/g, "\n\n");
}
