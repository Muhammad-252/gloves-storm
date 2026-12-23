import { BUSINESS_CONFIG } from "@/lib/business";

/**
 * Market facts for the location pages (/manufacturers-* and /manufacturers-usa/[city]):
 * how goods reach each market, what duty and import VAT apply, and local selling rules.
 * Each page gets its own delivery route, VAT rate and rules, so the pages are not copies
 * of each other.
 *
 * Duty and VAT facts were checked against official sources on DUTY_FACTS_CHECKED.
 * Re-check them when tariffs change and update the date. Transit times come from
 * BUSINESS_CONFIG so the whole site shows one set of figures.
 *
 * Client examples are never written here: the page shows real reviews from
 * Admin → Testimonials whose country matches testimonialCountries.
 */

export const DUTY_FACTS_CHECKED = "December 23, 2026";

export interface SourceLink {
  label: string;
  href: string;
}

export interface LocalMarket {
  /** Used in headings, e.g. "Delivery to Germany" */
  name: string;
  /** Country values in Admin → Testimonials whose reviews show on this page */
  testimonialCountries?: string[];
  delivery: {
    airHub: string;
    seaPorts: string;
    lastMile: string;
    note?: string;
  };
  duty: {
    /** Card heading; defaults to "Import duty and VAT" */
    title?: string;
    summary: string;
    points: string[];
    guide: SourceLink;
    sources: SourceLink[];
  };
  /** Rules for selling clothing in this market */
  localRules?: { heading: string; body: string; source?: SourceLink }[];
}

// ---------------------------------------------------------------------------
// Shared facts
// ---------------------------------------------------------------------------

const US_DUTY_GUIDE = {
  label: "US import duty on clothing from Pakistan",
  href: "/journal/us-import-duty-on-clothing-from-pakistan",
};

const US_DUTY: LocalMarket["duty"] = {
  title: "US import duty",
  summary:
    "Clothing made in Pakistan pays the normal US duty for the garment plus a 10% tariff on goods from Pakistan.",
  points: [
    "The normal (MFN) duty depends on the fabric: 16.5% for cotton knit T-shirts and hoodies (HTS 6109.10 and 6110.20) and 32% for polyester knit jerseys (HTS 6110.30).",
    "A 10% Section 301 tariff has applied to goods from Pakistan since July 24, 2026. It is being challenged at the US Court of International Trade, but US Customs is still collecting it.",
    "There is no duty-free allowance any more. The $800 de minimis exemption ended on August 29, 2025, so samples pay duty too.",
    "Shipments worth more than $2,500 need a formal customs entry, usually through a licensed customs broker. Smaller ones can clear through DHL or FedEx.",
    "Ask for a DDP quote and we include duty and customs clearance in the price.",
  ],
  guide: US_DUTY_GUIDE,
  sources: [
    { label: "US Harmonized Tariff Schedule (USITC)", href: "https://hts.usitc.gov/" },
    {
      label: "Section 301 forced labor tariffs, Federal Register, July 28, 2026",
      href: "https://www.federalregister.gov/documents/2026/07/28/2026-15274/actions-by-the-united-states-in-the-investigations-under-section-301-of-the-trade-act-of-1974-of-the",
    },
  ],
};

const US_RULES: LocalMarket["localRules"] = [
  {
    heading: "US clothing labels",
    body: "Every garment needs a label with the fibre content, the country of origin (Made in Pakistan) and your company name or RN number, under FTC rules. Tell us your RN and we sew it into your labels.",
  },
  {
    heading: "Children's clothing",
    body: "Clothing for children 12 and under must meet the CPSIA rules, including permanent tracking labels and a Children's Product Certificate. Tell us before sampling if your order is for kids.",
  },
];

const EU_GUIDE = {
  label: "Duty-free clothing into the EU and UK (GSP+)",
  href: "/journal/duty-free-clothing-imports-eu-uk-gsp-plus",
};

const EU_SOURCES: SourceLink[] = [
  { label: "EU Access2Markets tariff search", href: "https://trade.ec.europa.eu/access-to-markets/en/home" },
  {
    label: "The EU's renewed GSP scheme from 2027 (European Commission)",
    href: "https://trade.ec.europa.eu/access-to-markets/en/news/eus-renewed-gsp-scheme-key-updates-2027",
  },
  { label: "EU VAT rules and rates (Your Europe)", href: "https://www.europa.eu/youreurope/business/taxation/vat/vat-rules-rates" },
];

