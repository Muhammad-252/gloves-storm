import { Metadata } from "next";
import Link from "next/link";
import { CITY_PAGES } from "@/lib/data/usCities";
import CertificationsStrip from "@/components/trust/CertificationsStrip";
import ManufacturersUsaClient from "@/components/manufacturers/ManufacturersUsaClient";
import { usaFaqs } from "@/lib/data/exportFaqs";
import { BUSINESS_CONFIG } from "@/lib/business";
import DynamicProductGrid from "@/components/products/DynamicProductGrid";
import LocalMarketFacts from "@/components/locations/LocalMarketFacts";
import { COUNTRY_MARKETS } from "@/lib/data/localMarkets";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Apparel Manufacturer For USA Brands",
  description:
    "Direct OEM apparel factory supplying USA sportswear brands, sports teams, and streetwear labels. Low MOQ 30 pcs, 5–7 day samples, and door-to-door DDP air.",
  alternates: {
    canonical: "https://www.glovesstorm.com/manufacturers-usa",
  },
  openGraph: {
    title: "Apparel Manufacturer For USA Brands | Gloves Storm",
    description:
      "Direct OEM apparel factory supplying USA sportswear brands, sports teams, and streetwear labels. Low MOQ 30 pcs, 5–7 day samples, and door-to-door DDP air.",
    url: "https://www.glovesstorm.com/manufacturers-usa",
    siteName: "Gloves Storm",
    type: "website",
    images: [
      {
        url: "https://www.glovesstorm.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Gloves Storm — Custom Clothing & Sportswear Manufacturer For USA Brands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apparel Manufacturer For USA Brands | Gloves Storm",
    description:
      "Direct OEM apparel factory supplying USA sportswear brands, sports teams, and streetwear labels. Low MOQ 30 pcs, 5–7 day samples, and door-to-door DDP air.",
    images: ["https://www.glovesstorm.com/images/og-default.jpg"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Organization"],
  name: "Gloves Storm — USA Apparel OEM Manufacturer",
  description:
    "Direct OEM factory manufacturing custom clothing, team sportswear, gym activewear, and streetwear for American brands with DDP USA shipping.",
  url: "https://www.glovesstorm.com/manufacturers-usa",
  telephone: BUSINESS_CONFIG.phone,
  email: BUSINESS_CONFIG.email,
  areaServed: {
    "@type": "Country",
    name: "US",
  },
  currenciesAccepted: "USD",
  paymentAccepted: "Bank Wire Transfer, L/C, Western Union",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_CONFIG.address.street,
    addressLocality: BUSINESS_CONFIG.address.city,
    addressRegion: BUSINESS_CONFIG.address.region,
    postalCode: BUSINESS_CONFIG.address.postalCode,
    addressCountry: BUSINESS_CONFIG.address.country,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: usaFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ManufacturersUsaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ManufacturersUsaClient
        marketSection={<LocalMarketFacts market={COUNTRY_MARKETS.usa} />}
        productSection={
          <DynamicProductGrid
            eyebrow="From our product catalog"
            heading="What we manufacture for USA clients"
            categorySlugs={["sportswear-teamwear","clothing-streetwear","gym-fitness-wear","custom-manufacturing-private-label"]}
            audience="USA brands"
            className="mb-12 sm:mb-20 lg:mb-24"
          />
        }
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.04em] text-ink">Where we ship in the USA</h2>
        <p className="mt-2 text-neutral-700 leading-relaxed max-w-2xl">
          We deliver to every US state. These pages cover what buyers in each market order and how goods reach them.
        </p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CITY_PAGES.map((c) => (
            <Link
              key={c.slug}
              href={`/manufacturers-usa/${c.slug}`}
              className="rounded-xl border border-line bg-white px-4 py-3 font-semibold text-ink hover:border-ink transition-colors"
            >
              {c.city}
            </Link>
          ))}
        </div>
      </section>
      <CertificationsStrip heading="The factory behind your US orders" />
    </>
  );
}
