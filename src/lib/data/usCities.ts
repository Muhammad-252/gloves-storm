import type { NicheLandingConfig } from "@/components/landing/NicheLandingPage";
import { US_BUYER_FAQS } from "@/lib/data/decorationServices";

/**
 * US city and state pages, served at /manufacturers-usa/[slug]. Each page speaks to what
 * buyers in that market actually order and how goods reach them, so the pages are not
 * just the same text with a different city name. Do not claim clients in a city unless real.
 */
export interface CityPage {
  slug: string;
  city: string;
  title: string;
  description: string;
  config: Omit<NicheLandingConfig, "path" | "breadcrumbParent">;
}

export const USA_HUB = { label: "USA", href: "/manufacturers-usa" };

const remoteFaq = (city: string) => ({
  q: `We're in ${city}. How do we work with a factory in Pakistan?`,
  a: "Everything runs online. You send your designs by email or WhatsApp, we reply with a mockup and quote within 48 hours, and we share photos and videos from the production floor at each step. Your physical sample is couriered to your door before bulk production starts. You are also welcome to visit the factory in Sialkot.",
});

const STREETWEAR_SLUGS = [
  "custom-hoodies",
  "custom-oversized-t-shirts",
  "custom-sweatsuit-sets",
  "custom-flared-sweatpants",
  "custom-cargo-pants",
  "custom-baggy-denim-jeans",
  "custom-puffer-jackets",
  "custom-team-jackets",
];

