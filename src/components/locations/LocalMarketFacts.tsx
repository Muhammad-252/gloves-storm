import Link from "next/link";
import { Plane, Ship, Package, Receipt, ScrollText, Star, PlayCircle } from "lucide-react";
import { getTestimonials } from "@/lib/data/store";
import { DUTY_FACTS_CHECKED, transitLines, type LocalMarket, type SourceLink } from "@/lib/data/localMarkets";

function SourceAnchor({ s }: { s: SourceLink }) {
  const external = s.href.startsWith("http");
  return external ? (
    <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-neutral-950">
      {s.label}
    </a>
  ) : (
    <Link href={s.href} className="underline underline-offset-4 hover:text-neutral-950">
      {s.label}
    </Link>
  );
}

/**
 * Delivery route, duty and import VAT, local selling rules and real local client reviews
 * for one location page. Server component: data from src/lib/data/localMarkets.ts and
 * Admin → Testimonials.
 */
export default async function LocalMarketFacts({ market }: { market: LocalMarket }) {
  const t = transitLines(market);

  const reviews = market.testimonialCountries?.length
    ? (await getTestimonials()).filter((r) =>
        market.testimonialCountries!.some((c) => c.toLowerCase() === (r.country || "").trim().toLowerCase())
      )
    : [];

  return (
    <section className="mb-12 sm:mb-20 space-y-6 sm:space-y-8">
      <div className="max-w-3xl">
        <span className="text-[10px] sm:text-xs text-neutral-500 block mb-2 font-medium">Delivery, duty and local rules</span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.04em] text-ink leading-tight">
          Importing into {market.name}: what to expect
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Delivery */}
        <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-xs">
          <h3 className="text-base sm:text-lg font-bold text-ink tracking-[-0.02em] mb-4">Delivery to {market.name}</h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <li className="flex gap-2.5">
              <Package className="w-4 h-4 shrink-0 mt-0.5 text-slate-900" />
              <span>{t.sample}</span>
            </li>
            <li className="flex gap-2.5">
              <Plane className="w-4 h-4 shrink-0 mt-0.5 text-slate-900" />
              <span>{t.air}</span>
            </li>
            <li className="flex gap-2.5">
              <Ship className="w-4 h-4 shrink-0 mt-0.5 text-slate-900" />
              <span>{t.sea}</span>
            </li>
            <li className="flex gap-2.5">
              <Package className="w-4 h-4 shrink-0 mt-0.5 text-slate-900" />
              <span>
                {t.bulk} Final delivery: {market.delivery.lastMile}.
              </span>
            </li>
          </ul>
          {market.delivery.note && <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">{market.delivery.note}</p>}
        </div>

        {/* Duty and VAT */}
        <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-xs">
          <h3 className="text-base sm:text-lg font-bold text-ink tracking-[-0.02em] mb-2 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-slate-900 shrink-0" />
            <span>{market.duty.title ?? "Import duty and VAT"}</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed mb-3">{market.duty.summary}</p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {market.duty.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
            Checked {DUTY_FACTS_CHECKED}. Rates change, so confirm the code for your product with your customs broker.
            Read more: <SourceAnchor s={market.duty.guide} />. Sources:{" "}
            {market.duty.sources.map((s, i) => (
              <span key={s.href}>
                {i > 0 && "; "}
                <SourceAnchor s={s} />
              </span>
            ))}
            .
          </p>
        </div>
      </div>

      {/* Local rules */}
      {market.localRules && market.localRules.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {market.localRules.map((r) => (
            <div key={r.heading} className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <h3 className="text-sm sm:text-base font-bold text-ink mb-2 flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-slate-900 shrink-0" />
                <span>{r.heading}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{r.body}</p>
              {r.source && (
                <p className="mt-2 text-[11px] sm:text-xs text-slate-500">
                  <SourceAnchor s={r.source} />
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Real client reviews from this market (Admin → Testimonials) */}
      {reviews.length > 0 && (
        <div>
          <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.03em] text-ink mb-4">Clients in {market.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {reviews.map((r) => (
              <figure key={r.id} className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="flex gap-0.5 mb-3" aria-label={`${r.rating || 5} out of 5 stars`}>
                  {Array.from({ length: r.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#FFB900] text-[#FFB900]" />
                  ))}
                </div>
                <blockquote className="text-sm text-slate-800 leading-relaxed">{r.testimonial}</blockquote>
                <figcaption className="mt-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900">{r.client_name}</span>
                  {r.company && <>, {r.company}</>}
                  {r.role && <> · {r.role}</>}
                </figcaption>
                {r.video_url && /^https:\/\//.test(r.video_url) && (
                  <a
                    href={r.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-900 underline underline-offset-4"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Watch the video review
                  </a>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
