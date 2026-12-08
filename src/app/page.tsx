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
import type { Metadata } from "next";
import { projectProductCard } from "@/lib/products";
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
  mainEntity: [
    {
      "@type": "Question",
      name: "What custom apparel and sportswear does Gloves Storm manufacture?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gloves Storm specializes in custom clothing and sportswear manufacturing, including custom team uniforms, athletic jerseys, gym and fitness activewear, compression sets, heavyweight streetwear hoodies, varsity jackets, and complete private label apparel lines.",
      },
    },
    {
      "@type": "Question",
      name: "What is the minimum order quantity (MOQ) for custom clothing and sportswear?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our minimum order quantity starts from 30 pieces per style/colorway. This allows growing apparel brands, sports clubs, and established fashion labels to produce custom designs with low risk and flexible sizing breakdowns.",
      },
    },
    {
      "@type": "Question",
      name: "Do you manufacture and export custom apparel to the USA and UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The USA and UK are our primary export corridors, alongside the EU, Canada, and Australia. Prices are ex-factory Sialkot. Orders ship by DHL or FedEx in 4–7 working days, and we can quote door-to-door DDP (Delivered Duty Paid) delivery with customs clearance and duties handled.",
      },
    },
    {
      "@type": "Question",
      name: "How long does custom clothing sampling take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pre-production master samples are typically completed in 5–7 working days once tech packs or design mockups are finalized. Master samples are shipped via express courier directly to you for fit, fabric hand-feel, and construction approval before full production.",
      },
    },
    {
      "@type": "Question",
      name: "What private label branding options are available for custom clothing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We provide full turnkey private label manufacturing: custom woven neck labels, satin wash care labels, high-density embroidery, screen printing, silicone heat transfers, custom hang tags, barcoded polybags, and retail-ready packaging.",
      },
    },
  ],
};

export default async function HomePage() {
  const [categories, products, projects] = await Promise.all([
    getCategories(),
    getProducts(),
    getProjects(),
  ]);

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
        <TestimonialsSection />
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
