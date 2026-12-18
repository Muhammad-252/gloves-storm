import { MetadataRoute } from "next";
import { getProducts, getBlogPosts } from "@/lib/data/store";
import { getDbCategories } from "@/lib/data/fileDb";
import { DECORATION_SERVICES } from "@/lib/data/decorationServices";
import { SPORT_PAGES } from "@/lib/data/sportsUniforms";
import { CITY_PAGES } from "@/lib/data/usCities";
import { COLLECTION_PAGES } from "@/lib/data/productTypes";

// Keep in sync with the same constant in /api/categories and /api/products
const HIDDEN_CATEGORY_SLUGS = ["boxing-equipment", "swimwear-beachwear"];

// Bump when the content of the core pages listed below changes. Reporting a new
// date on every request teaches Google to ignore lastmod.
const CORE_PAGES_UPDATED = new Date("2026-12-10");
const SERVICES_UPDATED = new Date("2026-12-18");

export const revalidate = 3600; // Pick up new products and journal posts within an hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.glovesstorm.com";

  const [allCategories, allProducts, blogPosts] = await Promise.all([
    getDbCategories().catch(() => []),
    getProducts().catch(() => []),
    getBlogPosts().catch(() => []),
  ]);

  // The data layer returns [] when Supabase is unreachable. Throwing keeps the
  // last good sitemap cached instead of publishing one with no products or posts.
  if (allProducts.length === 0 || blogPosts.length === 0) {
    throw new Error("Sitemap data unavailable (Supabase returned no products or posts)");
  }

  // Only index visible, active categories
  const categories = allCategories.filter(
    (c) => c.is_active && !HIDDEN_CATEGORY_SLUGS.includes(c.slug)
  );

  // Only index products from visible categories
  const hiddenCatIds = new Set(
    allCategories.filter((c) => HIDDEN_CATEGORY_SLUGS.includes(c.slug)).map((c) => c.id)
  );
  const products = allProducts.filter((p) => p.is_active && !hiddenCatIds.has(p.category_id ?? ""));

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/products/sportswear-teamwear`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/products/gym-fitness-wear`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/products/clothing-streetwear`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/products/custom-manufacturing-private-label`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/pricing`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/previous-work`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/journal`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    // Niche landing pages
    { url: `${baseUrl}/fightwear-manufacturer`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/clothing-manufacturer-for-startups`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    // Printing, embroidery and finishing service pages
    { url: `${baseUrl}/services`, lastModified: SERVICES_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...DECORATION_SERVICES.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: SERVICES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Product type collections (group existing product pages; product URLs unchanged)
    ...COLLECTION_PAGES.map((t) => ({
      url: `${baseUrl}/collections/${t.id}`,
      lastModified: SERVICES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Sport uniform pages
    { url: `${baseUrl}/sports`, lastModified: SERVICES_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...SPORT_PAGES.map((s) => ({
      url: `${baseUrl}/sports/${s.slug}`,
      lastModified: SERVICES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Location-targeted landing pages (high commercial value)
    { url: `${baseUrl}/manufacturers-usa`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    ...CITY_PAGES.map((c) => ({
      url: `${baseUrl}/manufacturers-usa/${c.slug}`,
      lastModified: SERVICES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${baseUrl}/manufacturers-uk`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${baseUrl}/manufacturers-europe`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${baseUrl}/manufacturers-germany`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${baseUrl}/manufacturers-netherlands`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${baseUrl}/manufacturers-france`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${baseUrl}/manufacturers-nordics`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${baseUrl}/manufacturers-ireland`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "monthly", priority: 0.95 },
    // Legal / trust pages
    { url: `${baseUrl}/privacy`, lastModified: CORE_PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/products/${cat.slug}`,
    lastModified: cat.updated_at ? new Date(cat.updated_at) : new Date(),
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((prod) => {
    const cat = categories.find((c) => c.id === prod.category_id);
    return {
      url: `${baseUrl}/products/${cat?.slug || "general"}/${prod.slug}`,
      lastModified: prod.updated_at ? new Date(prod.updated_at) : new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((b) => ({
    url: `${baseUrl}/journal/${b.slug}`,
    lastModified: b.updated_at ? new Date(b.updated_at) : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Combine and deduplicate by URL
  const allRoutes = [...coreRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes];
  const urlMap = new Map<string, (typeof allRoutes)[0]>();
  for (const item of allRoutes) {
    if (!urlMap.has(item.url)) {
      urlMap.set(item.url, item);
    }
  }

  return Array.from(urlMap.values());
}
