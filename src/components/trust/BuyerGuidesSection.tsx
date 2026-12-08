import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Guide {
  slug: string;
  label: string;
  note: string;
}

const GUIDES: Record<string, Guide> = {
  teamUniforms: {
    slug: "custom-team-uniforms-manufacturer-guide",
    label: "Branded team uniforms: how to order",
    note: "Sublimated jerseys with names and numbers from 30 pieces, prices per set and lead times.",
  },
  teamUniformCost: {
    slug: "how-much-do-custom-team-uniforms-cost",
    label: "How much do custom team uniforms cost?",
    note: "Real 2026 factory prices for soccer, basketball and training kits.",
  },
  soccer: {
    slug: "custom-soccer-uniforms-guide",
    label: "Custom soccer uniforms guide",
    note: "Fabrics, prices and ordering for club and academy kits.",
  },
  bjj: {
    slug: "bjj-rash-guard-manufacturer-guide",
    label: "BJJ rash guard manufacturer guide",
    note: "Nylon-spandex fabric, flatlock seams and sublimated ranked designs.",
  },
  lowMoq: {
    slug: "low-moq-clothing-manufacturers-for-startups",
    label: "Low MOQ clothing manufacturers for startups",
    note: "Minimums from 30 pieces, sample costs and a checklist before you order.",
  },
  activewear: {
    slug: "private-label-activewear-manufacturer-guide",
    label: "Private label activewear manufacturer guide",
    note: "Launch gym wear and athleisure for USA and UK fitness brands.",
  },
  gymWear: {
    slug: "custom-gym-wear-manufacturer-guide",
    label: "Custom gym wear manufacturer guide",
    note: "What fitness brands need to know before their first order.",
  },
  privateLabel: {
    slug: "private-label-clothing-manufacturer-guide",
    label: "How to find a private label clothing manufacturer",
    note: "How to find, vet and work with an OEM factory.",
  },
  oemOdm: {
    slug: "oem-vs-odm-vs-private-label-clothing-manufacturing-guide",
    label: "OEM vs ODM vs private label",
    note: "Which way of manufacturing suits your brand.",
  },
  techPack: {
    slug: "from-tech-pack-to-bulk-production-oem-manufacturing-guide",
    label: "From tech pack to bulk production",
    note: "The step-by-step OEM process from sample to shipment.",
  },
  hoodieCost: {
    slug: "how-much-does-it-cost-to-make-a-hoodie",
    label: "How much does it cost to make a hoodie?",
    note: "Real 2026 factory prices by fabric weight and decoration.",
  },
  frenchTerry: {
    slug: "mastering-450-gsm-french-terry-luxury-streetwear-guide",
    label: "450 GSM French terry for streetwear",
    note: "Why fabric weight and combing define premium hoodies.",
  },
  importing: {
    slug: "importing-clothing-tariffs-duties-landed-cost-guide",
    label: "Importing clothing: duties and landed cost",
    note: "Tariffs and true delivered cost for the USA, UK and EU in 2026.",
  },
  pakistanVsChina: {
    slug: "pakistan-vs-china-clothing-manufacturer",
    label: "Pakistan vs China clothing manufacturers",
    note: "Prices, minimums, quality and duty compared.",
  },
};

/** Which guides to show where. Keys are "home" or a product category slug. */
const GUIDE_SETS: Record<string, (keyof typeof GUIDES)[]> = {
  home: ["teamUniforms", "lowMoq", "activewear", "bjj", "privateLabel", "importing"],
  "sportswear-teamwear": ["teamUniforms", "teamUniformCost", "soccer", "bjj"],
  "gym-fitness-wear": ["activewear", "gymWear", "lowMoq", "bjj"],
  "clothing-streetwear": ["lowMoq", "hoodieCost", "frenchTerry", "privateLabel"],
  "custom-manufacturing-private-label": ["privateLabel", "oemOdm", "techPack", "lowMoq"],
};

interface BuyerGuidesSectionProps {
  /** "home" or a product category slug; renders nothing if there is no set for it */
  context: string;
}

export default function BuyerGuidesSection({ context }: BuyerGuidesSectionProps) {
  const keys = GUIDE_SETS[context];
  if (!keys) return null;
  const guides = keys.map((k) => GUIDES[k]);

  return (
    <section className="py-12 sm:py-16" aria-labelledby={`buyer-guides-${context}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <span className="eyebrow mb-3">Buyer guides</span>
            <h2 id={`buyer-guides-${context}`} className="text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.03em]">
              Guides for brands ordering from us
            </h2>
          </div>
          <Link href="/journal" className="text-[14px] font-medium text-ink/70 hover:text-ink underline underline-offset-4">
            All guides
          </Link>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/journal/${g.slug}`}
                className="group flex h-full items-start justify-between gap-4 rounded-[22px] bg-white border border-line p-5 sm:p-6 hover:border-ink/30 transition-colors"
              >
                <span>
                  <span className="block text-[15px] font-medium text-ink">{g.label}</span>
                  <span className="mt-1 block text-[13px] text-ink/60 leading-relaxed">{g.note}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-ink/50 group-hover:text-ink transition-colors shrink-0 mt-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
