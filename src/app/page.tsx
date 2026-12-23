import HeroSection from "@/components/home/HeroSection";
import ManufacturingTrustBanner from "@/components/home/ManufacturingTrustBanner";
import CategoryGridSection from "@/components/home/CategoryGridSection";
import CategoryShowcaseSection from "@/components/home/CategoryShowcaseSection";
import OemManufacturingBanner from "@/components/home/OemManufacturingBanner";
import BrandStatementSection from "@/components/home/BrandStatementSection";
import ProcessSection from "@/components/home/ProcessSection";
import FactoryCapabilitiesSection from "@/components/home/FactoryCapabilitiesSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import WhoWeWorkWithSection from "@/components/home/WhoWeWorkWithSection";
import FeaturedProjectsSection from "@/components/home/FeaturedProjectsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import GlobalReachSection from "@/components/home/GlobalReachSection";
import HomeFaqSection from "@/components/home/HomeFaqSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import SampleOfferSection from "@/components/home/SampleOfferSection";
import CatalogDownloadSection from "@/components/trust/CatalogDownloadSection";
import CertificationsStrip from "@/components/trust/CertificationsStrip";
import VerifiedTestimonialsSection from "@/components/trust/VerifiedTestimonialsSection";
import BuyerGuidesSection from "@/components/trust/BuyerGuidesSection";
import ProductDirectorySection from "@/components/home/ProductDirectorySection";
import type { Metadata } from "next";
import { projectProductCard } from "@/lib/products";
import { HOME_FAQS } from "@/lib/data/homeFaqs";
import {
  getCategories,
  getProducts,
  getProjects,
} from "@/lib/data/store";

export const metadata: Metadata = {
  title: {
    absolute: "Custom Sportswear Manufacturer, Low MOQ | Gloves Storm",
  },
  description:
    "Direct OEM apparel factory in Sialkot, Pakistan. Custom sportswear, team uniforms, gym wear, and hoodies. Low MOQ 30 pcs, 5–7 day samples, DDP shipping.",
  alternates: {
    canonical: "https://www.glovesstorm.com",
  },
  openGraph: {
    type: "website",
    title: "Custom Sportswear Manufacturer, Low MOQ | Gloves Storm",
    description:
      "Direct OEM apparel factory in Sialkot, Pakistan. Custom sportswear, team uniforms, gym wear, and hoodies. Low MOQ 30 pcs, 5–7 day samples, DDP shipping.",
    url: "https://www.glovesstorm.com",
    siteName: "Gloves Storm",
    images: [
      {
        url: "https://www.glovesstorm.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Gloves Storm — Custom Sportswear Manufacturer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Sportswear Manufacturer, Low MOQ | Gloves Storm",
    description:
      "Direct OEM apparel factory in Sialkot, Pakistan. Custom sportswear, team uniforms, gym wear, and hoodies. Low MOQ 30 pcs, 5–7 day samples, DDP shipping.",
    images: ["https://www.glovesstorm.com/images/og-default.jpg"],
  },
};

export const revalidate = 300; // ISR cache revalidation (5 mins) for sub-50ms TTFB

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default async function HomePage() {
  const [categories, products, projects] = await Promise.all([
    getCategories(),
    getProducts(),
    getProjects(),
  ]);
  const productCount = products.filter((p) => p.is_active).length;

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      {/* Homepage JSON-LD Schema markup for Google & AI Platforms */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      {/* 01 — OPTIMIZED HERO BANNER */}
      <HeroSection />

      {/* 02 — B2B MANUFACTURING CREDENTIALS & TRUST TICKER */}
      <ManufacturingTrustBanner />
      <CertificationsStrip />

      {/* 02b — SAMPLE OFFER */}
      <SampleOfferSection />

      {/* 03 — BESPOKE MANUFACTURING DIVISIONS (CATEGORIES) */}
      <CategoryGridSection categories={categories} />

      {/* 04 — DIFFERENT CATEGORIES PRODUCTS SHOWCASE */}
      <CategoryShowcaseSection
        products={products.slice(0, 18).map(projectProductCard)}
        categories={categories}
        totalCount={productCount}
      />

      {/* 05 — PREMIUM OEM & PRIVATE LABEL BRANDING BANNER */}
      <OemManufacturingBanner />

      {/* 06 — BRAND STATEMENT & 7-STAGE MANUFACTURING LIFECYCLE */}
      <div className="content-auto">
        <BrandStatementSection />
      </div>

      {/* 07 — SIX-STEP PRODUCTION TIMELINE */}
      <div className="content-auto">
        <ProcessSection />
      </div>

      {/* 08 — SIALKOT FACTORY CAPABILITIES & MACHINERY */}
      <div className="content-auto">
        <FactoryCapabilitiesSection />
      </div>

      {/* 09 — WHY CHOOSE GLOVES STORM (PARTNERSHIP ADVANTAGE) */}
      <div className="content-auto">
        <WhyUsSection />
      </div>

      {/* 10 — WHO WE WORK WITH (BRANDS, GYMS, STARTUPS) */}
      <div className="content-auto">
        <WhoWeWorkWithSection />
      </div>

      {/* 11 — PREVIOUS WORK & CLIENT PRODUCTION DROPS */}
      <div className="content-auto">
        <FeaturedProjectsSection projects={projects} />
      </div>

      {/* 12 — TRUSTED BY BRANDS IN (OPTION B TRUST SIGNALS) */}
      <div className="content-auto">
        <TestimonialsSection productCount={productCount} />
        <VerifiedTestimonialsSection />
      </div>

      {/* 13 — GLOBAL EXPORT REACH & 3D INTERACTIVE GLOBE / MAP */}
      <div className="content-auto">
        <GlobalReachSection />
      </div>

      {/* 13b — BUYER GUIDES (LINKS TO THE JOURNAL) */}
      <div className="content-auto">
        <BuyerGuidesSection context="home" />
      </div>

      {/* 13c — EVERY PRODUCT, LINKED (HELPS GOOGLE FIND NEW PRODUCT PAGES) */}
      <div className="content-auto">
        <ProductDirectorySection categories={categories} products={products} />
      </div>

      {/* 14 — FAQS (FOR HUMAN BUYERS & AI SEARCH OVERVIEWS) */}
      <div className="content-auto">
        <HomeFaqSection />
      </div>

      {/* 14b — DOWNLOADABLE 2026–27 CATALOGS */}
      <div className="content-auto">
        <CatalogDownloadSection />
      </div>

      {/* 15 — FINAL HIGH-CONVERSION CTA BANNER */}
      <div className="content-auto">
        <FinalCtaSection />
      </div>
    </div>
  );
}
