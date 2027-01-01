"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Palette, X, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import {
  STREETWEAR_CONCEPTS,
  STREETWEAR_CONCEPT_TYPES,
} from "@/lib/data/streetwearConcepts";

// Streetwear design concepts. These are AI-generated designs, not customer orders,
// so every card and the section header say "Design concept".
export default function StreetwearConceptsSection({ onQuote }: { onQuote: () => void }) {
  const [type, setType] = useState<string>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (type === "all" ? STREETWEAR_CONCEPTS : STREETWEAR_CONCEPTS.filter((c) => c.type === type)),
    [type]
  );
  const open = openIndex !== null ? items[openIndex] : null;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, items.length]);

  return (
    <section id="streetwear-styles" className="space-y-6 sm:space-y-8 pt-10 border-t border-slate-200/80 scroll-mt-28">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[10px] font-mono font-bold mb-2">
          <Palette className="w-3.5 h-3.5 text-[#FFB900]" />
          <span>Design concepts</span>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-[-0.04em] text-ink">
          Streetwear styles we can make
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
          Hoodies, tracksuits, T-shirts, baggy denim, cargo pants and matching sets with puff print, chenille,
          embroidery, rhinestones and garment dyeing. Our streetwear clients&apos; orders are under NDA, so the
          designs below are concept images created to show styles and decoration options. They are not photos of
          completed orders. Send us your design and we will make a physical sample.
        </p>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
        {[{ name: "all", count: STREETWEAR_CONCEPTS.length }, ...STREETWEAR_CONCEPT_TYPES.map((t) => ({
          name: t,
          count: STREETWEAR_CONCEPTS.filter((c) => c.type === t).length,
        }))].map(({ name, count }) => (
          <button
            key={name}
            onClick={() => setType(name)}
            className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap border transition-all cursor-pointer ${
              type === name
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white/80 text-slate-700 border-slate-200 hover:border-slate-900"
            }`}
          >
            {name === "all" ? "All styles" : name} ({count})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
        {items.map((c, i) => (
          <button
            key={c.src}
            onClick={() => setOpenIndex(i)}
            aria-label={`View larger: ${c.title} (design concept)`}
            className="group text-left overflow-hidden rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-xl sm:rounded-2xl bg-slate-100/80 mb-2.5 sm:mb-3">
              <Image
                src={c.src}
                alt={`${c.title} with ${c.decoration.toLowerCase()} – Gloves Storm streetwear design concept`}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
              <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 bg-white/85 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/90 text-[9px] sm:text-[10px] text-slate-800 font-medium shadow-2xs">
                Design concept
              </span>
            </div>
            <h3 className="font-bold text-xs sm:text-sm text-ink line-clamp-1">{c.title}</h3>
            <p className="text-[10px] sm:text-xs text-slate-500 line-clamp-1">{c.decoration}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl sm:rounded-3xl bg-white/80 border border-white/90 p-4 sm:p-6">
        <p className="text-xs sm:text-sm text-slate-700">
          Like a style? We can produce it with your own brand, colours and labels.
        </p>
        <button
          onClick={onQuote}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          Request a streetwear sample
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpenIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${open.title} (design concept)`}
        >
          <div className="relative w-full max-w-[min(32rem,60vh)]" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden">
              <Image src={open.src} alt={`${open.title} – design concept`} fill sizes="(max-width: 768px) 100vw, 512px" className="object-contain" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-white">
              <div>
                <p className="font-bold text-sm">{open.title}</p>
                <p className="text-xs text-white/70">{open.decoration} · Design concept, not a customer order</p>
              </div>
              <div className="flex gap-2">
                <button aria-label="Previous" onClick={() => setOpenIndex((openIndex! - 1 + items.length) % items.length)} className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button aria-label="Next" onClick={() => setOpenIndex((openIndex! + 1) % items.length)} className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <button aria-label="Close" onClick={() => setOpenIndex(null)} className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
