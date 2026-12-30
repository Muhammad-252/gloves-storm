import { getProducts, getBlogPosts } from "@/lib/data/store";
import { getDbCategories } from "@/lib/data/fileDb";
import { BUSINESS_CONFIG } from "@/lib/business";
import { DECORATION_SERVICES } from "@/lib/data/decorationServices";
import { SPORT_PAGES } from "@/lib/data/sportsUniforms";
import { CITY_PAGES } from "@/lib/data/usCities";
import { COLLECTION_PAGES } from "@/lib/data/productTypes";

/**
 * /llms.txt: a plain-text guide to the site for AI assistants (ChatGPT, Claude,
 * Perplexity, Gemini). It says who we are in facts taken from BUSINESS_CONFIG and lists
 * the pages that answer buyers' questions, so an assistant can find and cite the right one.
 * Format: https://llmstxt.org
 */

export const revalidate = 3600;

const BASE = "https://www.glovesstorm.com";
const HIDDEN_CATEGORY_SLUGS = ["boxing-equipment", "swimwear-beachwear"];

const line = (title: string, path: string, note?: string) =>
  `- [${title}](${BASE}${path})${note ? `: ${note}` : ""}`;

export async function GET() {
  const b = BUSINESS_CONFIG;
  const [allCategories, products, posts] = await Promise.all([
    getDbCategories().catch(() => []),
    getProducts().catch(() => []),
    getBlogPosts().catch(() => []),
  ]);
  const categories = allCategories
    .filter((c) => c.is_active && !HIDDEN_CATEGORY_SLUGS.includes(c.slug))
    .sort((x, y) => x.sort_order - y.sort_order);

  const out: string[] = [];
  out.push(`# ${b.name}`);
  out.push("");
  out.push(
    `> ${b.name} is a custom apparel and sportswear factory in Sialkot, Pakistan. We make private label team uniforms, gym and fitness wear, streetwear and hoodies for brands, clubs, gyms and schools, mainly in the USA, UK and Europe. Minimum order is ${b.moqText}. Samples take ${b.sampleLeadTime}; bulk production takes ${b.bulkLeadTime} after sample approval.`
  );
  out.push("");
  out.push("## Key facts");
  out.push(`- Factory: ${b.address.full}`);
  out.push(`- Minimum order: ${b.moqText}, sizes and colours can be mixed`);
  out.push(`- Sample time: ${b.sampleLeadTime}; bulk production: ${b.bulkLeadTime}`);
  out.push(`- Shipping: air ${b.airTransit}, sea ${b.seaTransit}`);
  out.push(`- Prices: ${b.priceTerms}`);
  out.push(`- Contact: ${b.email}, WhatsApp ${b.phoneDisplay}, quote form ${BASE}/contact`);
  const profiles = [b.social.instagram, b.social.linkedin, b.social.tiktok, b.social.youtube].filter(Boolean);
  out.push(`- Official profiles: ${profiles.join(", ")}`);
  out.push("");

  out.push("## Main pages");
  out.push(line("Home", "/", "overview of what we make and how ordering works"));
  out.push(line("Prices and order terms", "/pricing", "price per piece by product and quantity"));
  out.push(line("About the factory", "/about"));
  out.push(line("Previous work", "/previous-work", "orders we have made for clients"));
  out.push(line("Get a quote", "/contact"));
  out.push(line("Clothing manufacturer for startups", "/clothing-manufacturer-for-startups"));
  out.push(line("Fightwear manufacturer", "/fightwear-manufacturer", "rash guards, fight shorts, BJJ and MMA wear"));
  out.push("");

  out.push("## Products");
  for (const cat of categories) {
    out.push(line(cat.name, `/products/${cat.slug}`));
    for (const p of products.filter((x) => x.is_active && x.category_id === cat.id)) {
      out.push(`  ${line(p.name.split(" — ")[0], `/products/${cat.slug}/${p.slug}`)}`);
    }
  }
  out.push("");

  if (COLLECTION_PAGES.length) {
    out.push("## Product types");
    for (const t of COLLECTION_PAGES) out.push(line(t.name, `/collections/${t.id}`, t.blurb));
    out.push("");
  }

  out.push("## Team uniforms by sport");
  for (const s of SPORT_PAGES) out.push(line(s.title, `/sports/${s.slug}`, s.summary));
  out.push("");

  out.push("## Printing, embroidery and finishing");
  for (const s of DECORATION_SERVICES) out.push(line(s.title, `/services/${s.slug}`));
  out.push("");

  out.push("## Markets we ship to");
  out.push(line("USA", "/manufacturers-usa"));
  for (const c of CITY_PAGES) out.push(line(c.title, `/manufacturers-usa/${c.slug}`));
  out.push(line("United Kingdom", "/manufacturers-uk"));
  out.push(line("Europe", "/manufacturers-europe"));
  out.push(line("Germany", "/manufacturers-germany"));
  out.push(line("Netherlands", "/manufacturers-netherlands"));
  out.push(line("France", "/manufacturers-france"));
  out.push(line("Nordics", "/manufacturers-nordics"));
  out.push(line("Ireland", "/manufacturers-ireland"));
  out.push("");

  if (posts.length) {
    out.push("## Buyer guides");
    for (const p of posts) out.push(line(p.title, `/journal/${p.slug}`));
    out.push("");
  }

  return new Response(out.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