export const CITY_PAGES: CityPage[] = [
  {
    slug: "los-angeles",
    city: "Los Angeles",
    title: "Clothing Manufacturer for Los Angeles Brands",
    description:
      "Custom streetwear, activewear and private label clothing for Los Angeles brands. Heavyweight hoodies, washes and puff print, MOQ 30, delivered to LA by air.",
    config: {
      eyebrow: "Los Angeles",
      serviceName: "Clothing manufacturing for Los Angeles brands",
      h1: "Clothing manufacturer for Los Angeles streetwear and activewear brands",
      intro:
        "LA is the home of US streetwear and activewear, and local cut-and-sew has become expensive and slow to book. We make heavyweight hoodies, washed tees, sweatsuits and leggings in Sialkot for LA labels, then ship them to your studio or 3PL in Southern California.",
      highlights: [
        "450–500 gsm French terry and acid washes",
        "Puff print, embroidery and custom labels",
        "Air freight into LAX, DDP on request",
        "MOQ 30 per style, ideal for drops",
      ],
      productsHeading: "What LA brands order from us",
      productSlugs: [...STREETWEAR_SLUGS, "custom-high-waist-seamless-gym-leggings", "custom-sports-bras"],
      priceSlugs: ["custom-hoodies", "custom-oversized-t-shirts", "custom-sweatsuit-sets", "custom-high-waist-seamless-gym-leggings"],
      addOns: ["3D puff print", "Acid, vintage", "Custom woven label"],
      sections: [
        {
          heading: "Built for the LA drop model",
          body:
            "Most LA brands release in small, frequent drops. Our 30-piece minimum per style lets you test a colourway, sell through and reorder, without tying up cash in thousands of units.",
          bullets: [
            "Boxy and oversized fits matched to your reference",
            "Garment dye, acid and vintage washes",
            "Woven labels, hang tags and branded poly bags",
            "Samples to your door in about 2 weeks",
          ],
        },
        {
          heading: "Getting goods to Los Angeles",
          body:
            "Samples and smaller orders fly by DHL or FedEx and clear into LAX in about 4–7 working days. Larger orders can go by air freight or by sea into the Ports of Los Angeles and Long Beach. Ask for DDP and we include duties and customs clearance in the quote.",
        },
      ],
      faqs: [
        remoteFaq("Los Angeles"),
        {
          q: "Is it cheaper than manufacturing in LA?",
          a: "Usually, yes, by a wide margin even after shipping and US duty. A 450–500 gsm heavyweight hoodie starts at $28 per piece ex-factory at 300+ pieces. Our landed cost guide shows how to compare the full cost.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Hoodies & sweatshirts", href: "/collections/hoodies-sweatshirts" },
        { label: "Acid wash & garment dye", href: "/services/acid-wash-garment-dye" },
        { label: "Landed cost guide", href: "/journal/how-to-calculate-landed-cost-clothing" },
        { label: "US import duty guide", href: "/journal/us-import-duty-on-clothing-from-pakistan" },
      ],
    },
  },
  {
    slug: "new-york",
    city: "New York",
    title: "Clothing Manufacturer for New York Brands",
    description:
      "Private label clothing, streetwear and teamwear for New York brands, schools and clubs. Low MOQ of 30, samples in 5–7 days, delivered to NYC by air.",
    config: {
      eyebrow: "New York",
      serviceName: "Clothing manufacturing for New York brands",
      h1: "Clothing manufacturer for New York brands, clubs and schools",
      intro:
        "From fashion and streetwear labels in Manhattan and Brooklyn to youth soccer clubs and school teams across the boroughs, New York buyers need quality and speed. We make private label apparel and team uniforms in Sialkot and deliver to your door in the New York area.",
      highlights: [
        "Private label streetwear and essentials",
        "Sublimated team uniforms with names and numbers",
        "Air freight into JFK, DDP on request",
        "MOQ 30 per style",
      ],
      productsHeading: "Popular with New York buyers",
      productSlugs: [
        "custom-hoodies",
        "custom-heavyweight-t-shirts",
        "custom-sweatsuit-sets",
        "custom-team-jackets",
        "custom-puffer-jackets",
        "custom-soccer-kits",
        "custom-basketball-uniforms",
        "custom-embroidered-caps",
      ],
      priceSlugs: ["custom-hoodies", "custom-heavyweight-t-shirts", "custom-soccer-kits", "custom-basketball-uniforms"],
      sections: [
        {
          heading: "Fashion labels and essentials",
          body:
            "New York brands often build around premium essentials: heavyweight tees, hoodies, sweatsuits and outerwear with clean branding. We match your fabric weight, fit and colour, and finish with your labels so goods are ready for your store or online shop.",
        },
        {
          heading: "Clubs, leagues and schools",
          body:
            "Youth soccer, basketball and baseball programs across the city order sublimated uniforms with every player's name and number included. Tell us your season start date and we plan around it.",
          bullets: [
            "Soccer kits from $17.22 per set",
            "Basketball uniforms from $18.86 per set",
            "Warm-ups, jackets and team caps",
          ],
        },
        {
          heading: "Getting goods to New York",
          body:
            "Courier shipments by DHL or FedEx clear into JFK and arrive in about 4–7 working days. For bigger orders we quote air freight or sea freight into the Port of New York and New Jersey, with DDP available.",
        },
      ],
      faqs: [remoteFaq("New York"), ...US_BUYER_FAQS],
      related: [
        { label: "Team uniforms", href: "/sports" },
        { label: "Private label clothing guide", href: "/journal/private-label-clothing-manufacturer-guide" },
        { label: "US import duty guide", href: "/journal/us-import-duty-on-clothing-from-pakistan" },
      ],
    },
  },
  {
    slug: "miami",
    city: "Miami",
    title: "Clothing Manufacturer for Miami Brands & Teams",
    description:
      "Custom activewear, lightweight streetwear and soccer uniforms for Miami and South Florida brands, gyms and clubs. MOQ 30, delivered to Miami by air.",
    config: {
      eyebrow: "Miami",
      serviceName: "Clothing manufacturing for Miami brands",
      h1: "Clothing manufacturer for Miami activewear brands, gyms and clubs",
      intro:
        "Miami's warm climate drives demand for lightweight activewear, gym wear and breathable tees, and South Florida has one of the busiest youth soccer scenes in the country. We make all of it in Sialkot and ship it to Miami and the rest of South Florida.",
      highlights: [
        "Lightweight, quick-dry activewear fabrics",
        "Leggings, sports bras and gym sets",
        "Sublimated soccer kits for clubs",
        "Air freight into MIA, DDP on request",
      ],
      productsHeading: "What Miami buyers order",
      productSlugs: [
        "custom-high-waist-seamless-gym-leggings",
        "custom-sports-bras",
        "custom-womens-gym-coord-set-manufacturer",
        "custom-mens-training-shorts-manufacturer",
        "custom-oversized-t-shirts",
        "custom-fleece-mesh-shorts",
        "custom-soccer-kits",
        "custom-soccer-jerseys",
      ],
      priceSlugs: ["custom-high-waist-seamless-gym-leggings", "custom-sports-bras", "custom-mens-training-shorts-manufacturer", "custom-soccer-kits"],
      sections: [
        {
          heading: "Made for the heat",
          body:
            "For Miami we lean on lightweight, breathable fabrics: poly/spandex for gym wear, mesh for shorts and soccer kits, and lighter cotton for tees. Designs are sublimated or printed so they stay bright in strong sun.",
          bullets: [
            "Gym and studio sets dyed to match",
            "Mesh shorts and lightweight tees",
            "Soccer kits for South Florida clubs",
          ],
        },
        {
          heading: "Getting goods to Miami",
          body:
            "Courier shipments clear into Miami International Airport in about 4–7 working days. Larger orders can go by air freight or sea freight into PortMiami or Port Everglades, with DDP available.",
        },
      ],
      faqs: [remoteFaq("Miami"), ...US_BUYER_FAQS],
      related: [
        { label: "Leggings & activewear", href: "/collections/leggings-activewear" },
        { label: "Soccer uniforms", href: "/sports/soccer-uniforms" },
        { label: "US import duty guide", href: "/journal/us-import-duty-on-clothing-from-pakistan" },
      ],
    },
  },
  {
    slug: "chicago",
    city: "Chicago",
    title: "Uniform & Apparel Manufacturer for Chicago",
    description:
      "Custom team uniforms, hockey jerseys, warm outerwear and streetwear for Chicago clubs, schools and brands. MOQ 30, delivered to Chicago via O'Hare.",
    config: {
      eyebrow: "Chicago",
      serviceName: "Uniform and apparel manufacturing for Chicago",
      h1: "Team uniform and apparel manufacturer for Chicago",
      intro:
        "Chicago is a sports city with long, cold winters. Clubs and schools need uniforms for every season, and brands need hoodies, fleece and outerwear that sell from October to April. We make both in Sialkot and ship to Chicagoland.",
      highlights: [
        "Hockey, baseball, basketball and soccer uniforms",
        "Heavyweight fleece and puffer jackets",
        "Team warm-ups and quarter-zips",
        "Air freight via O'Hare, DDP on request",
      ],
      productsHeading: "What Chicago buyers order",
      productSlugs: [
        "custom-ice-hockey-jerseys",
        "custom-baseball-uniforms",
        "custom-basketball-uniforms",
        "custom-soccer-kits",
        "custom-quarter-zip-tops",
        "custom-hoodies",
        "custom-puffer-jackets",
        "custom-beanies",
      ],
      priceSlugs: ["custom-ice-hockey-jerseys", "custom-baseball-uniforms", "custom-quarter-zip-tops", "custom-puffer-jackets", "custom-beanies"],
      sections: [
        {
          heading: "Uniforms for every season",
          body:
            "Hockey in winter, baseball and softball in spring, soccer in fall, and basketball all year. Many programs order several sports from us so colours and crests stay consistent across teams.",
        },
        {
          heading: "Gear for cold weather",
          body:
            "Brands and teams in Chicago sell a lot of warm gear: 400–500 gsm hoodies, quarter-zips, puffers and beanies. We make them in your colours with embroidered or patched branding.",
        },
        {
          heading: "Getting goods to Chicago",
          body:
            "O'Hare is one of the largest air cargo hubs in the US. Courier shipments arrive in about 4–7 working days, and we quote air freight and DDP for larger orders.",
        },
      ],
      faqs: [remoteFaq("Chicago"), ...US_BUYER_FAQS],
      related: [
        { label: "Ice hockey jerseys", href: "/sports/ice-hockey-jerseys" },
        { label: "Baseball uniforms", href: "/sports/baseball-uniforms" },
        { label: "Jackets & outerwear", href: "/collections/jackets-outerwear" },
      ],
    },
  },
  {
    slug: "texas",
    city: "Texas",
    title: "Uniform & Apparel Manufacturer for Texas",
    description:
      "Custom football uniforms, team gear, gym wear and streetwear for Texas schools, clubs and brands in Dallas, Houston, Austin and San Antonio. MOQ 30.",
    config: {
      eyebrow: "Texas",
      serviceName: "Uniform and apparel manufacturing for Texas",
      h1: "Uniform and apparel manufacturer for Texas teams and brands",
      intro:
        "Football is close to a religion in Texas, and the state's growing cities are full of gyms, clubs and young clothing brands. We make football uniforms, team gear, gym wear and streetwear in Sialkot for buyers in Dallas–Fort Worth, Houston, Austin and San Antonio.",
      highlights: [
        "Football jerseys from $20.50, pants from $23.78",
        "7v7 and flag football uniforms",
        "Gym wear and streetwear for Texas brands",
        "Air freight into DFW or IAH, DDP on request",
      ],
      productsHeading: "What Texas buyers order",
      productSlugs: [
        "custom-american-football-uniforms",
        "custom-football-pants",
        "custom-baseball-uniforms",
        "custom-volleyball-uniforms",
        "custom-compression-base-layer-top-manufacturer",
        "custom-mens-stringer-tank-top-manufacturer",
        "custom-hoodies",
        "custom-heavyweight-t-shirts",
      ],
      priceSlugs: ["custom-american-football-uniforms", "custom-football-pants", "custom-baseball-uniforms", "custom-volleyball-uniforms"],
      sections: [
        {
          heading: "Football programs and 7v7 teams",
          body:
            "Texas high school programs, youth leagues and 7v7 teams order game jerseys, practice jerseys and pants in school colours. Choose sublimated designs or tackle twill numbers for the classic look.",
        },
        {
          heading: "Gyms and brands",
          body:
            "Texas cities have a fast-growing fitness and streetwear scene. We make stringers, compression tops, joggers, hoodies and heavyweight tees with your branding for gyms and brands across the state.",
        },
        {
          heading: "Getting goods to Texas",
          body:
            "Courier shipments clear into Dallas–Fort Worth or Houston in about 4–7 working days. For larger orders we quote air freight or sea freight into the Port of Houston, with DDP available.",
        },
      ],
      faqs: [remoteFaq("Texas"), ...US_BUYER_FAQS],
      related: [
        { label: "American football uniforms", href: "/sports/american-football-uniforms" },
        { label: "Volleyball uniforms", href: "/sports/volleyball-uniforms" },
        { label: "Leggings & activewear", href: "/collections/leggings-activewear" },
      ],
    },
  },
];

export function getCityPage(slug: string) {
  return CITY_PAGES.find((c) => c.slug === slug);
}