const EU_GSP_POINTS = [
  "Clothing normally pays 12% duty in the EU. Under GSP+, qualifying clothing from Pakistan pays 0%.",
  "To qualify, knitted garments must be sewn from fabric knitted in Pakistan, and the invoice must carry a statement on origin from a REX-registered exporter. Your broker or courier must claim the preference on the import declaration.",
  "The EU's new GSP scheme starts on 1 January 2027. Current GSP+ countries, including Pakistan, keep their preferences until the end of 2028 while they reapply.",
];

const euVat = (country: string, rate: string, extra = "") =>
  `Import VAT of ${rate} in ${country} is charged on the goods, freight and any duty. VAT-registered businesses reclaim it on their VAT return.${extra ? ` ${extra}` : ""}`;

const EU_EPR_RULE = {
  heading: "Textile recycling fees across the EU",
  body: "The EU's revised Waste Framework Directive makes every member state set up extended producer responsibility (EPR) for textiles over the next few years, so brands will pay a recycling fee on clothing they sell. Our EU compliance guide tracks the dates.",
  source: { label: "EU clothing compliance guide", href: "/journal/eu-clothing-compliance-2026-pfas-labelling-epr-dpp" },
};

// ---------------------------------------------------------------------------
// Country pages
// ---------------------------------------------------------------------------

