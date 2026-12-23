import type { NicheLandingConfig } from "@/components/landing/NicheLandingPage";
import { BUSINESS_CONFIG } from "@/lib/business";

/**
 * Printing, embroidery and finishing service pages, served at /services/[slug].
 * Written for US brands, teams and online sellers. Prices come from DECORATION_ADD_ONS
 * in priceList.ts, so keep claims here in line with that list.
 */
export interface DecorationService {
  slug: string;
  /** Page title before the " | Gloves Storm" suffix, 45 characters or less */
  title: string;
  /** Meta description, about 150 characters */
  description: string;
  /** One line for the services hub card */
  summary: string;
  config: Omit<NicheLandingConfig, "path" | "breadcrumbParent">;
}

export const SERVICES_HUB = { label: "Printing & embroidery", href: "/services" };

const US_SHIPPING_FAQ = {
  q: "Do you ship to the USA, and how long does it take?",
  a: `Yes, most of our orders go to US brands. Samples reach the US in about ${BUSINESS_CONFIG.airTransit} by DHL or FedEx. Bulk orders ship by express courier or air freight, and we can quote door-to-door DDP delivery so duties and customs are handled before the boxes reach you.`,
};

/** Questions US buyers ask on every decoration order. Facts match ORDER_TERMS in priceList.ts. */
export const US_BUYER_FAQS = [
  US_SHIPPING_FAQ,
  {
    q: "Will I pay import duty when the order arrives in the US?",
    a: "Yes, clothing imported into the US pays duty. The rate depends on the fabric: cotton knits such as hoodies and tees pay around 16–17%, while polyester and nylon knits such as jerseys and leggings pay more, plus a 10% tariff on goods from Pakistan (as of December 2026). If you would rather not deal with customs, ask for a DDP quote and we include duties and clearance in the price. Our US import duty guide has the details.",
  },
  {
    q: "How do I pay, and what are your payment terms?",
    a: "We invoice in US dollars. Bulk orders are 50% in advance to start production and 50% before dispatch, by bank wire transfer. Samples are paid in full before we make them.",
  },
  {
    q: "How much does a sample cost, and do I get it back on bulk?",
    a: "Samples are priced all-in, covering pattern, fabric, decoration, making and express courier to the US, from $50 depending on the garment. The sample fee is credited against your first bulk order.",
  },
  {
    q: "How fast will I get a quote and a mockup?",
    a: "Send your logo or design with the garments and quantities you have in mind, and we reply with a free digital mockup and quote within 48 hours.",
  },
  {
    q: "Do you use US sizing?",
    a: "Yes. We work to standard US sizes from XS to 3XL, or to your own size chart if you have one. Sizes 4XL and above add 10% to the garment price.",
  },
  {
    q: "Will you keep my designs private?",
    a: "Yes. Your artwork and tech packs are only used for your orders, and we are happy to sign an NDA before you share new designs.",
  },
];

const SHARED_RELATED_US = [
  { label: "Manufacturing for US brands", href: "/manufacturers-usa" },
  { label: "US import duty on clothing from Pakistan", href: "/journal/us-import-duty-on-clothing-from-pakistan" },
];

