import type { NicheLandingConfig } from "@/components/landing/NicheLandingPage";
import { US_BUYER_FAQS } from "@/lib/data/decorationServices";

/**
 * Product types for the Products mega menu and the /collections pages.
 *
 * These group the EXISTING product pages (/products/[category]/[product]) by garment type,
 * the way buyers shop. They never change a product URL: a product keeps its category in the
 * URL and is only listed here by slug. A product can appear in more than one type.
 */
export interface ProductType {
  id: string;
  name: string;
  /** One line under the name in the menu */
  blurb: string;
  /** Where "View all" goes: a /collections page or an existing hub page */
  href: string;
  icon: "hoodie" | "shirt" | "set" | "jacket" | "pants" | "leggings" | "fight" | "team" | "cap" | "factory";
  productSlugs: string[];
  /** Present for types that get their own /collections/[id] page */
  page?: {
    title: string;
    description: string;
    config: Omit<NicheLandingConfig, "path" | "breadcrumbParent" | "productSlugs">;
  };
}

export const COLLECTIONS_HUB = { label: "Products", href: "/products" };

export const PRODUCT_TYPES: ProductType[] = [
  {
    id: "hoodies-sweatshirts",
    name: "Hoodies & Sweatshirts",
    blurb: "Heavyweight hoodies, zip-ups, crewnecks and knitwear",
    href: "/collections/hoodies-sweatshirts",
    icon: "hoodie",
    productSlugs: [
      "custom-hoodies",
      "custom-zip-up-hoodies",
      "custom-sweatshirts",
      "custom-lightweight-gym-hoodie-manufacturer",
      "custom-jacquard-knit-sweaters",
      "custom-puff-printed-apparel",
    ],
    page: {
      title: "Custom Hoodies & Sweatshirts Manufacturer",
      description:
        "Custom heavyweight hoodies, zip-ups and crewneck sweatshirts for US clothing brands. 350–500 gsm fleece and French terry, MOQ 30, samples in 5–7 days.",
      config: {
        eyebrow: "Hoodies & sweatshirts",
        serviceName: "Custom hoodie and sweatshirt manufacturing",
        h1: "Custom hoodies and sweatshirts for clothing brands",
        intro:
          "Hoodies are the backbone of most streetwear and merch lines. We cut and sew heavyweight hoodies, zip-ups and crewnecks in Sialkot to your fit, fabric and colour, then print, embroider or wash them and ship them finished to your US warehouse.",
        highlights: [
          "350–500 gsm cotton fleece and French terry",
          "Boxy, oversized or regular fits",
          "One print or embroidery included",
          "MOQ 30 per style, sizes can be mixed",
        ],
        productsHeading: "Hoodies and sweatshirts we make",
        priceSlugs: ["custom-hoodies", "custom-zip-up-hoodies", "custom-sweatshirts", "custom-jacquard-knit-sweaters"],
        addOns: ["3D puff print", "Embroidery", "Acid, vintage"],
        sections: [
          {
            heading: "Fabric and fit",
            body:
              "Choose the weight and hand-feel that suits your brand: 350–400 gsm brushed fleece for everyday hoodies, or 450–500 gsm French terry for a premium, structured streetwear look. We match your fit from a reference garment or your tech pack.",
            bullets: [
              "Pullover, zip-up and half-zip styles",
              "Double-layer hoods, no-drawcord hoods, kangaroo or side-seam pockets",
              "Dropped shoulders, cropped and boxy cuts",
              "Custom-dyed colours from Pantone",
            ],
          },
          {
            heading: "Decoration",
            body:
              "Most hoodies are finished with screen print, 3D puff print, embroidery or chenille patches. We can also acid wash or garment dye them for a vintage look before decoration.",
          },
        ],
        faqs: [
          {
            q: "How much does a custom heavyweight hoodie cost?",
            a: "A 450–500 gsm French terry hoodie is $35 for 30–99 pieces, $29.75 for 100–299 and $28 for 300+, with one print or embroidery included.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Puff printing", href: "/services/puff-printing" },
          { label: "How much does it cost to make a hoodie?", href: "/journal/how-much-does-it-cost-to-make-a-hoodie" },
          { label: "450 gsm French terry guide", href: "/journal/mastering-450-gsm-french-terry-luxury-streetwear-guide" },
          { label: "Tracksuits & sets", href: "/collections/tracksuits-sets" },
        ],
      },
    },
  },
  {
    id: "t-shirts-tops",
    name: "T-Shirts & Tops",
    blurb: "Heavyweight and oversized tees, polos, tanks and training tops",
    href: "/collections/t-shirts-tops",
    icon: "shirt",
    productSlugs: [
      "custom-heavyweight-t-shirts",
      "custom-oversized-t-shirts",
      "custom-long-sleeve-shirts",
      "custom-polo-shirts",
      "custom-sports-polo-shirt-manufacturer",
      "custom-sublimated-polo-shirts",
      "custom-quarter-zip-tops",
      "custom-long-sleeve-training-top-manufacturer",
      "custom-compression-base-layer-top-manufacturer",
      "custom-mens-stringer-tank-top-manufacturer",
      "custom-mens-gym-training-vest-manufacturer",
      "custom-womens-sports-tank-top-manufacturer",
      "custom-womens-gym-crop-top-manufacturer",
      "custom-screen-printed-apparel",
      "custom-dtf-printed-apparel",
    ],
    page: {
      title: "Custom T-Shirts, Polos & Tops Manufacturer",
      description:
        "Custom heavyweight, oversized and boxy T-shirts, polos and gym tops for US brands. Combed cotton 220–300 gsm, from $10.85 per tee, MOQ 30.",
      config: {
        eyebrow: "T-shirts & tops",
        serviceName: "Custom T-shirt and top manufacturing",
        h1: "Custom T-shirts, polos and tops made to your spec",
        intro:
          "From 220 gsm everyday tees to 300 gsm boxy streetwear cuts, polos and gym tanks, we make tops for clothing brands, gyms and teams across the US, with your print, labels and packaging.",
        highlights: [
          "Heavyweight tees from $10.85",
          "220–300 gsm combed cotton",
          "Polos, long sleeves, tanks and crop tops",
          "MOQ 30 per style",
        ],
        productsHeading: "Tops we make",
        priceSlugs: ["custom-heavyweight-t-shirts", "custom-oversized-t-shirts", "custom-polo-shirts", "custom-mens-stringer-tank-top-manufacturer", "custom-quarter-zip-tops"],
        addOns: ["Screen print", "DTF print", "Embroidery"],
        sections: [
          {
            heading: "Cuts and fabrics",
            body:
              "We make regular, oversized and boxy cuts with dropped shoulders, thick ribbed collars and custom lengths. Fabrics include combed cotton jersey, cotton piqué for polos, and poly/spandex for performance tops.",
            bullets: [
              "Short and long sleeve tees",
              "Cotton piqué and performance polos",
              "Stringers, tanks and crop tops",
              "Quarter-zips and compression tops",
            ],
          },
        ],
        faqs: [
          {
            q: "How much does a custom heavyweight T-shirt cost?",
            a: "A 220–260 gsm heavyweight tee is $15.50 for 30–99 pieces, $13.18 for 100–299 and $10.85 for 300+, with one print included. Oversized 280–300 gsm boxy tees start at $17.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Screen printing", href: "/services/custom-screen-printing" },
          { label: "DTF printing", href: "/services/dtf-printing" },
          { label: "Hoodies & sweatshirts", href: "/collections/hoodies-sweatshirts" },
        ],
      },
    },
  },
  {
    id: "tracksuits-sets",
    name: "Tracksuits & Sets",
    blurb: "Sweatsuits, tracksuits, warm-up suits and gym sets",
    href: "/collections/tracksuits-sets",
    icon: "set",
    productSlugs: [
      "custom-sweatsuit-sets",
      "custom-tracksuits",
      "custom-warm-up-suits",
      "custom-mens-gym-set-manufacturer",
      "custom-womens-gym-coord-set-manufacturer",
      "custom-athletic-track-pants",
    ],
    page: {
      title: "Custom Tracksuits & Sweatsuit Sets",
      description:
        "Custom matching sweatsuits, team tracksuits, warm-up suits and gym sets for US brands and teams. Fleece or tricot, embroidered crests, MOQ 30 sets.",
      config: {
        eyebrow: "Tracksuits & sets",
        serviceName: "Custom tracksuit and set manufacturing",
        h1: "Custom tracksuits, sweatsuits and matching sets",
        intro:
          "Matching sets sell well for streetwear brands and look sharp on teams. We make fleece sweatsuits, poly tricot tracksuits, warm-up suits and gym co-ord sets, matched in colour and finished with your branding.",
        highlights: [
          "Fleece sweatsuit sets from $40.60",
          "Team tracksuits from $31.98",
          "Top and bottom dyed together for an exact match",
          "MOQ 30 sets per style",
        ],
        productsHeading: "Sets we make",
        priceSlugs: ["custom-sweatsuit-sets", "custom-tracksuits"],
        addOns: ["Embroidery", "3D puff print", "Screen print"],
        sections: [
          {
            heading: "Streetwear sets and team tracksuits",
            body:
              "Streetwear sets pair a heavyweight hoodie with matching sweatpants or flared joggers in 400 gsm fleece. Team tracksuits use poly tricot or sublimated fabric with an embroidered crest and zip pockets.",
            bullets: [
              "Hoodie and jogger sets",
              "Full-zip track jackets and pants",
              "Warm-up suits for teams",
              "Women's gym co-ord sets",
            ],
          },
        ],
        faqs: [
          {
            q: "How much does a custom sweatsuit set cost?",
            a: "A 400 gsm fleece hoodie and pants set is $58 for 30–99 sets, $49.30 for 100–299 and $40.60 for 300+. Team tracksuits are $39, $35.10 and $31.98.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Hoodies & sweatshirts", href: "/collections/hoodies-sweatshirts" },
          { label: "Pants & shorts", href: "/collections/pants-shorts" },
          { label: "Team uniforms", href: "/sports" },
        ],
      },
    },
  },
  {
    id: "jackets-outerwear",
    name: "Jackets & Outerwear",
    blurb: "Varsity, puffer, bomber, denim, leather and training jackets",
    href: "/collections/jackets-outerwear",
    icon: "jacket",
    productSlugs: [
      "custom-team-jackets",
      "custom-puffer-jackets",
      "custom-bomber-jackets",
      "custom-windbreaker-jackets",
      "custom-denim-jackets",
      "custom-leather-jackets",
      "custom-full-zip-training-jacket-manufacturer",
      "custom-running-jacket-manufacturer",
      "custom-womens-sports-jacket-manufacturer",
    ],
    page: {
      title: "Custom Jackets: Varsity, Puffer & Bomber",
      description:
        "Custom varsity, puffer, bomber, denim, leather and windbreaker jackets for US brands and teams. Lined, custom trims and patches, MOQ 30 pieces.",
      config: {
        eyebrow: "Jackets & outerwear",
        serviceName: "Custom jacket manufacturing",
        h1: "Custom jackets and outerwear for brands and teams",
        intro:
          "Jackets carry a brand through fall and winter and sell at higher prices. We make varsity, puffer, bomber, denim, leather and nylon jackets with your linings, trims, zips and patches.",
        highlights: [
          "Varsity jackets with chenille patches",
          "Puffers with custom quilting",
          "Denim, leather and nylon shells",
          "MOQ 30 per style",
        ],
        productsHeading: "Jackets we make",
        priceSlugs: ["custom-team-jackets", "custom-puffer-jackets", "custom-windbreaker-jackets", "custom-denim-jackets", "custom-leather-jackets"],
        addOns: ["Chenille patch", "Embroidery", "Rubber / PVC patch"],
        sections: [
          {
            heading: "Built with custom trims",
            body:
              "Outerwear is where details show: branded zip pullers, snaps, woven lining labels, rib trims in your colours and printed linings. We source and make these to your spec.",
            bullets: [
              "Wool and PU or leather varsity jackets",
              "Nylon puffers and windbreakers",
              "12–14 oz denim jackets with washes",
              "Sheep and cow nappa leather jackets",
            ],
          },
        ],
        faqs: [
          {
            q: "How long do custom jackets take?",
            a: "Most jackets take 4–6 weeks of production after you approve the sample, because of the extra trims and lining.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Chenille & tackle twill", href: "/services/chenille-tackle-twill" },
          { label: "Custom patches", href: "/services/custom-patches" },
          { label: "Hoodies & sweatshirts", href: "/collections/hoodies-sweatshirts" },
        ],
      },
    },
  },
  {
    id: "pants-shorts",
    name: "Pants & Shorts",
    blurb: "Sweatpants, cargos, denim, joggers and shorts",
    href: "/collections/pants-shorts",
    icon: "pants",
    productSlugs: [
      "custom-sweatpants",
      "custom-flared-sweatpants",
      "custom-cargo-pants",
      "custom-baggy-denim-jeans",
      "custom-athletic-track-pants",
      "custom-lightweight-gym-joggers-manufacturer",
      "custom-fleece-mesh-shorts",
      "custom-sports-shorts",
      "custom-mens-training-shorts-manufacturer",
    ],
    page: {
      title: "Custom Sweatpants, Cargos, Jeans & Shorts",
      description:
        "Custom sweatpants, flared joggers, cargo pants, baggy jeans and shorts for US streetwear and gym brands. From $9.02 per pair of shorts, MOQ 30.",
      config: {
        eyebrow: "Pants & shorts",
        serviceName: "Custom pants and shorts manufacturing",
        h1: "Custom sweatpants, cargos, jeans and shorts",
        intro:
          "We make the bottoms that complete a streetwear or gym collection: fleece sweatpants and flared joggers, cargo pants, baggy denim, track pants and shorts, cut to your fit and finished with your branding.",
        highlights: [
          "Sweatpants and joggers from $18.55",
          "Flared and stacked cuts",
          "Cargo pants and 12–14 oz baggy denim",
          "MOQ 30 per style",
        ],
        productsHeading: "Pants and shorts we make",
        priceSlugs: ["custom-sweatpants", "custom-flared-sweatpants", "custom-cargo-pants", "custom-baggy-denim-jeans", "custom-fleece-mesh-shorts", "custom-mens-training-shorts-manufacturer"],
        addOns: ["Screen print", "Embroidery", "Acid, vintage"],
        sections: [
          {
            heading: "Fits that sell",
            body:
              "Straight, tapered, flared and stacked legs, elastic or drawcord waists, and side, back or cargo pockets. Send a reference garment and we match the fit.",
          },
        ],
        faqs: [
          {
            q: "Can you make flared sweatpants to match our hoodies?",
            a: "Yes. We cut flared or stacked sweatpants from the same fleece as your hoodies and dye them together so the colours match.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Tracksuits & sets", href: "/collections/tracksuits-sets" },
          { label: "Acid wash & garment dye", href: "/services/acid-wash-garment-dye" },
        ],
      },
    },
  },
  {
    id: "leggings-activewear",
    name: "Leggings & Activewear",
    blurb: "Leggings, yoga pants, sports bras, biker shorts and gym wear",
    href: "/collections/leggings-activewear",
    icon: "leggings",
    productSlugs: [
      "custom-high-waist-seamless-gym-leggings",
      "custom-capri-leggings-manufacturer",
      "custom-flare-yoga-pants-manufacturer",
      "custom-printed-yoga-pants-manufacturer",
      "custom-high-waist-biker-shorts-manufacturer",
      "custom-cycling-shorts-manufacturer",
      "custom-sports-bras",
      "custom-womens-gym-crop-top-manufacturer",
      "custom-womens-sports-tank-top-manufacturer",
      "custom-womens-gym-coord-set-manufacturer",
      "custom-sports-hijab-manufacturer",
    ],
    page: {
      title: "Custom Leggings & Activewear Manufacturer",
      description:
        "Custom squat-proof leggings, yoga pants, sports bras and biker shorts for US activewear brands and gyms. Nylon/spandex, from $13.94, MOQ 30.",
      config: {
        eyebrow: "Leggings & activewear",
        serviceName: "Custom leggings and activewear manufacturing",
        h1: "Custom leggings and activewear for fitness brands",
        intro:
          "We make squat-proof leggings, yoga pants, sports bras, biker shorts and matching sets for activewear brands, gyms and studios across the US, in nylon/spandex fabrics that hold their shape.",
        highlights: [
          "Leggings from $13.94",
          "Sports bras from $10.66",
          "High-waist, squat-proof nylon/spandex",
          "MOQ 30 per style",
        ],
        productsHeading: "Activewear we make",
        priceSlugs: ["custom-high-waist-seamless-gym-leggings", "custom-sports-bras", "custom-mens-training-shorts-manufacturer"],
        addOns: ["Screen print", "Custom woven label"],
        sections: [
          {
            heading: "Fabric that passes the squat test",
            body:
              "Our leggings use dense nylon/spandex with four-way stretch, so they stay opaque when stretched. Waistbands are high and wide, with optional phone pockets.",
            bullets: [
              "Full length, 7/8, capri and flare",
              "Biker and cycling shorts",
              "Removable bra pads",
              "Matching sets dyed together",
            ],
          },
        ],
        faqs: [
          {
            q: "Are your leggings squat-proof?",
            a: "Yes. We use dense nylon/spandex fabric and check every sample for see-through when stretched before bulk production.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Private label activewear guide", href: "/journal/private-label-activewear-manufacturer-guide" },
          { label: "Gym wear guide", href: "/journal/custom-gym-wear-manufacturer-guide" },
          { label: "Gym & fitness wear", href: "/products/gym-fitness-wear" },
        ],
      },
    },
  },
  {
    id: "fightwear",
    name: "Fightwear",
    blurb: "MMA shorts, rash guards, Muay Thai and boxing trunks",
    href: "/fightwear-manufacturer",
    icon: "fight",
    productSlugs: [
      "custom-mma-fight-shorts",
      "custom-rash-guard-manufacturer",
      "custom-muay-thai-shorts",
      "custom-boxing-trunks",
      "custom-grappling-shorts",
    ],
  },
  {
    id: "team-uniforms",
    name: "Team Uniforms",
    blurb: "Soccer, football, basketball, baseball and more",
    href: "/sports",
    icon: "team",
    productSlugs: [
      "custom-soccer-kits",
      "custom-soccer-jerseys",
      "custom-goalkeeper-kits",
      "custom-american-football-uniforms",
      "custom-football-pants",
      "custom-basketball-uniforms",
      "custom-reversible-basketball-uniforms",
      "custom-baseball-uniforms",
      "custom-baseball-pants",
      "custom-volleyball-uniforms",
      "custom-ice-hockey-jerseys",
      "custom-rugby-kits",
      "custom-rugby-shorts",
      "custom-cricket-uniforms",
      "custom-lacrosse-uniforms",
      "custom-cheerleading-uniforms",
      "custom-netball-uniforms",
      "custom-training-jerseys",
      "custom-training-wear",
      "custom-training-bibs",
      "private-label-teamwear",
    ],
  },
  {
    id: "accessories",
    name: "Accessories",
    blurb: "Caps, beanies, socks, bags and headbands",
    href: "/collections/accessories",
    icon: "cap",
    productSlugs: [
      "custom-embroidered-caps",
      "custom-beanies",
      "custom-sports-socks",
      "custom-gym-bag-manufacturer",
      "custom-sports-headband-wristband-set-manufacturer",
    ],
    page: {
      title: "Custom Caps, Beanies, Socks & Bags",
      description:
        "Custom embroidered caps, beanies, sports socks, gym bags and headbands for US brands, teams and gyms. Caps from $7.70, socks from $3.69, MOQ 30.",
      config: {
        eyebrow: "Accessories",
        serviceName: "Custom accessories manufacturing",
        h1: "Custom caps, beanies, socks and bags",
        intro:
          "Accessories are easy add-ons that raise your average order. We make embroidered caps, beanies, knitted-logo socks, gym bags and headbands to match your apparel.",
        highlights: [
          "Embroidered caps from $7.70",
          "Beanies from $6.30",
          "Socks with knitted logo from $3.69 a pair",
          "MOQ 30 per style",
        ],
        productsHeading: "Accessories we make",
        priceSlugs: ["custom-embroidered-caps", "custom-beanies", "custom-sports-socks"],
        addOns: ["Embroidery", "3D puff print", "Rubber / PVC patch"],
        sections: [
          {
            heading: "Match your collection",
            body:
              "We dye and decorate accessories to match your apparel colours. Caps can carry flat or 3D puff embroidery or a rubber patch, and beanies can have a woven label, patch or embroidery.",
          },
        ],
        faqs: [
          {
            q: "What is the minimum for custom caps or beanies?",
            a: "30 pieces per design. Different colours of the same design can be quoted together.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Embroidery", href: "/services/custom-embroidery" },
          { label: "Custom patches", href: "/services/custom-patches" },
        ],
      },
    },
  },
  {
    id: "blank-apparel",
    name: "Blank Apparel",
    blurb: "Plain tees, hoodies, sweats and polos made to order",
    href: "/collections/blank-apparel",
    icon: "shirt",
    productSlugs: [
      "custom-heavyweight-t-shirts",
      "custom-oversized-t-shirts",
      "custom-long-sleeve-shirts",
      "custom-polo-shirts",
      "custom-hoodies",
      "custom-zip-up-hoodies",
      "custom-sweatshirts",
      "custom-sweatpants",
      "custom-sweatsuit-sets",
      "custom-fleece-mesh-shorts",
    ],
    page: {
      title: "Blank Apparel Manufacturer: Plain Tees, Hoodies & Sweats",
      description:
        "Blank T-shirts, hoodies, sweatshirts and sweatpants made to order in your fabric weight, fit and colour. Your own neck labels, MOQ 30 per style.",
      config: {
        eyebrow: "Blank apparel",
        serviceName: "Blank apparel manufacturing",
        h1: "Blank apparel made to your spec",
        intro:
          "Stock blanks all look the same. We cut and sew plain garments to order in Sialkot, so your blanks have the fabric weight, fit and colour you choose, with your own neck label instead of someone else's. Print or embroider them yourself, or add decoration here.",
        highlights: [
          "Your fabric weight, fit and colour",
          "Your own woven neck label",
          "MOQ 30 per style, sizes can be mixed",
          "Samples in 5–7 days",
        ],
        productsHeading: "Garments we make blank",
        priceSlugs: [],
        addOns: ["Custom woven label"],
        sections: [
          {
            heading: "Why made-to-order blanks",
            body:
              "Off-the-shelf blanks limit you to the colours and fits a wholesaler stocks. Made-to-order blanks let you set the fabric, GSM, fit and colour, so your products feel different from everyone else's that print on the same stock blank.",
            bullets: [
              "Heavyweight jersey for tees and 350–500 gsm fleece for hoodies and sweats",
              "Boxy, oversized or regular fits, or copied from your reference garment",
              "Dyed to your Pantone colour",
              "Your woven neck label, care label and packaging",
            ],
          },
          {
            heading: "Pricing for blanks",
            body:
              "Our price list shows decorated prices, which include one print or embroidery. Blank garments are quoted on request, based on fabric, fit and quantity. Send us the styles and quantities you need and we reply with a quote.",
          },
          {
            heading: "Decorate them later or here",
            body:
              "Order blanks to print in your own shop, or have us add screen printing, embroidery or DTF printing before they ship.",
          },
        ],
        faqs: [
          {
            q: "Do you sell blank garments with no print?",
            a: "Yes. We make plain garments to order in your fabric, fit and colour. They are quoted on request.",
          },
          {
            q: "What is the minimum order for blanks?",
            a: "30 pieces per style, and sizes can be mixed within those 30.",
          },
          {
            q: "Can blanks have our own neck label?",
            a: "Yes. We sew in your woven neck label and care label, so the garments carry your brand, not ours.",
          },
          ...US_BUYER_FAQS,
        ],
        related: [
          { label: "Private label clothing", href: "/products/custom-manufacturing-private-label/private-label-clothing-manufacturing" },
          { label: "Custom labels & packaging", href: "/services/custom-labels-packaging" },
          { label: "Hoodies & sweatshirts", href: "/collections/hoodies-sweatshirts" },
          { label: "Price list", href: "/pricing" },
        ],
      },
    },
  },
  {
    id: "custom-services",
    name: "Printing & Private Label",
    blurb: "Printing, embroidery, labels, packaging and development",
    href: "/services",
    icon: "factory",
    productSlugs: [
      "private-label-clothing-manufacturing",
      "oem-clothing-manufacturing",
      "oem-sportswear-manufacturing",
      "private-label-sportswear-manufacturing",
      "private-label-streetwear",
      "custom-product-development",
      "tech-pack-manufacturing",
      "custom-screen-printed-apparel",
      "custom-puff-printed-apparel",
      "custom-dtf-printed-apparel",
      "custom-sublimation-apparel",
      "custom-embroidery-manufacturing",
      "custom-labels-and-hang-tags",
      "custom-packaging-manufacturing",
    ],
  },
];

export const COLLECTION_PAGES = PRODUCT_TYPES.filter((t) => t.page);

export function getCollection(slug: string) {
  return COLLECTION_PAGES.find((t) => t.id === slug);
}
