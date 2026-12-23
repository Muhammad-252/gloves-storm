import { getCategories, getProducts } from "@/lib/data/store";
import { projectProductCard } from "@/lib/products";
import ProductCatalogClient from "@/components/products/ProductCatalogClient";
import CatalogDownloadSection from "@/components/trust/CatalogDownloadSection";
import type { Metadata } from "next";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const CATALOG_URL = "https://www.glovesstorm.com/products";

// Pages 2+ of the catalog list different products, so each one is its own canonical
// page with its own title. Pointing them all at page 1 told Google to ignore them.
export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const resolved = searchParams ? await searchParams : {};
  const page = Math.max(1, parseInt(resolved.page || "1", 10) || 1);
  const url = page > 1 ? `${CATALOG_URL}?page=${page}` : CATALOG_URL;
  const title = page > 1 ? `Custom Sportswear & Apparel Catalog, Page ${page}` : "Custom Sportswear & Apparel Catalog";
  return { ...baseMetadata, title, alternates: { canonical: url }, openGraph: { ...baseMetadata.openGraph, url } };
}

const baseMetadata: Metadata = {
  title: "Custom Sportswear & Apparel Catalog",
  description:
    "Explore custom apparel specs: team sportswear, uniforms, gym activewear, hoodies, and streetwear. Direct factory private label manufacturing with low MOQ.",
  alternates: {
    canonical: CATALOG_URL,
  },
  openGraph: {
    type: "website",
    title: "Custom Sportswear & Apparel Catalog | Gloves Storm",
    description:
      "Explore custom apparel specs: team sportswear, uniforms, gym activewear, hoodies, and streetwear. Direct factory private label manufacturing with low MOQ.",
    url: CATALOG_URL,
    siteName: "Gloves Storm",
    images: [
      {
        url: "https://www.glovesstorm.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Gloves Storm Apparel OEM Manufacturing Catalog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Sportswear & Apparel Catalog | Gloves Storm",
    description:
      "Explore custom apparel specs: team sportswear, uniforms, gym activewear, hoodies, and streetwear. Direct factory private label manufacturing with low MOQ.",
    images: ["https://www.glovesstorm.com/images/og-default.jpg"],
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Custom Clothing & Sportswear Catalog — Gloves Storm",
  description:
    "Custom sportswear, athletic uniforms, activewear, and streetwear manufactured and exported by Gloves Storm",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Custom Sportswear & Teamwear",
      url: "https://www.glovesstorm.com/products/sportswear-teamwear",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Gym & Fitness Activewear",
      url: "https://www.glovesstorm.com/products/gym-fitness-wear",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Clothing & Streetwear",
      url: "https://www.glovesstorm.com/products/clothing-streetwear",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Custom Manufacturing & Private Label",
      url: "https://www.glovesstorm.com/products/custom-manufacturing-private-label",
    },
  ],
};

interface ProductsPageProps {
  searchParams?: Promise<{ page?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const currentPage = Math.max(1, parseInt(resolvedParams.page || "1", 10) || 1);

  const [categories, allProducts] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  // Every product goes to the client (as lightweight cards) so filter counts cover the
  // whole catalog; the client shows 20 per page and keeps ?page= links crawlable.
  const projectedProducts = allProducts.map(projectProductCard);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.glovesstorm.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: "https://www.glovesstorm.com/products",
      },
    ],
  };

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Catalog Banner with Luxury Frosted Header */}
        <div className="mb-10 pb-6 border-b border-line">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/90 shadow-xs mb-3">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-[10px] sm:text-xs text-slate-800 font-medium">
              Factory Production Library • International OEM &amp; Exporter
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.02em] text-ink mb-4">
            Custom clothing &amp; sportswear manufacturing catalog
          </h1>

          <p className="text-sm sm:text-base text-slate-700 max-w-4xl leading-relaxed">
            Gloves Storm manufactures and exports premium custom clothing, athletic sportswear, gym activewear, and luxury heavyweight streetwear for international brands. Every garment is produced as OEM (custom cut-and-sew from your tech packs) or ODM (developed to your aesthetic brief), with complete private label branding, low MOQs starting from 30 pieces per style, and door-to-door DDP global shipping.
          </p>
        </div>

        {/* Client Product Explorer with Deep Filtering */}
        <ProductCatalogClient
          initialProducts={projectedProducts}
          categories={categories}
          currentPage={currentPage}
        />
      </div>
      <CatalogDownloadSection />
    </div>
  );
}
