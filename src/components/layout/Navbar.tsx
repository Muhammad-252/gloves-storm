"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Shield, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import GooeyButton from "../ui/GooeyButton";
import MegaMenu from "./MegaMenu";
import { Category } from "@/types/database";
import InteractiveRfqModal from "../ui/InteractiveRfqModal";
import { PRODUCT_TYPES } from "@/lib/data/productTypes";
import { BUSINESS_CONFIG } from "@/lib/business";

const navLinks = [
  { name: "Products", href: "/products", hasMegaMenu: true },
  {
    name: "Export Markets",
    href: "/manufacturers-usa",
    hasDropdown: true,
  },
  { name: "Team Uniforms", href: "/sports" },
  { name: "Services", href: "/services" },
  { name: "Previous Work", href: "/previous-work" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Journal", href: "/journal" },
];

// Country codes instead of flag emoji: Windows browsers show flag emoji as plain letters
const EXPORT_MARKETS = [
  { code: "US", name: "USA", note: "DDP air freight, low MOQ", href: "/manufacturers-usa" },
  { code: "UK", name: "United Kingdom", note: "DDP delivery, GBP quotes", href: "/manufacturers-uk" },
  { code: "EU", name: "Europe & EU", note: "DDP to all EU countries", href: "/manufacturers-europe" },
  { code: "DE", name: "Germany", note: "EU sizing, DDP Frankfurt", href: "/manufacturers-germany" },
  { code: "NL", name: "Netherlands", note: "DDP Amsterdam & Rotterdam", href: "/manufacturers-netherlands" },
  { code: "FR", name: "France", note: "DDP Paris, EU sizing", href: "/manufacturers-france" },
  { code: "SE", name: "Nordics", note: "Sweden, Norway, Denmark", href: "/manufacturers-nordics" },
  { code: "IE", name: "Ireland", note: "DDP Dublin, EUR quotes", href: "/manufacturers-ireland" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [marketsDropdownOpen, setMarketsDropdownOpen] = useState(false);
  const [rfqModalOpen, setRfqModalOpen] = useState(false);
  const [mobileCategoriesExpanded, setMobileCategoriesExpanded] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const pathname = usePathname();
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const marketsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch categories for mega menu & sync with live updates
  useEffect(() => {
    const HIDDEN_CATEGORY_SLUGS = ["boxing-equipment", "swimwear-beachwear"];
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem("gs_dynamic_categories");
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setCategories(
              parsed.filter((c: any) => !HIDDEN_CATEGORY_SLUGS.includes(c.slug))
            );
          }
        }
      } catch (e) {}

      const handleUpdate = (e: Event) => {
        const customEvent = e as CustomEvent<Category[]>;
        if (customEvent.detail && Array.isArray(customEvent.detail)) {
          setCategories(customEvent.detail);
        }
      };
      window.addEventListener("gs_categories_updated", handleUpdate);

      let channel: BroadcastChannel | null = null;
      if ("BroadcastChannel" in window) {
        channel = new BroadcastChannel("gs_categories_channel");
        channel.onmessage = (msg) => {
          if (msg.data?.type === "CATEGORIES_UPDATED" && Array.isArray(msg.data.categories)) {
            setCategories(msg.data.categories);
          }
        };
      }

      fetch("/api/categories")
        .then((res) => res.json())
        .then((data) => {
          if (data?.categories && data.categories.length > 0) {
            setCategories(data.categories);
            try {
              localStorage.setItem("gs_dynamic_categories", JSON.stringify(data.categories));
            } catch (e) {}
          }
        })
        .catch(() => {});

      return () => {
        window.removeEventListener("gs_categories_updated", handleUpdate);
        if (channel) channel.close();
      };
    }
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setMarketsDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleMouseEnterProducts = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
      megaMenuTimeoutRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  const handleMouseLeaveProducts = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    megaMenuTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
      megaMenuTimeoutRef.current = null;
    }, 350);
  };

  const handleMouseEnterMarkets = () => {
    if (marketsTimeoutRef.current) {
      clearTimeout(marketsTimeoutRef.current);
      marketsTimeoutRef.current = null;
    }
    setMarketsDropdownOpen(true);
  };

  const handleMouseLeaveMarkets = () => {
    if (marketsTimeoutRef.current) {
      clearTimeout(marketsTimeoutRef.current);
    }
    marketsTimeoutRef.current = setTimeout(() => {
      setMarketsDropdownOpen(false);
      marketsTimeoutRef.current = null;
    }, 200);
  };

  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return null;
  }

  return (
    <>
      <header className="fixed top-2 sm:top-4 left-1/2 -translate-x-1/2 z-50 max-w-7xl px-3 sm:px-6 lg:px-8 w-full transition-all duration-300">
        <div
          className={cn(
            "w-full rounded-2xl sm:rounded-full lg:rounded-[26px] bg-bone/75 backdrop-blur-xl border border-line/80 px-3.5 sm:px-5 py-2 sm:py-2 flex flex-wrap items-center justify-between gap-x-2 transition-all duration-300",
            scrolled && "bg-bone/90 shadow-[0_10px_40px_-12px_rgba(18,17,15,0.18)]"
          )}
        >
          {/* Brand Logo with Company Mark */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0"
            onClick={() => {
              setMobileMenuOpen(false);
              setMegaMenuOpen(false);
              setMarketsDropdownOpen(false);
            }}
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden bg-black shrink-0 border border-black/10 shadow-xs flex items-center justify-center group-hover:scale-105 transition-transform">
              <Image
                src="/images/logo.png"
                alt="Gloves Storm"
                width={36}
                height={36}
                className="object-cover scale-[1.05]"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-semibold tracking-[-0.03em] text-[15px] min-[380px]:text-base sm:text-[17px] text-ink leading-none truncate">
                Gloves Storm
              </span>
              <span className="text-[10px] sm:text-[11px] text-ink/55 mt-1 leading-none truncate">
                Apparel manufacturer · Sialkot
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links — second row under a divider, full width */}
          <nav className="hidden lg:flex order-last basis-full items-center gap-1 xl:gap-2 flex-nowrap whitespace-nowrap border-t border-line/80 mt-2 pt-1.5 -mb-0.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasMegaMenu) {
                return (
                  <div
                    key={link.name}
                    onMouseEnter={handleMouseEnterProducts}
                    onMouseLeave={handleMouseLeaveProducts}
                    className="relative py-1"
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "text-[13.5px] font-medium tracking-[-0.01em] transition-all px-3 xl:px-3.5 py-2 rounded-full whitespace-nowrap flex items-center gap-1.5 cursor-pointer",
                        isActive || megaMenuOpen
                          ? "text-ink bg-stone/70"
                          : "text-ink/65 hover:text-ink hover:bg-stone/50"
                      )}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={cn(
                          "w-3 h-3 transition-transform duration-200",
                          megaMenuOpen ? "rotate-180 text-slate-900" : "text-slate-400"
                        )}
                      />
                    </Link>
                  </div>
                );
              }

              if (link.hasDropdown) {
                const isMarketActive = pathname.startsWith("/manufacturers-");

                return (
                  <div
                    key={link.name}
                    onMouseEnter={handleMouseEnterMarkets}
                    onMouseLeave={handleMouseLeaveMarkets}
                    className="relative py-1"
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "text-[13.5px] font-medium tracking-[-0.01em] transition-all px-3 xl:px-3.5 py-2 rounded-full whitespace-nowrap flex items-center gap-1.5 cursor-pointer",
                        isMarketActive || marketsDropdownOpen
                          ? "text-ink bg-stone/70"
                          : "text-ink/65 hover:text-ink hover:bg-stone/50"
                      )}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={cn(
                          "w-3 h-3 transition-transform duration-200",
                          marketsDropdownOpen ? "rotate-180 text-slate-900" : "text-slate-400"
                        )}
                      />
                    </Link>

                    {/* Always in the HTML so crawlers see every market link; hidden until hover */}
                    <div
                      className={cn(
                        "absolute top-full left-0 pt-2 z-50 w-72 xl:w-[34rem] animate-in fade-in slide-in-from-top-1 duration-150",
                        !marketsDropdownOpen && "hidden"
                      )}
                    >
                        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-2xl p-2 grid grid-cols-1 xl:grid-cols-2 gap-0.5 xl:gap-1">
                          {EXPORT_MARKETS.map((m) => {
                            const active = pathname === m.href;
                            return (
                              <Link
                                key={m.href}
                                href={m.href}
                                onClick={() => setMarketsDropdownOpen(false)}
                                className={cn(
                                  "p-2.5 rounded-xl flex items-start gap-2.5 hover:bg-slate-50 transition-colors group/item min-w-0",
                                  active && "bg-slate-50"
                                )}
                              >
                                <span className="shrink-0 w-8 h-8 rounded-lg bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center tracking-wide">
                                  {m.code}
                                </span>
                                <span className="flex flex-col min-w-0">
                                  <span className="text-[13px] font-semibold text-slate-900 group-hover/item:text-[#B07F00] transition-colors leading-tight">
                                    {m.name}
                                  </span>
                                  <span className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                    {m.note}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-[13.5px] font-medium tracking-[-0.01em] transition-all px-3 xl:px-3.5 py-2 rounded-full whitespace-nowrap shrink-0",
                    isActive
                      ? "text-ink bg-stone/70"
                      : "text-ink/65 hover:text-ink hover:bg-stone/50"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Action CTA (top row, right) */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={BUSINESS_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-ink/65 hover:text-ink transition-colors whitespace-nowrap"
            >
              WhatsApp {BUSINESS_CONFIG.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setRfqModalOpen(true)}
              className="group inline-flex items-center gap-1.5 pl-4 xl:pl-5 pr-1.5 py-1.5 rounded-full bg-ink hover:bg-black text-bone font-medium text-[13.5px] tracking-[-0.01em] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Get a quote</span>
              <span className="ml-1 w-7 h-7 rounded-full bg-[#FFB900] flex items-center justify-center transition-transform group-hover:rotate-45">
                <ArrowUpRight className="w-3.5 h-3.5 text-ink" />
              </span>
            </button>
          </div>

          {/* Mobile / Tablet Controls (< 1024px) */}
          <div className="flex lg:hidden items-center shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full hover:bg-slate-100 text-slate-900 transition-colors shrink-0 flex items-center justify-center cursor-pointer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown Component */}
        <MegaMenu
          isOpen={megaMenuOpen}
          onClose={() => setMegaMenuOpen(false)}
          onMouseEnter={handleMouseEnterProducts}
          onMouseLeave={handleMouseLeaveProducts}
          categories={categories}
        />
      </header>

      {/* The desktop header has two rows; this keeps page content clear of the extra row */}
      <div aria-hidden className="hidden lg:block h-11" />

      {/* Interactive RFQ Modal */}
      <InteractiveRfqModal
        isOpen={rfqModalOpen}
        onClose={() => setRfqModalOpen(false)}
        initialProduct="Custom Apparel Inquiry"
        initialCategory="Custom Clothing & Sportswear"
      />

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col justify-between pt-4 sm:pt-5 pb-6 sm:pb-8 px-4 sm:px-6 lg:hidden animate-in fade-in duration-200 overflow-y-auto shadow-2xl">
          <div className="flex flex-col gap-3">
            {/* Mobile Header with Logo */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative w-8 h-8 rounded-xl overflow-hidden bg-black shrink-0 border border-black/10 flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt="Gloves Storm"
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-extrabold text-sm uppercase text-slate-900 leading-tight truncate">
                    Gloves Storm
                  </span>
                  <span className="text-[9px] text-slate-500 truncate">
                    International OEM & Exporter
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors shrink-0 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Products Accordion for Mobile */}
            <div className="border-b border-neutral-100 py-2">
              <button
                type="button"
                onClick={() => setMobileCategoriesExpanded(!mobileCategoriesExpanded)}
                className="w-full text-lg font-bold uppercase tracking-tight transition-colors flex items-center justify-between py-2 text-neutral-900"
              >
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFB900]" />
                  Products ({categories.length} Divisions)
                </span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-neutral-500 transition-transform duration-200",
                    mobileCategoriesExpanded ? "rotate-180 text-black" : ""
                  )}
                />
              </button>

              {mobileCategoriesExpanded && (
                <div className="pl-2 pr-1 py-2 space-y-1 animate-in slide-in-from-top-2 duration-150">
                  <Link
                    href="/products"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs font-bold uppercase tracking-wider text-black py-2 px-3 rounded-lg hover:bg-neutral-100 border-b border-neutral-100 min-h-[40px] flex items-center"
                  >
                    → Browse All Products Catalog
                  </Link>
                  <div className="grid grid-cols-1 gap-1 max-h-56 overflow-y-auto pt-1">
                    {PRODUCT_TYPES.map((type) => (
                      <Link
                        key={type.id}
                        href={type.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-xs font-medium text-neutral-700 hover:text-black py-2 px-3 rounded-lg hover:bg-neutral-50 flex items-center justify-between min-h-[38px] transition-colors"
                      >
                        <span>{type.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Export Markets Section for Mobile */}
            <div className="border-b border-neutral-100 py-3">
              <div className="text-[10px] text-neutral-400 mb-2 font-medium">
                Export Markets
              </div>
              <div className="grid grid-cols-2 gap-2">
                {EXPORT_MARKETS.map((m) => (
                  <Link
                    key={m.href}
                    href={m.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col gap-1 hover:border-black transition-colors min-w-0",
                      pathname === m.href && "border-black bg-neutral-100"
                    )}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs text-neutral-900 min-w-0">
                      <span className="shrink-0 px-1.5 py-0.5 rounded bg-neutral-900 text-white text-[9px]">{m.code}</span>
                      <span className="truncate">{m.name}</span>
                    </div>
                    <span className="text-[10px] text-neutral-500 leading-snug">{m.note}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* General Navigation Links */}
            {navLinks
              .filter((l) => !l.hasMegaMenu && !l.hasDropdown)
              .map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "text-lg font-bold uppercase tracking-tight transition-colors flex items-center justify-between py-2.5 border-b border-neutral-100",
                      isActive ? "text-black" : "text-neutral-700 hover:text-black"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FFB900]" />}
                      {link.name}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "w-4 h-4",
                        isActive ? "text-[#FFB900]" : "opacity-40 text-neutral-400"
                      )}
                    />
                  </Link>
                );
              })}
          </div>

          {/* Drawer Bottom CTA */}
          <div className="flex flex-col gap-2.5 border-t border-neutral-200 pt-5 mt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setRfqModalOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FFB900] hover:bg-[#E5A700] text-black font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Request OEM Quote</span>
              <ArrowUpRight className="w-4 h-4 text-black" />
            </button>
            <GooeyButton
              href="/contact"
              variant="dark"
              size="md"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </GooeyButton>
            <div className="flex items-center justify-between text-xs text-neutral-500 pt-1 font-mono">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#FFB900]" /> Sialkot Verified OEM
              </span>
              <span>Direct Export</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
