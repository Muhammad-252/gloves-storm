import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DECORATION_SERVICES } from "@/lib/data/decorationServices";
import { DECORATION_ADD_ONS } from "@/lib/data/priceList";
import { BUSINESS_CONFIG } from "@/lib/business";
import SampleOfferSection from "@/components/home/SampleOfferSection";

const SITE = "https://www.glovesstorm.com";
const PATH = "/services";
const TITLE = "Printing & Embroidery Services for Apparel";
const DESCRIPTION =
  "Screen printing, puff print, sublimation, DTF, embroidery, chenille, patches, washes and private labels for US clothing brands and teams. MOQ 30 pcs.";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: `${TITLE} | Gloves Storm`,
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    siteName: "Gloves Storm",
    type: "website",
    locale: "en_US",
    images: [{ url: `${SITE}/images/og-default.jpg`, width: 1200, height: 630, alt: "Gloves Storm printing and embroidery" }],
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | Gloves Storm`, description: DESCRIPTION },
};

export default function ServicesHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Printing & embroidery", item: `${SITE}${PATH}` },
        ],
      },
      {
        "@type": "ItemList",
        itemListElement: DECORATION_SERVICES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.config.eyebrow,
          url: `${SITE}/services/${s.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-28 sm:pt-36 pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[11px] text-neutral-500 mb-5">
            <Link href="/" className="hover:text-neutral-900">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-neutral-800">Printing & embroidery</span>
          </nav>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB900]" />
            Decoration services
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.045em] text-ink leading-[1.05]">
            Printing, embroidery and finishing for US apparel brands
          </h1>
          <p className="mt-6 text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl">
            We make the garment and decorate it under one roof in Sialkot, then ship it finished to your door in the
            USA. Pick the method that suits your design, or send your artwork and we will recommend one. Every order
            starts from {BUSINESS_CONFIG.moqText}, with a sample in {BUSINESS_CONFIG.sampleLeadTime}.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FFB900] hover:bg-[#E5A700] text-black font-medium text-sm shadow-sm transition-all"
            >
              Get a quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={BUSINESS_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-neutral-300 hover:border-neutral-900 text-neutral-900 font-medium text-sm transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {DECORATION_SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-2xl bg-white border border-neutral-200 p-5 sm:p-6 hover:shadow-md hover:border-neutral-900 transition-all"
            >
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink flex items-center justify-between gap-3">
                {s.config.eyebrow}
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
              </h2>
              <p className="mt-2 text-sm text-neutral-700 leading-relaxed">{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-10 sm:py-14 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.04em] text-ink mb-2">Decoration prices</h2>
          <p className="text-sm text-neutral-600 mb-6">
            Added to the garment price, in USD, from our 2026–27 price list. Most garments already include one print or
            embroidery.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DECORATION_ADD_ONS.map((a) => (
              <div key={a.name} className="flex items-center justify-between gap-4 py-4 px-4 text-sm rounded-2xl border border-neutral-200 bg-white">
                <span className="text-neutral-800">{a.name}</span>
                <span className="font-semibold text-neutral-900 whitespace-nowrap">{a.price}</span>
              </div>
            ))}
          </div>
          <Link href="/pricing" className="inline-block mt-4 text-xs font-medium underline underline-offset-4 text-neutral-700 hover:text-neutral-950">
            Full price list and order terms
          </Link>
        </div>
      </section>

      <SampleOfferSection />
    </div>
  );
}