export const COUNTRY_MARKETS: Record<string, LocalMarket> = {
  usa: {
    name: "the USA",
    testimonialCountries: ["USA", "US", "United States", "United States of America"],
    delivery: {
      airHub: "New York (JFK), Los Angeles (LAX), Chicago (ORD) and Miami (MIA)",
      seaPorts: "Los Angeles and Long Beach, New York and New Jersey, Savannah or Houston",
      lastMile: "DHL Express, FedEx or UPS to your door, 3PL or Amazon FBA warehouse",
    },
    duty: US_DUTY,
    localRules: US_RULES,
  },
  uk: {
    name: "the UK",
    testimonialCountries: ["UK", "United Kingdom", "Great Britain", "England", "Scotland", "Wales"],
    delivery: {
      airHub: "London Heathrow (LHR) or Manchester (MAN)",
      seaPorts: "Felixstowe, Southampton or London Gateway",
      lastMile: "DPD, Parcelforce or DHL to your door or warehouse",
    },
    duty: {
      summary:
        "Most clothing from Pakistan can enter the UK at 0% duty under the Developing Countries Trading Scheme (DCTS), instead of the usual 12%.",
      points: [
        "Pakistan is in the DCTS Enhanced Preferences tier, which removes duty on about 92% of product lines, including most clothing, when the origin rules are met.",
        "The invoice must carry a statement on origin, and your broker or courier must claim the preference. Check the rule for your commodity code on the UK Trade Tariff.",
        "Import VAT of 20% is charged on the goods, freight and any duty. VAT-registered businesses can use postponed VAT accounting, so they report it on their VAT return instead of paying it at the border.",
      ],
      guide: EU_GUIDE,
      sources: [
        {
          label: "Preference tiers under the DCTS (GOV.UK)",
          href: "https://www.gov.uk/guidance/preference-tiers-under-the-developing-countries-trading-scheme",
        },
        { label: "UK Trade Tariff", href: "https://www.trade-tariff.service.gov.uk/" },
      ],
    },
    localRules: [
      {
        heading: "UK fibre labels",
        body: "Clothing sold in the UK needs a fibre content label using the names set by the Textile Products (Labelling and Fibre Names) Regulations 2012. We print the fibre content and care symbols on your woven or printed labels.",
      },
    ],
  },
  europe: {
    name: "Europe",
    delivery: {
      airHub: "Frankfurt (FRA), Amsterdam Schiphol (AMS) or Paris CDG",
      seaPorts: "Rotterdam, Hamburg or Antwerp",
      lastMile: "DHL, UPS or DPD to any EU address",
    },
    duty: {
      summary:
        "Qualifying clothing from Pakistan enters every EU country at 0% duty under GSP+. Import VAT is charged at each country's own rate.",
      points: [
        ...EU_GSP_POINTS,
        "Import VAT rates: Germany 19%, France 20%, Netherlands 21%, Ireland 23%, Sweden and Denmark 25%, Finland 25.5%. VAT-registered businesses reclaim it.",
      ],
      guide: EU_GUIDE,
      sources: EU_SOURCES,
    },
    localRules: [EU_EPR_RULE],
  },
  germany: {
    name: "Germany",
    delivery: {
      airHub: "Frankfurt Airport (FRA)",
      seaPorts: "Hamburg or Bremerhaven",
      lastMile: "DHL or UPS to your warehouse or studio",
    },
    duty: {
      summary: "Qualifying clothing from Pakistan enters Germany at 0% duty under the EU's GSP+ scheme.",
      points: [...EU_GSP_POINTS, euVat("Germany", "19%")],
      guide: EU_GUIDE,
      sources: EU_SOURCES,
    },
    localRules: [
      {
        heading: "German packaging law (VerpackG)",
        body: "Before you sell packaged goods in Germany, including clothing in our polybags and shipping cartons, you must register in the LUCID packaging register and join a packaging scheme. We can tell you the weight of each packaging material for your filing.",
        source: { label: "LUCID packaging register", href: "https://www.verpackungsregister.org/en/" },
      },
      EU_EPR_RULE,
    ],
  },
  france: {
    name: "France",
    delivery: {
      airHub: "Paris Charles de Gaulle (CDG)",
      seaPorts: "Le Havre or Marseille-Fos",
      lastMile: "Colissimo, DPD France or DHL",
    },
    duty: {
      summary: "Qualifying clothing from Pakistan enters France at 0% duty under the EU's GSP+ scheme.",
      points: [
        ...EU_GSP_POINTS,
        euVat(
          "France",
          "20%",
          "Since 2022, VAT-registered businesses in France declare import VAT on their VAT return (autoliquidation) instead of paying it at the border."
        ),
      ],
      guide: EU_GUIDE,
      sources: EU_SOURCES,
    },
    localRules: [
      {
        heading: "Textile recycling fee and sorting labels",
        body: "France already runs EPR for clothing: brands that sell clothing in France join Refashion, the textile eco-organisation, and pay a small fee per item. Products also need the Triman logo and sorting instructions, which we can add to your labels or packaging.",
        source: { label: "Refashion", href: "https://refashion.fr/en" },
      },
    ],
  },
  netherlands: {
    name: "the Netherlands",
    delivery: {
      airHub: "Amsterdam Schiphol (AMS)",
      seaPorts: "Rotterdam",
      lastMile: "PostNL, DHL or DPD, or straight to your 3PL",
    },
    duty: {
      summary: "Qualifying clothing from Pakistan enters the Netherlands at 0% duty under the EU's GSP+ scheme.",
      points: [
        ...EU_GSP_POINTS,
        euVat(
          "the Netherlands",
          "21%",
          "Businesses with an Article 23 licence defer import VAT to their VAT return, so they pay nothing at the border."
        ),
      ],
      guide: EU_GUIDE,
      sources: EU_SOURCES,
    },
    localRules: [
      {
        heading: "Dutch textile EPR",
        body: "Since 1 July 2023, companies that put clothing on the Dutch market must take part in the textile EPR scheme and report the garments they sell. If you import from us under your own name, that includes you.",
      },
      EU_EPR_RULE,
    ],
  },
  ireland: {
    name: "Ireland",
    delivery: {
      airHub: "Dublin Airport (DUB)",
      seaPorts: "Dublin Port or Cork",
      lastMile: "DPD Ireland, An Post or DHL",
      note: "We ship to Ireland directly, not through Great Britain. Since Brexit, goods sent through a UK warehouse can go through customs twice.",
    },
    duty: {
      summary: "Qualifying clothing from Pakistan enters Ireland at 0% duty under the EU's GSP+ scheme.",
      points: [
        ...EU_GSP_POINTS,
        euVat(
          "Ireland",
          "23%",
          "VAT-registered businesses can use postponed accounting, so they report it on their VAT return instead of paying it at the border."
        ),
      ],
      guide: EU_GUIDE,
      sources: EU_SOURCES,
    },
    localRules: [EU_EPR_RULE],
  },
  nordics: {
    name: "the Nordics",
    delivery: {
      airHub: "Stockholm (ARN), Copenhagen (CPH), Oslo (OSL) or Helsinki (HEL)",
      seaPorts: "Gothenburg, Aarhus or Oslo",
      lastMile: "PostNord, Bring or DHL",
    },
    duty: {
      summary:
        "Sweden, Denmark and Finland follow EU rules, so qualifying clothing from Pakistan pays 0% duty under GSP+. Norway is outside the EU and has its own rules.",
      points: [
        ...EU_GSP_POINTS,
        "Import VAT is 25% in Sweden and Denmark and 25.5% in Finland. VAT-registered businesses reclaim it.",
        "Norway: EU GSP+ does not apply. Norwegian Customs lists duty of 10.7% on most clothing, plus 25% VAT on the goods, freight and duty. Pakistan is in Norway's own GSP scheme, which can lower the duty for some codes, so check yours in the Norwegian customs tariff.",
      ],
      guide: EU_GUIDE,
      sources: [
        ...EU_SOURCES,
        { label: "Import of clothing (Norwegian Customs)", href: "https://www.toll.no/en/goods/clothes-and-shoes/importation-of-clothing" },
      ],
    },
    localRules: [EU_EPR_RULE],
  },
};

