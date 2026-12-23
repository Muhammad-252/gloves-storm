import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SPORT_PAGES } from "@/lib/data/sportsUniforms";
import { SPORTSWEAR_PRICES, PRICE_TIERS, unitLabel } from "@/lib/data/priceList";
import { BUSINESS_CONFIG } from "@/lib/business";
import SampleOfferSection from "@/components/home/SampleOfferSection";

const SITE = "https://www.glovesstorm.com";
const PATH = "/sports";
const TITLE = "Custom Team Uniforms by Sport";
const DESCRIPTION =
  "Custom soccer, football, basketball, baseball, softball, volleyball, hockey, rugby, cricket, tennis and cycling uniforms for US teams. MOQ 30.";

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
    images: [{ url: `${SITE}/images/og-default.jpg`, width: 1200, height: 630, alt: "Gloves Storm custom team uniforms" }],
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | Gloves Storm`, description: DESCRIPTION },
};

// Team sport groups of the sportswear price list (soccer through cricket & lacrosse)
const teamRows = SPORTSWEAR_PRICES.slice(0, 4).flatMap((g) => g.items);

export default function SportsHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Team uniforms", item: `${SITE}${PATH}` },
        ],
      },
      {
        "@type": "ItemList",
        itemListElement: SPORT_PAGES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.config.eyebrow,
          url: `${SITE}/sports/${s.slug}`,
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
            <span className="text-neutral-800">Team uniforms</span>
          </nav>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB900]" />
            Team uniforms
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.045em] text-ink leading-[1.05]">
            Custom team uniforms for every sport
          </h1>
          <p className="mt-6 text-base sm:text-lg text-neutral-700 leading-relaxed max-w-4xl">
            We make sublimated uniforms, training wear and warm-ups for clubs, schools, leagues and team-store brands across
            the USA. Names and numbers are included on sublimated kits, sizes run from Youth S to Adult 5XL, and every order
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
          {SPORT_PAGES.map((s) => (
            <Link
              key={s.slug}
              href={`/sports/${s.slug}`}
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
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.04em] text-ink mb-2">Team uniform prices</h2>
          <p className="text-sm text-neutral-600 mb-6">
            Guide prices in USD, {BUSINESS_CONFIG.priceBasis}, from our 2026–27 price list. Names and numbers are included on sublimated
            kits.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm min-w-[560px]">
              <thead className="bg-neutral-50 text-neutral-600">
                <tr>
                  <th className="py-3 px-4 font-medium">Product</th>
                  {PRICE_TIERS.map((t) => (
                    <th key={t} className="py-3 px-4 font-medium">{t}</th>
                  ))}
                  <th className="py-3 px-4 font-medium">Sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {teamRows.map((row) => (
                  <tr key={row.product}>
                    <td className="py-3 px-4">
                      <span className="font-medium text-neutral-900 block">{row.product}</span>
                      <span className="text-[11px] text-neutral-500">{row.spec}</span>
                    </td>
                    {row.prices.map((price, i) => (
                      <td key={i} className="py-3 px-4 text-neutral-800 whitespace-nowrap">
                        ${price.toFixed(2)}/{unitLabel(row.unit)}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-neutral-800">${row.sample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