export const DECORATION_SERVICES: DecorationService[] = [
  {
    slug: "custom-screen-printing",
    title: "Custom Screen Printing for Apparel Brands",
    description:
      "Screen printed hoodies, tees and sweatshirts for US brands. Plastisol and water-based inks, MOQ 30 pcs, $1 per extra print location, samples in 5–7 days.",
    summary: "Bold, long-lasting prints for tees, hoodies and sweats. Best for repeat designs with a few colours.",
    config: {
      eyebrow: "Screen printing",
      serviceName: "Custom screen printing",
      h1: "Custom screen printing for clothing brands in the USA",
      intro:
        "We screen print T-shirts, hoodies, sweatshirts and joggers in our Sialkot factory and ship them finished to brands, teams and online stores across the United States. The garment, the print and your labels all come from one place, so you get one price, one sample and one shipment.",
      highlights: [
        "MOQ 30 pieces per design, sizes can be mixed",
        "Plastisol and water-based inks, Pantone matched",
        "One print included on most garments, extra locations $1.00",
        "Shipped to the USA by DHL or FedEx, DDP on request",
      ],
      productsHeading: "Garments we screen print most",
      productSlugs: [
        "custom-heavyweight-t-shirts",
        "custom-oversized-t-shirts",
        "custom-hoodies",
        "custom-zip-up-hoodies",
        "custom-sweatshirts",
        "custom-sweatpants",
        "custom-mens-stringer-tank-top-manufacturer",
        "custom-training-jerseys",
      ],
      priceSlugs: ["custom-heavyweight-t-shirts", "custom-oversized-t-shirts", "custom-hoodies", "custom-sweatshirts"],
      addOns: ["Screen print", "3D puff print", "Custom woven label"],
      sections: [
        {
          heading: "When screen printing is the right choice",
          body:
            "Screen printing pushes ink through a mesh screen, one screen per colour. It gives the thickest, most opaque colour of any print method and it lasts as long as the garment. It is the best fit when the same design runs across a whole order and the artwork uses a handful of solid colours.",
          bullets: [
            "Logos, wordmarks and graphic tees for streetwear and merch drops",
            "Gym and fitness brand tees, tanks and hoodies",
            "Team, school and event shirts in one or two colours",
            "Large back prints on heavyweight hoodies",
          ],
        },
        {
          heading: "Inks and finishes",
          body:
            "Plastisol ink sits on top of the fabric and gives bright, opaque colour, which suits dark garments. Water-based and discharge inks soak into cotton for a soft, vintage feel. We can also add puff additive for a raised print, or print on top of an acid or garment-dyed wash.",
          bullets: [
            "Plastisol: bright, opaque, works on dark colours",
            "Water-based and discharge: soft hand-feel on cotton",
            "Puff ink: raised 3D effect, see our puff printing page",
            "Placements: chest, full front, full back, sleeves, hood, leg",
          ],
        },
        {
          heading: "Artwork we need",
          body:
            "A vector file (AI, PDF or SVG) is best. A high-resolution PNG at print size also works. Tell us the Pantone colours, print size in inches and where each print goes. If your artwork needs cleaning up or separating into colours, our team can help with that before the sample.",
        },
        {
          heading: "How an order runs",
          body:
            "We send a mockup and quote within 48 hours. Your sample is made in 5–7 working days and couriered to you. Once you approve the fit and print, bulk production takes about 2–4 weeks depending on the garment, then the order ships to your US address.",
        },
      ],
      comparison: {
        heading: "Screen printing, DTF or sublimation?",
        intro: "A quick guide to choosing a print method. We offer all three and will suggest the best one for your design.",
        columns: ["", "Screen printing", "DTF printing", "Sublimation"],
        rows: [
          ["Best for", "Repeat designs, few colours", "Full-colour art, small runs", "All-over designs on polyester"],
          ["Fabrics", "Cotton, blends, fleece", "Cotton, blends, polyester", "Light polyester only"],
          ["Feel", "Thick ink layer, or soft with water-based", "Thin film on the surface", "No feel, dye is in the fabric"],
          ["Colours", "Each colour adds a screen", "Unlimited", "Unlimited"],
          ["Extra location price", "$1.00", "$1.50", "Included in garment"],
        ],
      },
      faqs: [
        {
          q: "What is the minimum order for custom screen printed shirts or hoodies?",
          a: "30 pieces per design. You can split those 30 across sizes, for example 5 S, 10 M, 10 L and 5 XL.",
        },
        {
          q: "How many colours can you screen print?",
          a: "Most designs we print are 1 to 6 colours. Each colour needs its own screen, so for photo-style artwork with many colours we usually suggest DTF printing instead.",
        },
        {
          q: "Will the print crack or fade after washing?",
          a: "Not when it is cured properly. Every batch is heat-cured and we wash-test the sample before bulk. Washing inside out in cold water and avoiding high-heat drying keeps prints looking new longest.",
        },
        {
          q: "Is screen printing better than DTF?",
          a: "For the same design across a full order with a few solid colours, yes: it is thicker, more durable and cheaper per piece. For detailed full-colour art or many small designs, DTF is the better choice.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Screen printed apparel", href: "/products/custom-manufacturing-private-label/custom-screen-printed-apparel" },
        { label: "Puff printing", href: "/services/puff-printing" },
        { label: "DTF printing", href: "/services/dtf-printing" },
        { label: "Streetwear & clothing", href: "/products/clothing-streetwear" },
        { label: "How much does it cost to make a hoodie?", href: "/journal/how-much-does-it-cost-to-make-a-hoodie" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "puff-printing",
    title: "3D Puff Printing on Hoodies & Tees",
    description:
      "Raised 3D puff print and puff embroidery on hoodies, tees and caps for US streetwear brands. MOQ 30 pcs, $2 per location, samples in 5–7 days.",
    summary: "Raised, textured prints that streetwear buyers love. Puff screen print or 3D puff embroidery.",
    config: {
      eyebrow: "3D puff printing",
      serviceName: "3D puff printing",
      h1: "3D puff printing for streetwear brands",
      intro:
        "Puff printing adds a raised, soft, textured finish to a screen print. It is one of the most requested looks for streetwear hoodies and oversized tees in the US right now. We print it on our own heavyweight blanks in Sialkot and ship the finished pieces to your door.",
      highlights: [
        "MOQ 30 pieces per design",
        "$2.00 per puff location on top of the garment price",
        "Puff screen print and 3D puff embroidery",
        "Works on 350–500 gsm fleece and heavyweight cotton",
      ],
      productsHeading: "Best garments for puff print",
      productSlugs: [
        "custom-hoodies",
        "custom-zip-up-hoodies",
        "custom-sweatshirts",
        "custom-oversized-t-shirts",
        "custom-heavyweight-t-shirts",
        "custom-sweatsuit-sets",
        "custom-flared-sweatpants",
        "custom-embroidered-caps",
      ],
      priceSlugs: ["custom-hoodies", "custom-oversized-t-shirts", "custom-sweatsuit-sets"],
      addOns: ["3D puff print", "Screen print", "Acid, vintage"],
      sections: [
        {
          heading: "How puff print works",
          body:
            "We mix a puff additive into the ink and screen print it like a normal design. When the print goes through the heat tunnel, the ink expands and rises off the fabric. The result is a soft, rubbery, raised print you can feel with your hand.",
          bullets: [
            "Best on bold shapes, thick letters and logos",
            "Can be combined with flat print colours in one design",
            "Matte finish as standard",
            "Sits well on heavy fleece without cracking",
          ],
        },
        {
          heading: "Puff print or puff embroidery?",
          body:
            "3D puff embroidery stitches thread over a foam layer, which gives a sharper, harder raised logo. It suits caps, chest logos and small wordmarks. Puff print suits larger front and back graphics on hoodies and tees. Both cost $2.00 per location.",
        },
        {
          heading: "Design tips",
          body:
            "Keep lines at least 2 mm thick and gaps between letters wide enough to see. Very thin lines and tiny text close up when the ink rises. Send us your artwork and we will tell you which parts will puff well before we make the sample.",
        },
        {
          heading: "Pair it with a wash",
          body:
            "Many streetwear brands combine puff print with an acid wash or vintage garment-dye finish. We wash the garment first, then print, so the colour of the print stays clean.",
        },
      ],
      faqs: [
        {
          q: "What is the minimum order for puff print hoodies?",
          a: "30 pieces per design, and sizes can be mixed within that quantity.",
        },
        {
          q: "Does puff print crack when washed?",
          a: "A properly cured puff print holds up well. Wash inside out in cold water and do not iron over the print.",
        },
        {
          q: "Can you puff print on caps?",
          a: "On caps we use 3D puff embroidery instead of puff ink, because it holds its shape better on a structured front panel.",
        },
        {
          q: "Can I mix puff and flat colours in one design?",
          a: "Yes. A common setup is a flat-printed graphic with a puff logo or wordmark on top.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Puff printed apparel", href: "/products/custom-manufacturing-private-label/custom-puff-printed-apparel" },
        { label: "Screen printing", href: "/services/custom-screen-printing" },
        { label: "Embroidery", href: "/services/custom-embroidery" },
        { label: "Acid wash & garment dye", href: "/services/acid-wash-garment-dye" },
        { label: "450 gsm French terry guide", href: "/journal/mastering-450-gsm-french-terry-luxury-streetwear-guide" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "dye-sublimation-printing",
    title: "Dye Sublimation Printing for Sportswear",
    description:
      "Fully sublimated jerseys, uniforms, rash guards and activewear for US teams and brands. Unlimited colours, names and numbers included, MOQ 30 pcs.",
    summary: "Edge-to-edge, full-colour designs on polyester. Ideal for team uniforms and performance wear.",
    config: {
      eyebrow: "Sublimation printing",
      serviceName: "Dye sublimation printing",
      h1: "Dye sublimation printing for teams and sportswear brands",
      intro:
        "Sublimation turns ink into gas so it bonds into polyester fibres. The design becomes part of the fabric, so it never cracks, peels or fades. We sublimate and sew team uniforms, compression wear and fightwear for clubs, leagues and brands across the US.",
      highlights: [
        "Unlimited colours, gradients and photo designs",
        "Names, numbers, crests and sponsors included on team kits",
        "MOQ 30 pieces per design, sizes and names mixed",
        "Breathable: nothing sits on top of the fabric",
      ],
      productsHeading: "What we sublimate",
      productSlugs: [
        "custom-soccer-kits",
        "custom-basketball-uniforms",
        "custom-baseball-uniforms",
        "custom-american-football-uniforms",
        "custom-volleyball-uniforms",
        "custom-ice-hockey-jerseys",
        "custom-compression-base-layer-top-manufacturer",
        "custom-mma-fight-shorts",
      ],
      priceSlugs: [
        "custom-soccer-kits",
        "custom-basketball-uniforms",
        "custom-baseball-uniforms",
        "custom-volleyball-uniforms",
        "custom-compression-base-layer-top-manufacturer",
      ],
      sections: [
        {
          heading: "Why teams choose sublimation",
          body:
            "Every player can have their own name and number at no extra cost, because each panel is printed individually. Colours stay bright for seasons, and the fabric stays light and breathable since there is no layer of ink on top.",
          bullets: [
            "Soccer, basketball, baseball, football, volleyball, hockey, lacrosse and cricket",
            "Compression tops, rash guards and leggings",
            "MMA shorts and grappling wear",
            "Fan and training wear for clubs and schools",
          ],
        },
        {
          heading: "Fabrics that work",
          body:
            "Sublimation only works on polyester or high-polyester blends in light or white base colours. We stock interlock, mesh, dazzle, birdseye and 4-way stretch poly/spandex, from 140 to 260 gsm, so we can match the fabric to the sport.",
        },
        {
          heading: "From design to delivery",
          body:
            "Send your design or a sketch and our team builds the full layout with your roster. You approve a digital proof, then a physical sample in 5–7 working days. Bulk production takes about 2–3 weeks, then we ship to your club or warehouse in the US.",
        },
      ],
      comparison: {
        heading: "Sublimation compared with other methods",
        columns: ["", "Sublimation", "Screen printing", "Tackle twill"],
        rows: [
          ["Best for", "Full-colour team kits", "Simple logos on cotton", "Classic US football and baseball looks"],
          ["Names and numbers", "Included, any font", "Extra per piece", "Sewn on, extra per piece"],
          ["Feel", "None, dye is in the fabric", "Ink layer on top", "Raised stitched fabric"],
          ["Fabric", "White or light polyester", "Cotton and blends", "Most fabrics"],
        ],
      },
      faqs: [
        {
          q: "Can every player have a different name and number?",
          a: "Yes. Names and numbers are included in our sublimated team kit prices. Send us your roster with sizes and we set it up.",
        },
        {
          q: "Can you sublimate on cotton?",
          a: "No. Sublimation only bonds with polyester. For cotton garments we use screen printing or DTF instead.",
        },
        {
          q: "What is the minimum order for sublimated uniforms?",
          a: "30 pieces per design. Sizes, names and numbers can all be different within that order.",
        },
        {
          q: "How much does a sublimated uniform cost?",
          a: "A sublimated soccer kit (jersey and shorts) starts from $17.22 per set at 300+ pieces, and a basketball uniform from $18.86 per set. See the price table above for other sports.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Sublimated apparel", href: "/products/custom-manufacturing-private-label/custom-sublimation-apparel" },
        { label: "Sportswear & teamwear", href: "/products/sportswear-teamwear" },
        { label: "Custom team uniforms guide", href: "/journal/custom-team-uniforms-manufacturer-usa-guide" },
        { label: "How much do team uniforms cost?", href: "/journal/how-much-do-custom-team-uniforms-cost" },
        { label: "Chenille & tackle twill", href: "/services/chenille-tackle-twill" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "custom-embroidery",
    title: "Custom Embroidery for Clothing Brands",
    description:
      "Logo embroidery and 3D puff embroidery on hoodies, polos, caps and jackets for US brands and teams. $1.50 per location, MOQ 30 pcs, samples in 5–7 days.",
    summary: "Stitched logos for a premium, long-lasting finish on hoodies, polos, caps and jackets.",
    config: {
      eyebrow: "Embroidery",
      serviceName: "Custom embroidery",
      h1: "Custom logo embroidery on apparel, caps and jackets",
      intro:
        "Embroidery gives a logo a premium, textured look that outlasts any print. We digitize your logo, stitch it onto garments we make in-house, and ship the finished order to brands, gyms, teams and businesses across the US.",
      highlights: [
        "Flat embroidery and 3D puff embroidery",
        "$1.50 per location, up to about 8,000 stitches",
        "We digitize your logo from a vector or image file",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Popular embroidered products",
      productSlugs: [
        "custom-embroidered-caps",
        "custom-polo-shirts",
        "custom-hoodies",
        "custom-quarter-zip-tops",
        "custom-tracksuits",
        "custom-team-jackets",
        "custom-beanies",
        "custom-sweatshirts",
      ],
      priceSlugs: ["custom-embroidered-caps", "custom-polo-shirts", "custom-quarter-zip-tops", "custom-beanies"],
      addOns: ["Embroidery", "3D puff print", "Chenille patch"],
      sections: [
        {
          heading: "Where embroidery works best",
          body:
            "Embroidery suits small and medium logos with clean shapes: left-chest logos, cap fronts, sleeve hits and small wordmarks. It is also the standard for corporate polos, team warm-up jackets and premium streetwear details.",
          bullets: [
            "Left chest, centre chest, sleeve, cuff, hood and back neck",
            "Cap front, side and back",
            "Tonal (same colour as garment) for a subtle premium look",
            "Metallic thread on request",
          ],
        },
        {
          heading: "Digitizing your logo",
          body:
            "Before anything is stitched, the logo is converted into a stitch file that tells the machine where every stitch goes. We handle the digitizing and check thin lines and small text, since text smaller than about 5 mm does not stitch cleanly.",
        },
        {
          heading: "3D puff embroidery",
          body:
            "For a raised logo, we stitch over a foam layer. It is the classic look for snapback and dad-cap fronts and also works on hoodie chests. It costs $2.00 per location.",
        },
        {
          heading: "How an order runs",
          body:
            "Send your logo and the garments you want. We reply with a mockup and quote within 48 hours, stitch a sample in 5–7 working days, then start bulk production after you approve it.",
        },
      ],
      comparison: {
        heading: "Embroidery or printing?",
        columns: ["", "Embroidery", "Screen or DTF print"],
        rows: [
          ["Best for", "Small logos, caps, polos, jackets", "Large graphics, detailed artwork"],
          ["Look", "Raised, textured, premium", "Flat, smooth"],
          ["Durability", "Outlasts the garment", "Very good when cured properly"],
          ["Price per location", "$1.50 (puff $2.00)", "$1.00–1.50"],
        ],
      },
      faqs: [
        {
          q: "Do I need to send a stitch file?",
          a: "No. Send your logo as a vector or high-resolution image and we prepare the stitch file for the sample.",
        },
        {
          q: "How big can an embroidered logo be?",
          a: "Our standard price covers up to about 8,000 stitches, which fits a typical 3–4 inch chest logo. Larger back designs can be quoted separately, or we may suggest a chenille or embroidered patch instead.",
        },
        {
          q: "Can you match my brand colours?",
          a: "Yes. Send Pantone codes and we match them to the closest thread colours and show you on the sample.",
        },
        {
          q: "What is the minimum order for embroidered caps or polos?",
          a: "30 pieces per design. Caps can be mixed across colours of the same style.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Embroidered apparel", href: "/products/custom-manufacturing-private-label/custom-embroidery-manufacturing" },
        { label: "Custom patches", href: "/services/custom-patches" },
        { label: "Puff printing", href: "/services/puff-printing" },
        { label: "Chenille & tackle twill", href: "/services/chenille-tackle-twill" },
        { label: "Private label manufacturing", href: "/products/custom-manufacturing-private-label" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "chenille-tackle-twill",
    title: "Chenille Patches & Tackle Twill Lettering",
    description:
      "Chenille patches and tackle twill names and numbers for varsity jackets, football and baseball jerseys. Made for US teams and streetwear brands, MOQ 30 pcs.",
    summary: "The classic American varsity and game-day look: chenille letters and stitched twill numbers.",
    config: {
      eyebrow: "Chenille & tackle twill",
      serviceName: "Chenille patches and tackle twill",
      h1: "Chenille patches and tackle twill for varsity and team wear",
      intro:
        "Chenille and tackle twill are the signature look of American varsity jackets and game jerseys. We make the patches and lettering in-house and sew them onto jackets, hoodies and jerseys for US schools, teams and streetwear brands.",
      highlights: [
        "Chenille patches from $3.00 each",
        "Tackle twill names, numbers and crests",
        "Varsity jackets with wool body and leather or PU sleeves",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Where we use chenille and twill",
      productSlugs: [
        "custom-team-jackets",
        "custom-hoodies",
        "custom-sweatshirts",
        "custom-american-football-uniforms",
        "custom-baseball-uniforms",
        "custom-ice-hockey-jerseys",
      ],
      priceSlugs: ["custom-team-jackets", "custom-american-football-uniforms", "custom-baseball-uniforms"],
      addOns: ["Chenille patch", "Embroidery"],
      sections: [
        {
          heading: "Chenille patches",
          body:
            "Chenille is a looped, fuzzy yarn stitched onto felt. It gives the soft, raised letters you see on letterman jackets and vintage college sweatshirts. We make chenille letters, mascots and logos with an embroidered outline for a sharp edge.",
          bullets: [
            "Varsity letters, school crests and mascots",
            "Streetwear hoodie and jacket graphics",
            "Sewn on, or with iron-on backing for your own use",
          ],
        },
        {
          heading: "Tackle twill",
          body:
            "Tackle twill is layered polyester twill fabric cut to shape and stitched down with a zig-zag edge. It is the traditional choice for names and numbers on US football, baseball and hockey jerseys, and it lasts for many seasons of play.",
          bullets: [
            "One, two or three layers",
            "Player names, numbers and chest wordmarks",
            "Matched to your team colours",
          ],
        },
        {
          heading: "Custom varsity jackets",
          body:
            "Our varsity jackets combine a wool body, leather or PU sleeves, striped rib trims and your chenille and embroidered patches. Production takes about 4–6 weeks after sample approval.",
        },
      ],
      faqs: [
        {
          q: "How much does a chenille patch cost?",
          a: "From $3.00 per patch, depending on size and the number of colours. Larger back designs are quoted from your artwork.",
        },
        {
          q: "Can I order chenille patches without jackets?",
          a: "Our focus is finished garments, so patches are usually sewn onto jackets, hoodies or sweatshirts we make. Ask us if you need loose patches with an order.",
        },
        {
          q: "Is tackle twill better than sublimated numbers?",
          a: "Tackle twill gives the classic raised look and feel. Sublimated numbers are lighter and cheaper because they are printed into the fabric. Many US football and baseball teams still prefer twill for game jerseys.",
        },
        {
          q: "How long do varsity jackets take?",
          a: "Bulk production takes about 4–6 weeks after you approve the sample, then the order ships to your US address.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Embroidery", href: "/services/custom-embroidery" },
        { label: "Custom patches", href: "/services/custom-patches" },
        { label: "Sublimation printing", href: "/services/dye-sublimation-printing" },
        { label: "American football uniforms guide", href: "/journal/custom-american-football-uniforms-guide" },
        { label: "Baseball uniforms guide", href: "/journal/custom-baseball-uniforms-guide" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "custom-patches",
    title: "Custom Patches: Woven, Rubber & Embroidered",
    description:
      "Embroidered, woven, chenille and rubber PVC patches sewn onto your apparel. For US clothing brands, teams and gyms. Rubber patches from $1.50, MOQ 30 pcs.",
    summary: "Embroidered, woven, chenille and rubber PVC patches sewn onto garments, caps and bags.",
    config: {
      eyebrow: "Custom patches",
      serviceName: "Custom patches",
      h1: "Custom patches for clothing brands, teams and gyms",
      intro:
        "A patch is a simple way to add a premium brand mark to hoodies, jackets, caps and fightwear. We make embroidered, woven, chenille and rubber PVC patches and sew them onto the garments we manufacture for US brands.",
      highlights: [
        "Rubber / PVC patches from $1.50 each",
        "Chenille patches from $3.00 each",
        "Embroidered and woven patches for fine detail",
        "Sewn, velcro or heat-applied backing",
      ],
      productsHeading: "Products we add patches to",
      productSlugs: [
        "custom-hoodies",
        "custom-team-jackets",
        "custom-windbreaker-jackets",
        "custom-embroidered-caps",
        "custom-beanies",
        "custom-cargo-pants",
        "custom-denim-jackets",
        "custom-mma-fight-shorts",
      ],
      priceSlugs: ["custom-embroidered-caps", "custom-beanies", "custom-denim-jackets", "custom-windbreaker-jackets"],
      addOns: ["Rubber / PVC patch", "Chenille patch", "Embroidery"],
      sections: [
        {
          heading: "Types of patches we make",
          body: "Each patch type has its own look. We help you pick the right one for your design and garment.",
          bullets: [
            "Embroidered: classic stitched look, good for bold logos",
            "Woven: thinner and flatter, holds fine detail and small text",
            "Chenille: fuzzy varsity look for letters and crests",
            "Rubber / PVC: 3D moulded, waterproof, great on outerwear, caps and gym gear",
          ],
        },
        {
          heading: "Backings and attachment",
          body:
            "Patches on our garments are usually sewn on for the strongest hold. We can also add velcro backing for tactical and gym gear, or heat-seal backing where sewing is not practical.",
        },
        {
          heading: "Ideas from our US clients",
          body:
            "Rubber logo patches on beanies and cargo pants, woven patches on denim jackets, chenille letters on hoodies, and velcro patches on fight shorts and gym bags are some of the most common requests.",
        },
      ],
      faqs: [
        {
          q: "Which patch type is best for my logo?",
          a: "For fine detail or small text, choose woven. For a bold, classic look, embroidered. For a 3D, modern look that handles weather and sweat, rubber PVC. Send your logo and we will recommend one.",
        },
        {
          q: "What is the minimum order for patches?",
          a: "Patches are made with your garment order, so the minimum is 30 pieces per design of the garment.",
        },
        {
          q: "Can you match patch colours to my brand?",
          a: "Yes. Send your Pantone codes. Embroidered and woven patches are matched to the nearest thread colours, and rubber PVC patches are mixed to your Pantone shades.",
        },
        {
          q: "Can patches go on caps and beanies?",
          a: "Yes. Rubber, woven and embroidered patches are all popular on caps and beanies.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Chenille & tackle twill", href: "/services/chenille-tackle-twill" },
        { label: "Embroidery", href: "/services/custom-embroidery" },
        { label: "Labels & packaging", href: "/services/custom-labels-packaging" },
        { label: "Fightwear manufacturer", href: "/fightwear-manufacturer" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "dtf-printing",
    title: "DTF Printing for Custom Apparel",
    description:
      "Direct-to-film (DTF) printing for full-colour designs on cotton, blends and polyester. Great for small US brand runs. $1.50 per location, MOQ 30 pcs.",
    summary: "Full-colour, detailed prints on almost any fabric. Great for small runs and many designs.",
    config: {
      eyebrow: "DTF printing",
      serviceName: "DTF printing",
      h1: "DTF printing for full-colour custom apparel",
      intro:
        "Direct-to-film (DTF) printing prints your artwork onto a film and heat-presses it onto the garment. It handles photos, gradients and fine detail in any number of colours, on cotton, blends and polyester. It is a strong choice for new US brands testing many designs in small quantities.",
      highlights: [
        "Unlimited colours, no screen setup",
        "Works on cotton, fleece, blends and polyester",
        "$1.50 per print location",
        "MOQ 30 pieces per garment style",
      ],
      productsHeading: "Garments we DTF print",
      productSlugs: [
        "custom-heavyweight-t-shirts",
        "custom-oversized-t-shirts",
        "custom-hoodies",
        "custom-sweatshirts",
        "custom-training-jerseys",
        "custom-sports-shorts",
        "custom-windbreaker-jackets",
        "custom-fleece-mesh-shorts",
      ],
      priceSlugs: ["custom-heavyweight-t-shirts", "custom-oversized-t-shirts", "custom-hoodies"],
      addOns: ["DTF print", "Screen print"],
      sections: [
        {
          heading: "When DTF is the right choice",
          body:
            "DTF suits artwork that would need too many screens to screen print, and orders where each design only runs in small numbers. It also works on fabrics that sublimation cannot, such as dark cotton.",
          bullets: [
            "Photo prints, gradients and detailed illustrations",
            "Many different designs in one order",
            "Dark cotton hoodies and tees",
            "Polyester sportswear where sublimation is not an option",
          ],
        },
        {
          heading: "Feel and durability",
          body:
            "DTF leaves a thin, flexible film on the surface of the fabric. It is softer than an old-style heat transfer and stretches with the garment. We press every print at controlled heat and pressure and wash-test the sample before bulk.",
        },
        {
          heading: "Artwork we need",
          body:
            "A high-resolution PNG with a transparent background at the final print size, 300 dpi, works best. Vector files are welcome too. We check the file and fix small issues before printing.",
        },
      ],
      comparison: {
        heading: "DTF or screen printing?",
        columns: ["", "DTF printing", "Screen printing"],
        rows: [
          ["Colours", "Unlimited at no extra cost", "Each colour adds a screen"],
          ["Detail", "Photo-quality", "Best with solid shapes"],
          ["Best order size", "Small runs, many designs", "Same design across the order"],
          ["Feel", "Thin flexible film", "Ink layer, or soft with water-based ink"],
          ["Price per location", "$1.50", "$1.00"],
        ],
      },
      faqs: [
        {
          q: "Does DTF crack or peel?",
          a: "A properly pressed DTF print is flexible and holds up to regular washing. Wash inside out in cold water and avoid ironing directly on the print.",
        },
        {
          q: "Can I print different designs in one order?",
          a: "Yes. That is where DTF shines. The 30-piece minimum applies to the garment style, and designs can vary within it.",
        },
        {
          q: "What file should I send for DTF printing?",
          a: "A PNG with a transparent background at the final print size and 300 dpi, or a vector file. If you only have a lower-resolution image, send it and we will tell you whether it will print sharply.",
        },
        {
          q: "Is DTF the same as DTG?",
          a: "No. DTG prints ink straight into the fabric. DTF prints onto a film that is then heat-pressed on, which works on more fabric types and dark colours.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "DTF printed apparel", href: "/products/custom-manufacturing-private-label/custom-dtf-printed-apparel" },
        { label: "Screen printing", href: "/services/custom-screen-printing" },
        { label: "Sublimation printing", href: "/services/dye-sublimation-printing" },
        { label: "Low MOQ for startup brands", href: "/clothing-manufacturer-for-startups" },
        { label: "Low MOQ manufacturers guide", href: "/journal/low-moq-clothing-manufacturers-for-startups" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "acid-wash-garment-dye",
    title: "Acid Wash & Garment Dye Streetwear",
    description:
      "Acid wash, vintage wash and garment-dyed hoodies, tees and sweatpants for US streetwear brands. $2.50 per piece on top of the garment, MOQ 30 pcs.",
    summary: "Washed, faded and garment-dyed finishes for a lived-in vintage streetwear look.",
    config: {
      eyebrow: "Acid wash & garment dye",
      serviceName: "Acid wash and garment dyeing",
      h1: "Acid wash, vintage wash and garment-dyed streetwear",
      intro:
        "Washed and garment-dyed pieces are a staple of US streetwear. We cut and sew the garment, then wash or dye it to give it a faded, broken-in look, and finish with your print or embroidery. All of it happens before the order leaves Sialkot.",
      highlights: [
        "$2.50 per piece on top of the garment price",
        "Acid wash, mineral wash, vintage fade and garment dye",
        "Pre-shrunk by the wash process",
        "MOQ 30 pieces per colour",
      ],
      productsHeading: "Garments we wash and dye",
      productSlugs: [
        "custom-hoodies",
        "custom-oversized-t-shirts",
        "custom-heavyweight-t-shirts",
        "custom-sweatshirts",
        "custom-sweatpants",
        "custom-flared-sweatpants",
        "custom-baggy-denim-jeans",
        "custom-denim-jackets",
      ],
      priceSlugs: ["custom-hoodies", "custom-oversized-t-shirts", "custom-sweatpants", "custom-baggy-denim-jeans"],
      addOns: ["Acid, vintage", "Screen print", "3D puff print"],
      sections: [
        {
          heading: "Finishes we offer",
          body: "Each wash gives a different look. We send swatches or a sample so you can see the result before bulk.",
          bullets: [
            "Acid wash: high-contrast marbled fade",
            "Mineral or stone wash: softer, even fade",
            "Vintage wash: washed-out colour with a soft hand-feel",
            "Garment dye: dyed after sewing for rich, slightly uneven colour",
            "Denim washes for jeans and jackets",
          ],
        },
        {
          heading: "Why wash before printing",
          body:
            "Washing shrinks and softens the fabric. We wash first, then print or embroider, so your graphic stays sharp and the final size is stable. Sizes are checked after washing so your size chart stays accurate.",
        },
        {
          heading: "What to expect",
          body:
            "Every washed piece is a little different. That is part of the look. We control the process so the batch looks consistent, but small variations between pieces are normal and expected by streetwear buyers.",
        },
      ],
      faqs: [
        {
          q: "How much does acid wash add to the price?",
          a: "$2.50 per piece on top of the garment price.",
        },
        {
          q: "Will the garment shrink after the customer washes it?",
          a: "Very little. The wash process pre-shrinks the fabric, and we measure after washing so the sizes match your chart.",
        },
        {
          q: "Will every washed piece look exactly the same?",
          a: "No, and that is part of the appeal. Each piece fades a little differently. We control the process so the whole batch matches the approved sample in overall colour and contrast.",
        },
        {
          q: "Can you add puff print or embroidery after washing?",
          a: "Yes. That is the most common combination for washed hoodies and tees.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Puff printing", href: "/services/puff-printing" },
        { label: "Streetwear & clothing", href: "/products/clothing-streetwear" },
        { label: "450 gsm French terry guide", href: "/journal/mastering-450-gsm-french-terry-luxury-streetwear-guide" },
        ...SHARED_RELATED_US,
      ],
    },
  },
  {
    slug: "custom-labels-packaging",
    title: "Custom Labels, Hang Tags & Packaging",
    description:
      "Woven neck labels, care labels, hang tags and branded poly bags for private label apparel. Retail-ready for US stores and online shops, from $0.50 per piece.",
    summary: "Woven labels, hang tags and branded poly bags so your order arrives ready to sell.",
    config: {
      eyebrow: "Labels & packaging",
      serviceName: "Custom labels, hang tags and packaging",
      h1: "Custom labels, hang tags and packaging for private label brands",
      intro:
        "Your brand is more than the print on the front. We add your own woven labels, care labels, hang tags and printed poly bags so every piece arrives ready to sell in your store, on Shopify or on marketplaces in the US.",
      highlights: [
        "Woven label + hang tag from $0.50 per piece",
        "Printed poly bags from $0.30 per piece",
        "Care and content labels in US format",
        "Barcode and size stickers on request",
      ],
      productsHeading: "Private label products we finish",
      productSlugs: [
        "custom-hoodies",
        "custom-heavyweight-t-shirts",
        "custom-high-waist-seamless-gym-leggings",
        "custom-sports-bras",
        "custom-sweatsuit-sets",
        "custom-mens-training-shorts-manufacturer",
      ],
      priceSlugs: [],
      addOns: ["Custom woven label", "Custom printed poly bag"],
      sections: [
        {
          heading: "What we can add",
          body: "Mix and match the trims you need. We send a photo of every trim for approval before bulk.",
          bullets: [
            "Woven neck labels or printed (tagless) neck prints",
            "Care and content labels with fibre content and country of origin",
            "Size labels and side-seam brand tabs",
            "Hang tags with string or safety pin",
            "Printed or frosted poly bags with suffocation warning",
            "Barcode stickers supplied by you or printed to your spec",
          ],
        },
        {
          heading: "US labelling basics",
          body:
            "Clothing sold in the US needs fibre content, country of origin (Made in Pakistan) and care instructions on a permanent label, plus your brand name or RN number. We print these in the right format so your goods clear customs and meet FTC rules. You stay responsible for checking your final label text.",
        },
        {
          heading: "Ready for your warehouse",
          body:
            "We can fold, bag, size-sticker and carton each order the way your warehouse or fulfilment centre needs it, with carton labels and a packing list.",
        },
      ],
      faqs: [
        {
          q: "Can I use my own label design?",
          a: "Yes. Send your logo or label artwork and we make woven or printed labels to match. We can also design a simple label for you.",
        },
        {
          q: "Do you include country of origin and care labels?",
          a: "Yes. Every garment gets a care and content label with \"Made in Pakistan\", as US rules require.",
        },
        {
          q: "Do I need an RN number on my labels?",
          a: "No. US rules ask for either your company name or an RN number on the label, along with fibre content, country of origin and care instructions. Many small brands use their registered company name. An RN number is free from the FTC if you prefer one.",
        },
        {
          q: "Can you apply my barcodes or marketplace labels?",
          a: "Yes. Send us your barcode or size sticker files and we apply them to each bag before cartoning. Tell us your warehouse's packing rules and we follow them.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Labels & hang tags product page", href: "/products/custom-manufacturing-private-label/custom-labels-and-hang-tags" },
        { label: "Private label manufacturing", href: "/products/custom-manufacturing-private-label" },
        { label: "Private label clothing guide", href: "/journal/private-label-clothing-manufacturer-guide" },
        { label: "Custom patches", href: "/services/custom-patches" },
        { label: "Landed cost guide", href: "/journal/how-to-calculate-landed-cost-clothing" },
        ...SHARED_RELATED_US,
      ],
    },
  },
];

export function getDecorationService(slug: string) {
  return DECORATION_SERVICES.find((s) => s.slug === slug);
}