// ---------------------------------------------------------------------------
// US city pages
// ---------------------------------------------------------------------------

/** City pages swap the general rate line for an example on what buyers there order most */
const usCity = (delivery: LocalMarket["delivery"], name: string, dutyExample: string): LocalMarket => ({
  name,
  delivery,
  duty: { ...US_DUTY, points: [dutyExample, ...US_DUTY.points.slice(1)] },
  localRules: US_RULES,
});

export const CITY_MARKETS: Record<string, LocalMarket> = {
  "los-angeles": usCity(
    {
      airHub: "Los Angeles International (LAX)",
      seaPorts: "the Ports of Los Angeles and Long Beach",
      lastMile: "DHL, FedEx or UPS to your studio or a Southern California 3PL",
    },
    "Los Angeles",
    "For a typical LA streetwear order, a cotton fleece hoodie (HTS 6110.20.20) and a cotton T-shirt (HTS 6109.10.00) each pay 16.5% normal duty, so 26.5% with the 10% tariff. Leggings in nylon and spandex (HTS 6104.63.20) pay 28.2%, so 38.2% in total."
  ),
  "new-york": usCity(
    {
      airHub: "New York JFK",
      seaPorts: "the Port of New York and New Jersey",
      lastMile: "DHL, FedEx or UPS anywhere in the five boroughs, New Jersey or Long Island",
    },
    "New York",
    "Cotton essentials such as heavyweight tees and hoodies pay 16.5% normal duty (26.5% with the 10% tariff). Polyester sublimated soccer and basketball jerseys (HTS 6110.30.30) pay 32%, so 42% in total, so club orders cost more in duty than streetwear."
  ),
  miami: usCity(
    {
      airHub: "Miami International (MIA)",
      seaPorts: "PortMiami or Port Everglades",
      lastMile: "DHL, FedEx or UPS across South Florida",
    },
    "Miami",
    "Activewear pays more duty than cotton basics: nylon and spandex leggings (HTS 6104.63.20) pay 28.2% normal duty, or 38.2% with the 10% tariff, while sports bras (HTS 6212.10.90) pay 16.9%, or 26.9%. Pairing leggings with a bra in a set lowers the average rate."
  ),
  chicago: usCity(
    {
      airHub: "Chicago O'Hare (ORD), one of the largest air cargo hubs in the US",
      seaPorts: "a US port, then rail to Chicago",
      lastMile: "DHL, FedEx or UPS across Chicagoland",
    },
    "Chicago",
    "Polyester knit jerseys, such as hockey, soccer and basketball jerseys (HTS 6110.30.30), pay 32% normal duty, so 42% with the 10% tariff. Cotton fleece hoodies (HTS 6110.20.20) pay 16.5%, so 26.5% in total."
  ),
  texas: usCity(
    {
      airHub: "Dallas–Fort Worth (DFW) or Houston (IAH)",
      seaPorts: "the Port of Houston",
      lastMile: "DHL, FedEx or UPS to Dallas, Houston, Austin or San Antonio",
    },
    "Texas",
    "Polyester knit football and volleyball jerseys (HTS 6110.30.30) pay 32% normal duty, so 42% with the 10% tariff. Cotton tees and hoodies for gyms and brands pay 16.5%, so 26.5% in total. Football pants are classified separately, so the invoice should show a value for each piece."
  ),
};

/** Air and sea transit lines shared by every market, from the single source in BUSINESS_CONFIG */
export function transitLines(m: LocalMarket) {
  return {
    sample: `Your sample is made in ${BUSINESS_CONFIG.sampleLeadTime} and couriered to you in ${BUSINESS_CONFIG.airTransit}.`,
    air: `Air courier into ${m.delivery.airHub}: ${BUSINESS_CONFIG.airTransit} after dispatch. Best for samples and orders up to a few hundred pieces.`,
    sea: `Sea freight from Karachi to ${m.delivery.seaPorts}: about ${BUSINESS_CONFIG.seaTransit} port to port, for larger orders.`,
    bulk: `Bulk production takes ${BUSINESS_CONFIG.bulkLeadTime} after you approve the sample.`,
  };
}
