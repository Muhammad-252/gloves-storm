import { BUSINESS_CONFIG } from "@/lib/business";
/**
 * Extra buying-guide content for product pages that need more than the short
 * description from admin: headed sections, internal links and FAQs.
 *
 * Links use the form [label](/path). Outside links (http...) are rendered nofollow.
 */
export interface ProductGuide {
  heading: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const PRODUCT_GUIDES: Record<string, ProductGuide> = {
  "oem-sportswear-manufacturing": {
    heading: "How OEM sportswear manufacturing works",
    sections: [
      {
        heading: "Your design, made to your specification",
        body:
          "OEM means we manufacture sportswear to your design. You send a tech pack, a sample garment or a sketch with reference photos, and we turn it into a pattern, grade it across your size range, match your fabric and colors, and produce it under your brand. It suits established sportswear brands, teamwear companies and fight-wear labels that already know exactly what they want to sell. If you would rather start from one of our proven styles, see [private label sportswear](/products/custom-manufacturing-private-label/private-label-sportswear-manufacturing) instead.",
      },
      {
        heading: "From tech pack to bulk order",
        body: "Every OEM order follows the same five steps, so you always know what happens next.",
        bullets: [
          "Send your tech pack or references. We reply within 48 hours with questions, a free digital mockup and a quote.",
          `Pattern and sample. Your first sample is made in 5–7 days and couriered to you in ${BUSINESS_CONFIG.airTransit}.`,
          "Approve fit, fabric and print. Changes are made on a second sample if needed.",
          "Bulk production in 2–4 weeks after approval, with 50% paid to start and 50% before dispatch.",
          `Shipping by DHL or FedEx in ${BUSINESS_CONFIG.airTransit}, included in the price. ${BUSINESS_CONFIG.usBulkDuty}`,
        ],
      },
      {
        heading: "What we manufacture",
        body:
          "Our Sialkot factory cuts, sublimates and sews the full range of performance sportswear: [soccer kits](/products/sportswear-teamwear/custom-soccer-kits), [basketball uniforms](/products/sportswear-teamwear/custom-basketball-uniforms), [baseball](/products/sportswear-teamwear/custom-baseball-uniforms) and [American football uniforms](/products/sportswear-teamwear/custom-american-football-uniforms), [compression base layers](/products/gym-fitness-wear/custom-compression-base-layer-top-manufacturer), [rash guards](/products/gym-fitness-wear/custom-rash-guard-manufacturer), [MMA fight shorts](/products/gym-fitness-wear/custom-mma-fight-shorts), [gym leggings](/products/gym-fitness-wear/custom-high-waist-seamless-gym-leggings) and [team tracksuits](/products/sportswear-teamwear/custom-tracksuits).",
      },
      {
        heading: "Minimums and prices",
        body:
          "The minimum is 30 pieces per style, and sizes can be mixed within those 30. As a guide, a sublimated soccer kit starts at $21 a set, a basketball uniform at $23, a compression top at $13 and MMA fight shorts at $17, with prices dropping at 100 and 300 pieces. Full sublimation is included on sportswear. See every price on our [price list](/pricing), or read [what custom team uniforms cost](/journal/how-much-do-custom-team-uniforms-cost).",
      },
      {
        heading: "OEM or private label?",
        body:
          "Choose OEM when you have your own designs and want them made exactly to spec. Choose [private label](/products/custom-manufacturing-private-label/private-label-sportswear-manufacturing) when you want to launch faster from styles we already make. Our guide to [OEM vs ODM vs private label](/journal/oem-vs-odm-vs-private-label-clothing-manufacturing-guide) explains the differences in detail.",
      },
    ],
    faqs: [
      {
        question: "What is OEM sportswear manufacturing?",
        answer:
          "It means a factory makes sportswear to your own design and specification and you sell it under your brand. You supply the design or tech pack; we handle patterns, grading, fabric, sampling and production.",
      },
      {
        question: "Do I need a tech pack?",
        answer:
          "A tech pack makes sampling faster, but it is not required. A sample garment, or a sketch with reference photos and your fabric and fit requirements, is enough to start. See our [tech pack service](/products/custom-manufacturing-private-label/tech-pack-manufacturing).",
      },
      {
        question: "What is the minimum order for OEM sportswear?",
        answer: "30 pieces per style. Sizes, and names and numbers on teamwear, can all be mixed within those 30.",
      },
      {
        question: "How long does OEM production take?",
        answer:
          `Samples take 5–7 days to make plus ${BUSINESS_CONFIG.airTransit} by courier. Bulk production takes 2–4 weeks after you approve the sample.`,
      },
    ],
  },

  "private-label-sportswear-manufacturing": {
    heading: "How private label sportswear works",
    sections: [
      {
        heading: "Our proven styles, your brand",
        body:
          "Private label means you choose from sportswear styles we already make, then we produce them in your colors and fabric choice with your logo, labels and packaging. Because the patterns and fit are already tested, you skip most of the development work and can launch a collection faster and with less risk. It suits new sportswear brands, gyms, fitness coaches and clubs selling their own merchandise. If you have your own designs, see [OEM sportswear manufacturing](/products/custom-manufacturing-private-label/oem-sportswear-manufacturing) instead.",
      },
      {
        heading: "What you can brand",
        body: "Every piece can carry your brand from the inside label to the bag it ships in.",
        bullets: [
          "Your logo printed, sublimated or embroidered in up to several positions",
          "Custom woven neck labels and printed care labels",
          "Hang tags with your brand, price or barcode",
          "Custom printed polybags for retail-ready delivery",
          "Your own colors, including fully sublimated all-over designs",
        ],
      },
      {
        heading: "Popular private label styles",
        body:
          "Brands most often start with [compression base layers](/products/gym-fitness-wear/custom-compression-base-layer-top-manufacturer), [rash guards](/products/gym-fitness-wear/custom-rash-guard-manufacturer), [men's training shorts](/products/gym-fitness-wear/custom-mens-training-shorts-manufacturer), [gym leggings](/products/gym-fitness-wear/custom-high-waist-seamless-gym-leggings), [MMA fight shorts](/products/gym-fitness-wear/custom-mma-fight-shorts), [training T-shirts](/products/sportswear-teamwear/custom-training-jerseys) and [team tracksuits](/products/sportswear-teamwear/custom-tracksuits). Browse the full [gym and fitness range](/products/gym-fitness-wear) and [teamwear range](/products/sportswear-teamwear).",
      },
      {
        heading: "Minimums and branding costs",
        body:
          "The minimum is 30 pieces per style with sizes mixed. One logo position is included in the garment price. A custom woven label and hang tag adds $0.50 per piece, a printed polybag $0.30, and extra embroidery $1.50 per position. See the full [price list](/pricing) for garment prices.",
      },
      {
        heading: "How to start",
        body:
          "Send us your logo and the styles you like. We reply within 48 hours with a free mockup and quote, make your sample in 5–7 days, and start bulk production after you approve it. Starting a brand from scratch? Our [startup manufacturing page](/clothing-manufacturer-for-startups) and [private label manufacturer guide](/journal/private-label-clothing-manufacturer-guide) walk you through it.",
      },
    ],
    faqs: [
      {
        question: "What is private label sportswear?",
        answer:
          "Sportswear made from a manufacturer's existing styles and sold under your brand, with your logo, labels and packaging. It is faster and cheaper to launch than developing every design from scratch.",
      },
      {
        question: "What is the minimum order for private label sportswear?",
        answer: "30 pieces per style, and sizes can be mixed within those 30.",
      },
      {
        question: "Can I change the fabric or colors of a private label style?",
        answer:
          "Yes. You can choose your colors and fabric weight, and sublimated styles can carry any all-over design. Bigger changes to the pattern or fit are handled as an OEM order.",
      },
      {
        question: "Do you add my own labels and packaging?",
        answer:
          "Yes. Custom woven labels and hang tags cost $0.50 per piece and printed polybags $0.30, so your products arrive ready to sell.",
      },
    ],
  },
  "custom-embroidered-caps": {
    heading: "How custom embroidered caps are made",
    sections: [
      {
        heading: "Styles and fabric",
        body:
          "We make caps in cotton twill, in 6-panel and 5-panel shapes, dyed to your colour. Choose the panel style, brim colour, strap and closure, and add printed inner taping and a label inside to finish the cap under your brand.",
      },
      {
        heading: "Your logo",
        body:
          "Most caps carry an embroidered logo on the front. Flat embroidery suits fine detail and small text; 3D puff embroidery gives a raised, premium look for bold logos. A rubber patch is another option. Extra logos on the side or back are added per location. See our [embroidery service](/services/custom-embroidery) and [custom patches](/services/custom-patches) for details.",
      },
      {
        heading: "Minimums and prices",
        body:
          "The minimum is 30 caps per design. Caps cost $11 each at 30–99 pieces, $9.35 at 100–299 and $7.70 at 300 or more, with one front embroidery included. A sample costs $50, and bulk production takes about 3 weeks after you approve it. All prices are on our [price list](/pricing).",
      },
      {
        heading: "Complete the collection",
        body:
          "Caps are an easy add-on to an apparel order and ship in the same carton. Pair them with [beanies](/products/clothing-streetwear/custom-beanies), [hoodies](/products/clothing-streetwear/custom-hoodies) or a [team kit](/products/sportswear-teamwear/custom-soccer-kits), or browse all [accessories](/collections/accessories).",
      },
    ],
    faqs: [
      {
        question: "What is the minimum order for custom caps?",
        answer: "30 caps per design. Different colours of the same design can be quoted together.",
      },
      {
        question: "Flat or 3D puff embroidery: which should I choose?",
        answer:
          "Flat embroidery is best for detailed logos and small text. 3D puff embroidery raises the logo off the cap and works best with bold, simple shapes and thick letters.",
      },
      {
        question: "How long do custom caps take?",
        answer:
          `The sample is made in 5–7 days and couriered to you. After you approve it, bulk production takes about 3 weeks, then shipping by DHL or FedEx takes ${BUSINESS_CONFIG.airTransit}.`,
      },
    ],
  },

  "custom-beanies": {
    heading: "How custom beanies are made",
    sections: [
      {
        heading: "Knit, colour and fit",
        body:
          "Our beanies are knitted in soft acrylic, cuffed or uncuffed, in your brand colours. Send a Pantone reference or a sample beanie and we match the colour and the fit.",
      },
      {
        heading: "Ways to add your logo",
        body:
          "Choose a woven label sewn onto the cuff for a clean retail look, or embroider the logo directly on the cuff. A patch is also possible. See our [embroidery](/services/custom-embroidery) and [patches](/services/custom-patches) pages.",
      },
      {
        heading: "Minimums and prices",
        body:
          "The minimum is 30 beanies per design. Beanies cost $9 each at 30–99 pieces, $7.65 at 100–299 and $6.30 at 300 or more. A sample costs $50 and bulk production takes about 3 weeks. See all prices on our [price list](/pricing).",
      },
    ],
    faqs: [
      {
        question: "What is the minimum order for custom beanies?",
        answer: "30 beanies per design.",
      },
      {
        question: "Woven label or embroidery on a beanie?",
        answer:
          "A woven label gives a clean, retail look and keeps fine detail sharp. Embroidery directly on the cuff looks more premium for simple, bold logos.",
      },
      {
        question: "Can beanies match our caps and hoodies?",
        answer:
          "Yes. We match beanie colours to your other garments and can ship them together with [caps](/products/clothing-streetwear/custom-embroidered-caps) and apparel in one order.",
      },
    ],
  },

  "custom-sports-socks": {
    heading: "How custom sports socks are made",
    sections: [
      {
        heading: "Logo knitted in, not printed",
        body:
          "Your logo, stripes and colours are knitted into the sock, so the design never fades, cracks or peels in the wash. The cushioned sole adds comfort for training and match days.",
      },
      {
        heading: "Lengths and colours",
        body:
          "Choose crew or calf length and match the colours to your [soccer kit](/products/sportswear-teamwear/custom-soccer-kits), [basketball uniform](/products/sportswear-teamwear/custom-basketball-uniforms) or brand palette. Custom packaging is available for retail.",
      },
      {
        heading: "Minimums and prices",
        body:
          "The minimum is 30 pairs per design. Socks cost $4.50 a pair at 30–99 pairs, $4.05 at 100–299 and $3.69 at 300 or more. A sample costs $50 and bulk production takes about 3 weeks. See our [price list](/pricing).",
      },
    ],
    faqs: [
      {
        question: "What is the minimum order for custom socks?",
        answer: "30 pairs per design.",
      },
      {
        question: "Will the logo fade?",
        answer: "No. The logo is knitted into the sock rather than printed, so it lasts as long as the sock.",
      },
      {
        question: "Can socks be added to a team uniform order?",
        answer:
          "Yes. Most clubs order socks with their kits, matched to the same colours, and they ship together. See [what custom team uniforms cost](/journal/how-much-do-custom-team-uniforms-cost).",
      },
    ],
  },

  "custom-cargo-pants": {
    heading: "How custom cargo pants are made",
    sections: [
      {
        heading: "Fabric and construction",
        body:
          "We cut cargo pants from heavyweight cotton twill or ripstop, with bellows cargo pockets, snap hardware and drawstring hems. Seat and crotch seams are reinforced for everyday wear.",
      },
      {
        heading: "Fits and details",
        body:
          "Choose a relaxed streetwear or skate fit, straight or tapered leg, articulated knees and the pocket layout you want. Send a reference pair and we match the fit. Add your logo with [embroidery](/services/custom-embroidery), [screen printing](/services/custom-screen-printing) or a woven label, or finish them with an [acid or garment-dye wash](/services/acid-wash-garment-dye).",
      },
      {
        heading: "Minimums and prices",
        body:
          "The minimum is 30 pieces per style, with sizes mixed within those 30. Cargo pants cost $32 each at 30–99 pieces, $27.20 at 100–299 and $22.40 at 300 or more. A sample costs $75 and bulk production takes about 4 weeks after approval. See our [price list](/pricing).",
      },
      {
        heading: "Build a full look",
        body:
          "Pair cargos with [heavyweight hoodies](/products/clothing-streetwear/custom-hoodies) and [oversized T-shirts](/products/clothing-streetwear/custom-oversized-t-shirts), or see all [pants and shorts](/collections/pants-shorts) we make.",
      },
    ],
    faqs: [
      {
        question: "What fabric are your cargo pants made from?",
        answer: "Heavyweight cotton twill or ripstop, chosen to suit your style and season.",
      },
      {
        question: "Can you copy the fit of a pair we already sell?",
        answer:
          "Yes. Send us a reference pair and we make a pattern from it, then send a sample for you to approve before production.",
      },
      {
        question: "What is the minimum order for cargo pants?",
        answer: "30 pieces per style, and you can mix sizes within those 30.",
      },
    ],
  },

  "custom-sweatpants": {
    heading: "How custom sweatpants and joggers are made",
    sections: [
      {
        heading: "Heavyweight fleece",
        body:
          "Our sweatpants are cut from 400–420 GSM cotton fleece, with an encased elastic waist, flat cotton drawcords and jersey-lined pockets. The same fleece is used for our [hoodies](/products/clothing-streetwear/custom-hoodies), so matching sets come out the same colour.",
      },
      {
        heading: "Joggers, straight leg or flared",
        body:
          "Choose cuffed jogger ankles or a straight open leg, with a back patch pocket if you want one. For a stacked or flared look, see [flared sweatpants](/products/clothing-streetwear/custom-flared-sweatpants). Matching hoodie-and-pants sets are on our [sweatsuit sets](/products/clothing-streetwear/custom-sweatsuit-sets) page.",
      },
      {
        heading: "Branding",
        body:
          "Add a logo on the leg or hip with flat or [3D puff embroidery](/services/puff-printing), [screen printing](/services/custom-screen-printing) or [DTF printing](/services/dtf-printing), and finish with your own woven labels and packaging.",
      },
      {
        heading: "Minimums and prices",
        body:
          "The minimum is 30 pieces per style, with sizes mixed. Sweatpants cost $26.50 each at 30–99 pieces, $22.53 at 100–299 and $18.55 at 300 or more. A sample costs $70 and bulk production takes 3–4 weeks. See our [price list](/pricing).",
      },
    ],
    faqs: [
      {
        question: "What is the difference between sweatpants and joggers?",
        answer:
          "Joggers have elastic cuffs at the ankle and a tapered leg; sweatpants can have cuffs or a straight open leg. We make both from the same heavyweight fleece.",
      },
      {
        question: "Can the sweatpants match our hoodies?",
        answer: "Yes. We cut and dye them from the same fleece as your hoodies so the colours match.",
      },
      {
        question: "What is the minimum order?",
        answer: "30 pieces per style, with sizes mixed within those 30.",
      },
    ],
  },
};

/** Splits "text [label](/href) more" into text and link parts. */
export function parseLinks(text: string): ({ text: string } | { label: string; href: string })[] {
  const parts: ({ text: string } | { label: string; href: string })[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ label: m[1], href: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** Plain text version (for JSON-LD). */
export const stripLinks = (text: string) => text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
