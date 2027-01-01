import { BUSINESS_CONFIG } from "@/lib/business";
export interface JournalFaqItem {
  question: string;
  answer: string;
}

export const journalFaqs: Record<string, JournalFaqItem[]> = {
  // Shipping clothing from Pakistan to the USA (scripts/blog-best-manufacturers)
  "shipping-clothing-from-pakistan-to-usa": [
    {
      question: "How long does shipping from Pakistan to the USA take?",
      answer:
        "By DHL or FedEx express, about 4 to 7 working days door to door. Sea freight takes about 22 to 26 days port to port and suits very large, non-urgent orders.",
    },
    {
      question: "Do I have to pay import duty when my clothing order arrives?",
      answer:
        "Only if it ships duty unpaid. Gloves Storm's bulk orders to the USA are delivered duty paid: we cover the US import duty, and shipping is included in our prices, so there is nothing to pay at the door.",
    },
    {
      question: "What does delivered duty paid mean?",
      answer:
        "It means the seller pays the import duty and the courier's clearance charges, so the shipment clears customs and is delivered without a bill to the buyer. With duty unpaid terms, the courier collects duty and charges from the buyer before delivery.",
    },
    {
      question: "Is there still an $800 duty-free limit for shipments to the USA?",
      answer:
        "No. The US suspended the $800 de minimis exemption for all countries from August 29, 2025, and a June 2026 rule made the suspension indefinite for shipments arriving by courier and other non-postal modes, so even small shipments can owe duty.",
    },
    {
      question: "Who pays duty on a clothing sample from Gloves Storm?",
      answer:
        "Samples go straight to you by express courier for speed, and any US duty on a sample is paid by you on arrival. If you prefer, we can send your sample duty paid; it takes a little longer.",
    },
  ],
  // Embroidery vs chenille vs puff print vs screen print (scripts/blog-best-manufacturers)
  "embroidery-vs-chenille-vs-puff-print-vs-screen-print": [
    {
      question: "Which is cheaper, embroidery or screen print?",
      answer:
        "Screen print is usually the cheapest for large designs with a few colors. At Gloves Storm one screen print or embroidery location is included in the garment price; an extra screen print location adds $1.00 a piece and an extra embroidery location $1.50.",
    },
    {
      question: "How much does chenille cost on a custom garment?",
      answer:
        "A chenille patch adds $3.00 a piece on Gloves Storm's 2026–27 price list, with large back patches quoted from your artwork. Our varsity jackets include chenille patches in their price, from $60 at 30 jackets.",
    },
    {
      question: "How small can embroidered text be?",
      answer:
        "Text smaller than about 5 mm (0.2 inch) tall doesn't stitch cleanly, and very thin lines need to be thickened. A typical embroidered chest logo is 3 to 4 inches wide.",
    },
    {
      question: "Is 3D puff print the same as puff embroidery?",
      answer:
        "No. Puff print is a screen print with an additive that rises in the heat, for larger wordmarks on hoodies and tees. Puff embroidery stitches thread over foam for a harder, sharper raised logo, mostly on caps and chest logos. Both cost $2.00 per location at Gloves Storm.",
    },
    {
      question: "Which decoration lasts the longest?",
      answer:
        "Embroidery and sewn-on chenille last the longest and usually outlive the garment. Plastisol screen print is also very durable. Puff print holds up well but needs bold shapes and a heavier garment.",
    },
  ],
  // Custom clothing sample cost (scripts/blog-best-manufacturers)
  "custom-clothing-sample-cost": [
    {
      question: "How much does a custom clothing sample cost?",
      answer:
        "From an overseas factory a sample usually costs about $50 to $160; US guides put domestic samples at $150 to $400 or more per garment, often plus a pattern fee. At Gloves Storm a hoodie sample is $70 to $80 all-in, including pattern, fabric, decoration, making and express courier to the USA.",
    },
    {
      question: "Is the sample fee refunded or credited?",
      answer:
        "It depends on the manufacturer, so ask in writing. At Gloves Storm the sample fee is credited against your bulk order, so the sample costs nothing extra once you order.",
    },
    {
      question: "Why does a sample cost more than a bulk piece?",
      answer:
        "A sample includes the pattern making, small amounts of fabric and trims, decoration setup, one-off sewing and express shipping, which in bulk are spread over hundreds of pieces.",
    },
    {
      question: "Do I pay import duty on a clothing sample?",
      answer:
        "Gloves Storm sends samples by express courier for speed, so any US duty on a sample is paid on arrival; a slower duty-paid service is available on request. Bulk orders to the USA always ship duty-paid, with the duty covered by us.",
    },
    {
      question: "How long does a custom clothing sample take?",
      answer:
        "At Gloves Storm a sample is made in 5 to 7 days and then takes 4 to 7 working days by DHL or FedEx to the USA. US guides put domestic sample development at two to four weeks.",
    },
  ],
  // Reversible basketball uniforms (scripts/blog-best-manufacturers)
  "best-reversible-basketball-uniform-manufacturers": [
    {
      question: "How much do custom reversible basketball uniforms cost?",
      answer:
        "From a factory, a fully sublimated reversible jersey and shorts set costs about $27 to $33 at 30 to 300 sets. Gloves Storm charges $33 a set for 30 to 99, $29.70 for 100 to 299 and $27.06 for 300 or more, with names and numbers on both sides, shipping to the USA included and bulk orders shipped duty-paid. US online team stores list reversible sets at about $60 to $93.",
    },
    {
      question: "Is a reversible basketball uniform cheaper than two uniforms?",
      answer:
        "Usually, yes. At Gloves Storm one reversible set costs $33 at 30 to 99 sets, while a home and an away single-layer uniform cost $23 each, or $46 together, so a reversible saves about $13 a player.",
    },
    {
      question: "What is the minimum order for reversible basketball uniforms?",
      answer:
        "It depends on the maker: some online stores sell a single uniform, others start at 12 jerseys per team, and factories usually start at about 30 sets. Gloves Storm's minimum is 30 sets per design, with youth and adult sizes mixed.",
    },
    {
      question: "Are reversible basketball jerseys hot to play in?",
      answer:
        "They are warmer than single-layer jerseys because they have two layers of fabric. A light, open mesh on both sides keeps them comfortable for youth and rec games; many varsity and college teams still prefer a single-layer game uniform.",
    },
    {
      question: "How long does it take to make custom reversible basketball uniforms?",
      answer:
        "At Gloves Storm a sample set takes 5 to 7 days, bulk production about 3 weeks after sample approval, and air shipping 4 to 7 working days to the USA. Plan about five to six weeks before your first game.",
    },
  ],
  // Hoodie GSM guide (scripts/blog-best-manufacturers)
  "hoodie-gsm-guide": [
    {
      question: "What is a good GSM for a hoodie?",
      answer:
        "For most clothing brands, 350 to 400 GSM is the safest choice: warm, with enough structure for a regular fit. 280 GSM suits gym and warm-weather hoodies, and 450 to 500 GSM suits premium, boxy streetwear hoodies.",
    },
    {
      question: "What is the difference between a 280, 350 and 465 GSM hoodie?",
      answer:
        "A 280 GSM hoodie (about 8.3 oz) is soft, flexible and close-fitting. A 350 GSM hoodie (about 10.3 oz) is warm with some structure. A 465 GSM hoodie (about 13.7 oz) is thick and structured, stands away from the body and suits boxy fits.",
    },
    {
      question: "How do you convert hoodie ounces to GSM?",
      answer:
        "Multiply ounces per square yard by about 33.9 to get grams per square meter. For example, a 12 oz hoodie is about 407 GSM and a 14 oz hoodie about 475 GSM.",
    },
    {
      question: "What GSM is a heavyweight hoodie?",
      answer:
        "Most brands call a hoodie heavyweight from about 400 to 450 GSM and up. Gloves Storm's heavyweight hoodie is 450 to 500 GSM French terry with a boxy fit, from $35 at 30 pieces.",
    },
    {
      question: "How can I check a hoodie's GSM?",
      answer:
        "Cut a 10 by 10 cm square of the fabric and weigh it on a scale that reads to 0.1 g, then multiply the grams by 100. Always ask the factory for the finished GSM after dyeing and washing, not the raw fabric weight.",
    },
  ],
  // Best fight shorts manufacturers (scripts/blog-best-manufacturers)
  "best-fight-shorts-manufacturers": [
    {
      question: "How much do custom MMA shorts cost to make?",
      answer:
        "From a factory, custom sublimated MMA shorts cost about $14 to $17 a pair at 30 to 300 pairs. Gloves Storm charges $17 a pair for 30 to 99, $15.30 for 100 to 299 and $13.94 for 300 or more, with shipping to the USA included and bulk orders shipped duty-paid. One-off custom pairs from no-minimum services cost roughly $35 to $100.",
    },
    {
      question: "What is the minimum order for custom fight shorts?",
      answer:
        "It depends on the maker. Some services make a single custom pair; factories usually start at 30 to 50 pairs per design. Gloves Storm's minimum is 30 pairs per style, with sizes mixed.",
    },
    {
      question: "What is the difference between MMA shorts and Muay Thai shorts?",
      answer:
        "MMA shorts are longer board-style shorts in stretch polyester with a velcro and drawcord closure and a split side or stretch gusset for kicks. Muay Thai shorts are much shorter and wider, usually satin, with a high elastic waistband and side slits.",
    },
    {
      question: "What fabric is best for MMA shorts?",
      answer:
        "Polyester with a 4-way stretch panel is the standard, because it takes sublimation printing, dries quickly and lets fighters kick and sprawl. Satin is used for Muay Thai shorts and boxing trunks.",
    },
    {
      question: "How long does it take to get custom fight shorts made?",
      answer:
        "At Gloves Storm, a first order takes about 6 to 7 weeks: a mockup in 48 hours, a sample in 5 to 7 days plus 4 to 7 working days by courier, 3 weeks of production after approval and 4 to 7 working days of delivery to the USA.",
    },
    {
      question: "Is the sample fee refunded?",
      answer:
        "At Gloves Storm, the fight shorts sample costs $60 to $65 including express courier, and the fee is credited against your bulk order. Samples go by express courier, so any US duty on a sample is paid on arrival unless you ask for slower duty-paid delivery.",
    },
  ],

  // Best custom tracksuit and sweatsuit manufacturers (scripts/blog-best-manufacturers)
  "best-custom-tracksuit-sweatsuit-manufacturers": [
    {
      question: "What is the difference between a tracksuit and a sweatsuit?",
      answer:
        "A sweatsuit is a hoodie or sweatshirt with matching sweatpants in cotton-rich fleece or French terry, popular with streetwear brands. A tracksuit is a full-zip track jacket with track pants in polyester tricot or sublimated polyester, popular with teams and clubs.",
    },
    {
      question: "How much does a custom sweatsuit cost to make?",
      answer:
        "At Gloves Storm, a 400 GSM fleece sweatsuit set (hoodie and pants) costs $58 a set for 30 to 99 sets, $49.30 for 100 to 299 and $40.60 for 300 or more, with one logo and shipping to the USA included. Bulk orders to the USA ship duty-paid.",
    },
    {
      question: "How much do custom team tracksuits cost?",
      answer:
        "At Gloves Storm, a team tracksuit (jacket and pants) with an embroidered or printed crest costs $39 a set for 30 to 99, $35.10 for 100 to 299 and $31.98 for 300 or more.",
    },
    {
      question: "What is the minimum order for custom sweatsuits?",
      answer:
        "Published minimums range from no minimum for decorated blanks to 100 pieces per design and colour at many cut-and-sew factories. Gloves Storm's minimum is 30 sets per style, with sizes mixed.",
    },
    {
      question: "How do I make sure the top and pants match in color?",
      answer:
        "Ask the manufacturer to cut both pieces from the same fabric dye lot, to use pre-shrunk fabric, and to send photos of the top and bottom side by side in daylight before the bulk order ships.",
    },
    {
      question: "What GSM should a sweatsuit be?",
      answer:
        "About 350 to 400 GSM fleece is a comfortable all-season set, and 450 GSM or heavier gives the thick, structured feel many streetwear brands want.",
    },
  ],

  // 1. Top 10 Low MOQ Clothing Manufacturers for Startups (2026)
  "low-moq-clothing-manufacturers-for-startups": [
    {
      question: "What is the best low MOQ clothing manufacturer for a startup?",
      answer:
        "It depends on your product. Gloves Storm suits sportswear, gym wear, and streetwear from 30 pieces per style. Hawthorn and Affix suit casual wear and private label basics from about 50 pieces. Always confirm the MOQ in writing.",
    },
    {
      question: "What is a good MOQ for a new clothing brand?",
      answer:
        "50 to 200 pieces per design is the startup-friendly zone. Divide it across sizes and colours to see how much of each variant you must sell.",
    },
    {
      question: "How much does a clothing sample cost?",
      answer:
        "Typically $50 to $300+, depending on complexity. Ask whether the fee is credited toward your first bulk order.",
    },
    {
      question: "How long does low MOQ production take?",
      answer:
        "Allow 4 to 6 months from first contact to sellable stock. Sampling alone can take 5 days to 4 weeks depending on the factory.",
    },
    {
      question: "Is a low MOQ always more expensive per piece?",
      answer:
        "Usually yes, by roughly 15 to 25% in some cases, because setup costs are spread over fewer garments. The trade-off is lower inventory risk.",
    },
    {
      question: "Can I start with no tech pack?",
      answer:
        "Yes. A clear sketch with measurements and fabric notes is enough to start a conversation. A tech pack makes quotes more accurate.",
    },
    {
      question: "Do low MOQ factories offer private labelling?",
      answer:
        "Most do. Confirm whether woven neck labels, hang tags and packaging are included in the unit price or billed separately.",
    },
  ],

  // 2. How to Find the Right Private Label Clothing Manufacturer for Your Brand in 2026
  "private-label-clothing-manufacturer-guide": [
    {
      question: "What is the typical MOQ for a private label clothing manufacturer?",
      answer:
        "MOQ varies significantly between manufacturers. At Gloves Storm, our MOQ starts from 30 pieces per style for most product categories including gym wear, streetwear and sportswear. Larger factories in China and Bangladesh typically require 300–500 pieces minimum, which makes them less suitable for brands that are launching or testing new styles.",
    },
    {
      question: "How long does it take to manufacture private label clothing?",
      answer:
        `From confirmed order to delivery, plan for about 4–6 weeks on a first order. That covers sampling (${BUSINESS_CONFIG.sampleLeadTime}), your sample approval, bulk production (${BUSINESS_CONFIG.bulkLeadTime} depending on the product) and air shipping (${BUSINESS_CONFIG.airTransit}). Repeat orders where the sample is already approved typically move in 3–4 weeks.`,
    },
    {
      question: "How much does private label clothing manufacturing cost?",
      answer:
        "Cost depends on product category, fabric, construction complexity and volume. As a general benchmark: custom gym wear leggings typically range from $7–$14 per unit, custom hoodies $9–$18 per unit, and custom team jerseys $5–$12 per unit, depending on spec and order size. Always request a formal quote with fabric specs included before committing to any price.",
    },
    {
      question: "Do I need a tech pack to work with a private label manufacturer?",
      answer:
        "For OEM manufacturing, a tech pack is strongly recommended because it defines the exact fit, dimensions, fabric weight and stitching specifications. However, if you are starting without a formal tech pack, a high-resolution reference garment, detailed sketches, and a target size chart are often enough to begin sample development.",
    },
    {
      question: "What is the difference between OEM, ODM and private label?",
      answer:
        "OEM means the factory produces your custom design to your exact specs. ODM means the manufacturer designs the garment and you brand it. Private label is the broad business model where garments carry your brand labels, tags and packaging regardless of whether developed via OEM or ODM.",
    },
    {
      question: "Can a private label manufacturer handle custom branding, labels and tags?",
      answer:
        "Yes. Complete private labeling includes woven neck labels, satin wash care labels, hang tags, polybag packaging, and custom-branded shipping cartons. Confirm upfront whether label development fees are one-time setup costs or included in unit pricing.",
    },
    {
      question: "Is it risky to work with a manufacturer in Pakistan?",
      answer:
        "Manufacturing in Pakistan — specifically Sialkot — carries no more risk than sourcing from China or Bangladesh, provided you follow the same due diligence process. Sialkot is one of the world's most established manufacturing hubs for sports goods and apparel. Brands including Adidas, Nike and Puma have sourced from Sialkot for decades. The key is working directly with a verified factory, getting everything in writing and always sampling before bulk.",
    },
    {
      question: "What payment terms are standard for a private label clothing manufacturer?",
      answer:
        "Industry-standard payment terms are 30–50% deposit to begin production and the remaining balance paid before shipment or upon presentation of shipping documents. Full upfront payment before sampling is not standard practice among reputable manufacturers and should be viewed as a risk factor.",
    },
  ],

  // 3. Custom Gym Wear Manufacturer Guide
  "custom-gym-wear-manufacturer-guide": [
    {
      question: "What is the minimum order quantity for custom gym wear?",
      answer:
        "At Gloves Storm, our minimum order for custom gym wear — including leggings, sports bras, shorts and training tops — starts from 30 pieces per style. That is enough to stock a range of sizes for a genuine product launch without committing to volume you cannot move. Some manufacturers in China require 300–500 pieces minimum, which is not viable for most brands starting out.",
    },
    {
      question: "What fabrics do you use for custom gym leggings?",
      answer:
        "Our standard fabric for gym leggings is an 80/20 nylon-spandex blend at 220–240 GSM, which provides four-way stretch, excellent shape retention and a premium hand feel. We also offer polyester-spandex and cotton-spandex alternatives depending on the product brief and price point. All fabrics can be matched to your target spec on request.",
    },
    {
      question: "Can you manufacture gym wear with my own branding?",
      answer:
        "Yes. We are a full private label manufacturer. Every garment is produced with your custom woven neck label, your hang tag, your branding on any print or embroidery elements, and your packaging. Your customer receives the product as a product of your brand — our name appears nowhere.",
    },
    {
      question: "How do I prevent my leggings from being see-through?",
      answer:
        "Sheerness in leggings is almost always a fabric weight issue. A minimum of 200 GSM in nylon-spandex provides adequate opacity for most body types. We conduct a squat test on every sample before sign-off — if the fabric pulls sheer under stretch, we increase the weight before moving to bulk. This is standard in our QC process and not something you should have to ask for specifically.",
    },
    {
      question: "Can you produce custom sports bras to match leggings?",
      answer:
        "Yes. Matching sets — a coordinated legging and sports bra in the same fabric, colourway and design — are one of our most popular product types for gym wear brands. We can produce co-ord sets from the same production run to ensure consistent colour matching between pieces.",
    },
    {
      question: "Do you offer eco-friendly or sustainable gym wear manufacturing?",
      answer:
        "We offer recycled polyester (rPET) fabric options for brands committed to more sustainable production. These carry a small premium over virgin fabric but are increasingly important for brands targeting the UK and European market where sustainability is a stronger purchase driver. Ask about this option when requesting your quote.",
    },
    {
      question: "What is the lead time from order confirmation to delivery in the USA?",
      answer:
        `For first orders including sampling, plan for approximately 4–6 weeks from order confirmation to delivery at your US address. This breaks down as follows: pre-production sample (5–7 working days), sample review and approval (your timeline), bulk production (2–6 weeks, depending on the product), and DDP air freight to USA (${BUSINESS_CONFIG.airTransit}). Repeat orders where samples are already approved typically move in 3–4 weeks.`,
    },
  ],

  // 4. Custom Team Uniforms Ordering Guide
  "custom-team-uniforms-manufacturer-guide": [
    {
      question: "What is the minimum order for custom team uniforms?",
      answer:
        "At Gloves Storm, we accept team uniform orders from 30 pieces, which covers most club-level teams with squad rotation. For American football specifically, where the uniform involves more components (jersey, pants, optional accessories), minimum quantities start from 25 sets. We can discuss smaller quantities for specific circumstances — contact us with your requirements.",
    },
    {
      question: "Can we order different sizes for each player?",
      answer:
        "Yes — and this is standard practice for team orders. We produce every jersey to individual player spec: each player's name, number and size is cut, printed and confirmed against your roster sheet before packing. There is no additional charge for size variation within the order.",
    },
    {
      question: "How do you handle colour matching for team colours?",
      answer:
        "We match to Pantone references as standard. If your team colours are defined in Pantone (which most established clubs and schools will have documented), we match to those references across all sublimation printing. For teams that do not have Pantone references, we can match from physical samples — a swatch of existing team coloured material, for example — or from high-resolution photographs in controlled lighting.",
    },
    {
      question: "Can we include sponsor logos on the uniforms?",
      answer:
        "Yes. Sponsor logos are treated the same as any other design element in the sublimation print. Provide the sponsor logo as a vector file (AI or SVG), confirm the placement position and size on the design proof, and it will be included in the finished garment at no additional charge. Embroidered sponsor patches are also available as an alternative application method if the brand specification requires it.",
    },
    {
      question: "What is the lead time for a full team uniform order?",
      answer:
        `For a first order including pre-production sampling: 4–6 weeks from confirmed order to delivery at your address. This covers: sample production and approval (approximately 5–7 working days sampling plus your review), bulk production (2–6 weeks, depending on the product), and DDP air freight to the USA or UK (${BUSINESS_CONFIG.airTransit}). Repeat orders for the same team with existing samples approved typically move in 3–4 weeks.`,
    },
    {
      question: "Can you ship directly to multiple team locations or club addresses?",
      answer:
        "Yes. If your team order needs to be delivered to multiple addresses — for example, coaching staff at one location and players collecting from another — we can split-pack and ship accordingly. Discuss your delivery requirements when confirming the order and we will accommodate where feasible. Additional shipping costs apply for multi-destination delivery.",
    },
    {
      question: "Do you provide size charts for team uniform ordering?",
      answer:
        "Yes — we provide detailed size charts for every product category before order confirmation. For team orders, we strongly recommend distributing these size charts to players and collecting individual size preferences rather than estimating — it eliminates the most common post-delivery problem of jerseys that do not fit correctly.",
    },
    {
      question: "What sports do you manufacture team uniforms for?",
      answer:
        "We manufacture team uniforms for American football, soccer, basketball, baseball, volleyball, rugby, cricket, hockey and athletics. We also produce training kits, tracksuits and warm-up sets for any sport. If your sport or product type is not listed here, contact us — if it involves sportswear construction, we can almost certainly help.",
    },
  ],

  // 5. OEM vs ODM vs Private Label Guide
  "oem-vs-odm-vs-private-label-clothing-manufacturing-guide": [
    {
      question: "What is the primary difference between OEM and ODM?",
      answer:
        "Under the OEM (Original Equipment Manufacturer) model, you provide the complete design, CAD patterns, and tech pack, and the factory builds it to your exact specifications. Under ODM (Original Design Manufacturer), the factory develops or provides pre-existing designs from their catalog, and you apply your custom branding.",
    },
    {
      question: "Which model is best for a startup clothing brand?",
      answer:
        "If you have a distinctive aesthetic or proprietary fit, OEM is the superior path because you own all intellectual property. If speed to market and lower upfront design costs are your primary constraints, ODM or white label enables you to launch rapidly with proven silhouettes.",
    },
    {
      question: "Who owns the intellectual property (IP) in OEM production?",
      answer:
        "In OEM manufacturing, the brand owns all designs, tech packs, grading rules, and artwork. A reputable OEM factory like Gloves Storm signs a non-disclosure agreement (NDA) guaranteeing your designs will never be produced for third parties.",
    },
    {
      question: "What does CMT mean compared to Full-Package (FPP)?",
      answer:
        "CMT stands for Cut, Make, Trim, where the brand supplies all fabric and trims, and the factory only cuts and sews. Full-Package Production (FPP) is turnkey: the factory sources the yarn, knits the fabric, handles dyeing, cutting, sewing, branding, and export logistics.",
    },
    {
      question: "What is Gloves Storm's production model?",
      answer:
        "Gloves Storm operates as a full-service OEM and Private Label factory. We offer end-to-end Full-Package Production (FPP), milling custom fabrics to your exact GSM requirements, custom dyeing, cutting, sewing, and applying full custom retail packaging.",
    },
  ],

  // 6. Mastering 450 GSM French Terry Luxury Streetwear Guide
  "mastering-450-gsm-french-terry-luxury-streetwear-guide": [
    {
      question: "What makes 450 GSM French Terry ideal for luxury streetwear?",
      answer:
        "450 GSM (grams per square meter) French Terry offers a heavyweight, architectural drape that holds its boxy silhouette independently on the body without sagging. The combed cotton exterior provides a smooth surface for high-density screen printing and embroidery, while the looped interior provides breathable insulation.",
    },
    {
      question: "What is the difference between loopback French Terry and fleece?",
      answer:
        "Loopback French Terry features unbrushed circular loops on the reverse side, allowing airflow and moisture absorption. Brushed fleece runs those loops through mechanical wire brushes to create a fuzzy, napped interior that traps heat but can pill over time.",
    },
    {
      question: "How do you prevent heavyweight cotton hoodies from shrinking?",
      answer:
        "Shrinkage is controlled through pre-shrinking and organic enzyme washing of fabric rolls before laser cutting. At Gloves Storm, every roll of 450 GSM terry undergoes industrial pre-wash cycles, ensuring residual shrinkage is maintained below 2% across commercial washing.",
    },
    {
      question: "Can 450 GSM fabric support 3D puff embroidery without puckering?",
      answer:
        "Yes. Because 450 GSM French Terry is a high-density, tightly knit fabric, it serves as the premier canvas for 15,000+ stitch 3D puff embroidery, chenille patches, and heavy tackle twill without buckling or pulling at the seams.",
    },
    {
      question: "What is the MOQ for custom-milled 450 GSM French Terry at Gloves Storm?",
      answer:
        "We offer stock-colorway 400–450 GSM French Terry starting from just 30 pieces per style. Custom Pantone-dyed fabric runs typically start from 100 pieces per colorway.",
    },
  ],

  // 7. From Tech Pack to Bulk Production Blueprint
  "from-tech-pack-to-bulk-production-oem-manufacturing-guide": [
    {
      question: "What essential elements must be included in an apparel tech pack?",
      answer:
        "A production-ready tech pack must include: technical flat sketches (front and back), measurement specification sheet with tolerances, bill of materials (BOM), fabric construction and GSM, Pantone color codes, print/embroidery placement diagrams, and label/packaging instructions.",
    },
    {
      question: "What are acceptable manufacturing tolerances in apparel production?",
      answer:
        "Standard commercial manufacturing tolerance is +/- 0.5 inches (1.27 cm) on critical dimensions like chest width and body length for knits, and +/- 0.25 inches for woven collars. These tolerances are defined in your approved spec sheet prior to bulk cutting.",
    },
    {
      question: "How many sample iterations are typical before bulk approval?",
      answer:
        "Most new styles require 1 to 2 sample rounds: a proto-sample for fit and construction verification, followed by a final Pre-Production (PP) sample in the exact bulk fabric and branding for formal sign-off.",
    },
    {
      question: "What Quality Control standard does Gloves Storm use?",
      answer:
        "We enforce ISO-standard AQL 2.5 (Acceptable Quality Limit) for all export shipments. This involves rigorous inline inspections during stitching, followed by 100% pre-packaging audits covering dimensional accuracy, seam burst pressure, and cosmetic finishing.",
    },
    {
      question: "Can Gloves Storm create a tech pack if I only have a sample or sketch?",
      answer:
        "Yes. Our in-house digital CAD pattern makers can reverse-engineer a physical sample garment or translate your Illustrator vector mockups and measurement notes into a professional factory-grade tech pack.",
    },
  ],

  // 8. Private Label Activewear Manufacturer Guide
  "private-label-activewear-manufacturer-guide": [
    {
      question: "What is a private label activewear manufacturer?",
      answer:
        "A factory that makes activewear such as leggings, sports bras, and gym tops and finishes it with your brand's labels, logos, and packaging, so you can sell it as your own.",
    },
    {
      question: "What is the MOQ for private label activewear at Gloves Storm?",
      answer:
        "30 pieces per style and color. Confirm the exact number for your product in writing.",
    },
    {
      question: "How do you make sure leggings are squat-proof?",
      answer:
        "We make leggings at 240 to 280 GSM in a dense double-knit interlock and test every production lot with a 90-degree bend light-box opacity test before cut panels are approved.",
    },
    {
      question: "Why is flatlock stitching used in activewear?",
      answer:
        "Flatlock seams lie flat against the skin and stretch with the fabric, which reduces chafing during running, cycling, and heavy lifting.",
    },
    {
      question: "What is the difference between nylon and polyester blends for gym wear?",
      answer:
        "Nylon with elastane is softer and resists pilling, which suits premium leggings and bras. Polyester with elastane dries quickly and holds prints well, which suits printed and training pieces.",
    },
    {
      question: "Which branding methods work best on activewear?",
      answer:
        "Silicone heat transfers, tagless heat-sealed labels, and jacquard waistbands all stretch with the fabric. Woven labels suit hoodies and joggers.",
    },
    {
      question: "Can you make private label gym clothes and athleisure as well as leggings?",
      answer:
        "Yes. We make sports bras, tops, shorts, hoodies, joggers, and matching sets.",
    },
    {
      question: "Do you ship private label activewear to the UK?",
      answer:
        "Yes. Shipping to the UK is included, duty-paid delivery is available and we confirm the terms on your quote. Air delivery takes about 4 to 7 working days.",
    },
  ],

  // 9. Custom Team Uniforms Manufacturer USA Guide
  "custom-team-uniforms-manufacturer-usa-guide": [
    {
      question: "Why is dye sublimation preferred over screen printing for team uniforms?",
      answer:
        "Dye sublimation infuses Italian eco-solvent inks directly into the polyester filament under 210°C heat and pneumatic pressure. The design becomes part of the yarn itself, guaranteeing colors, numbers, and sponsor logos will never crack, peel, fade, or obstruct athletic breathability.",
    },
    {
      question: "What fabrics are used for American football vs basketball jerseys?",
      answer:
        "Football jerseys require 280–300 GSM Heavyweight Dazzle polyester with reinforced 4-way stretch poly-spandex mesh across the yoke to withstand tackle impact. Basketball jerseys use ultra-lightweight 160–180 GSM micro-birdseye mesh with antibacterial hydro-wicking properties.",
    },
    {
      question: "Are sizing specs calibrated for American athletic standards?",
      answer:
        "Yes. All CAD patterns at Gloves Storm are calibrated to North American athletic sizing (Youth S–XL and Adult S–5XL) with generous shoulder room, proper sleeve drops, and athletic taper.",
    },
    {
      question: "How does DDP shipping work for team uniforms exported to the USA?",
      answer:
        "Under DDP (Delivered Duty Paid) terms, Gloves Storm manages US Customs entry, pays all import tariffs and duties, and delivers shipments via air express (DHL/FedEx) straight to your school, league, or warehouse door with zero unexpected fees.",
    },
    {
      question: "Can tackle twill and embroidery be combined with sublimation?",
      answer:
        "Yes. We specialize in hybrid performance construction: full dye-sublimated jersey bodies paired with multi-layer zigzag tackle twill numbers, metallic embroidery, and custom embroidered varsity patches.",
    },
  ],

  // Pakistan vs China Clothing Manufacturers
  "pakistan-vs-china-clothing-manufacturer": [
    {
      question: "Is Pakistan cheaper than China for clothing manufacturing?",
      answer:
        "It depends on the product and where you sell. Compare landed cost: unit price plus freight and import duty. Cotton garments sold into the EU or UK often come out well from Pakistan because of trade preferences, while Section 301 tariffs raise the cost of many Chinese garments sold into the USA.",
    },
    {
      question: "Do Pakistani clothing manufacturers accept small orders?",
      answer:
        "Many do. Sialkot factories are used to small teamwear runs. Gloves Storm starts at 30 pieces per style, split across sizes and colors.",
    },
    {
      question: "What does Pakistan manufacture best?",
      answer:
        "Cotton fleece and jersey garments such as heavyweight hoodies and tees, sublimated team uniforms, and gym wear. China is usually stronger for complex technical outerwear and very large volumes.",
    },
    {
      question: "How long does production take in Pakistan?",
      answer:
        "At Gloves Storm, samples take 5 to 7 working days and bulk production takes 2 to 6 weeks after sample approval, depending on the product. Courier delivery to the USA, UK or EU takes 4 to 7 working days.",
    },
  ],

  // BJJ Rash Guard Manufacturer Guide
  "bjj-rash-guard-manufacturer-guide": [
    {
      question: "What fabric is best for a BJJ rash guard?",
      answer:
        "Nylon-spandex, around 80/20 and about 200 GSM. Nylon resists abrasion better than polyester, and the spandex gives 4-way stretch with good recovery.",
    },
    {
      question: "What is the minimum order for custom rash guards?",
      answer:
        "Gloves Storm makes custom rash guards from 30 pieces per design, with short and long sleeve available on the same MOQ.",
    },
    {
      question: "Will the print crack or peel?",
      answer:
        "Not with dye-sublimation. The ink dyes the fibers instead of sitting on top, so designs stay sharp under repeated stretching and washing.",
    },
    {
      question: "Can you make ranked rash guards for IBJJF competition?",
      answer:
        "Yes. We build the belt rank color into the sublimated design. Share the current federation rule for rank color coverage, and approve the layout on your sample before bulk production.",
    },
  ],

  // How Much Does It Cost to Make a Hoodie?
  "how-much-does-it-cost-to-make-a-hoodie": [
    {
      question: "How much does it cost to make a custom hoodie?",
      answer:
        "At Gloves Storm a 450–500 gsm heavyweight hoodie costs $35 per piece at 30–99 pieces, $29.75 at 100–299 and $28 at 300+, including one print or embroidery. A 350–400 gsm pullover hoodie starts at $32.",
    },
    {
      question: "What is the minimum order for custom hoodies?",
      answer: "30 pieces per style, and sizes can be mixed within the 30.",
    },
    {
      question: "How much does a hoodie sample cost?",
      answer:
        `$70 to $80 all-in, covering pattern, fabric, making, your branding and express courier. Samples are made in 5–7 days and arrive in ${BUSINESS_CONFIG.airTransit}.`,
    },
    {
      question: "Does the price include shipping?",
      answer:
        "Yes. Our prices include shipping to the USA, and bulk orders to the USA are delivered duty paid: we cover the US import duty. Samples go by express courier for speed, and any US duty on a sample is paid on arrival unless you ask for duty-paid delivery, which takes a little longer.",
    },
  ],
  "how-much-do-custom-team-uniforms-cost": [
    {
      question: "How much does a custom soccer uniform cost?",
      answer:
        "At Gloves Storm a sublimated soccer kit (jersey + shorts) costs $21 per set at 30–99 sets, $18.90 at 100–299 and $17.22 at 300+, with names, numbers, crest and sponsors included. Matching socks add $4.50 a pair.",
    },
    {
      question: "How much does a custom basketball uniform cost?",
      answer:
        "A sublimated basketball jersey and shorts cost $23 per set at 30–99 sets, $20.70 at 100–299 and $18.86 at 300+. A reversible basketball uniform starts at $33 per set.",
    },
    {
      question: "What is the minimum order for custom team uniforms?",
      answer:
        "30 pieces per design. Sizes, names and numbers can all be different within those 30, and two small teams can share one design to reach the minimum together.",
    },
    {
      question: "How much does a team uniform sample cost?",
      answer:
        `$60 to $100 all-in depending on the uniform, covering pattern, fabric, printing, making and express courier. Samples are made in 5–7 days and arrive in ${BUSINESS_CONFIG.airTransit}.`,
    },
    {
      question: "How long does it take to make team uniforms?",
      answer:
        "Sublimated uniforms take 2–3 weeks after sample approval, and American football and ice hockey jerseys about 3 weeks. Plan for 6–8 weeks in total from sample to delivery.",
    },
    {
      question: "Do the prices include shipping and import duties?",
      answer:
        "Yes for the USA: prices include shipping, and bulk orders are delivered duty paid, so we cover the US import duty. Any US duty on a sample is paid on arrival unless you ask for duty-paid delivery. For the UK and Europe, shipping is included and duty-paid delivery is available; we confirm the terms on your quote.",
    },
  ],
  "custom-soccer-uniforms-guide": [
    {
      question: "How much does a custom soccer kit cost?",
      answer:
        "A sublimated soccer kit (jersey + shorts) costs $21 per set at 30–99 sets, $18.90 at 100–299 and $17.22 at 300+, with names, numbers, crest and sponsors included. A jersey alone starts at $13.",
    },
    {
      question: "Are names and numbers included on custom soccer jerseys?",
      answer:
        "Yes. Every soccer kit is fully sublimated, so each player's name and number, your crest and sponsor logos are included at no extra cost.",
    },
    {
      question: "Do goalkeepers need a different kit?",
      answer:
        "Yes. Law 4 of the Laws of the Game requires goalkeepers to wear colors that stand out from the other players and the referee. Our padded goalkeeper kits cost $27 a set at 30–99 sets.",
    },
    {
      question: "What is the minimum order for custom soccer uniforms?",
      answer: "30 sets per design. Sizes, names and numbers can all be different within those 30.",
    },
  ],
  "custom-basketball-uniforms-guide": [
    {
      question: "How much does a custom basketball uniform cost?",
      answer:
        "A sublimated basketball jersey and shorts cost $23 per set at 30–99 sets, $20.70 at 100–299 and $18.86 at 300+, with names and numbers included.",
    },
    {
      question: "What is a reversible basketball uniform?",
      answer:
        "A uniform made from two layers of mesh, each with its own design, names and numbers, so one set gives you two looks. Reversibles cost $33 per set at 30–99 sets.",
    },
    {
      question: "What sizes are available for basketball uniforms?",
      answer:
        "From youth extra small to adult 5XL, mixed freely within each order. Sizes 4XL and above carry a 10% surcharge.",
    },
    {
      question: "How long do custom basketball uniforms take?",
      answer:
        `Samples take 5–7 days to make plus ${BUSINESS_CONFIG.airTransit} by courier. Bulk production takes 2–3 weeks after approval, or about 3 weeks for reversibles.`,
    },
  ],
  "custom-baseball-uniforms-guide": [
    {
      question: "How much does a custom baseball uniform cost?",
      answer:
        "A button-front jersey costs $22 and pants $19 at 30–99 pieces, so a full uniform is $41 per player. It drops to $36.90 at 100–299 and $33.62 at 300+.",
    },
    {
      question: "What baseball jersey styles can I order?",
      answer:
        "Full-button, two-button (Henley) and pullover V-neck jerseys, all with optional contrast piping on the placket, collar and sleeves.",
    },
    {
      question: "Is the team script sublimated or stitched?",
      answer:
        "Sublimated script and numbers are included in the price. Stitched tackle twill is also available and is quoted per design.",
    },
    {
      question: "Can you make softball uniforms too?",
      answer: "Yes. The same jerseys and pants are used for softball teams, with the same prices and 30-piece minimum.",
    },
  ],
  "custom-american-football-uniforms-guide": [
    {
      question: "How much does a custom American football uniform cost?",
      answer:
        "A game jersey costs $25 and game pants $29 at 30–99 pieces, so a full uniform is $54 per player. It drops to $48.60 at 100–299 and $44.28 at 300+.",
    },
    {
      question: "Is sublimation or tackle twill better for football jerseys?",
      answer:
        "Sublimation is lighter, allows any design and is included in the price. Tackle twill gives the classic stitched look and is quoted per design. Many teams combine a sublimated jersey with tackle twill numbers.",
    },
    {
      question: "Do the football pants have pad pockets?",
      answer: "Yes. Our game pants are made from four-way stretch fabric with internal pockets for thigh and knee pads.",
    },
    {
      question: "How early should we order football uniforms?",
      answer:
        `About 8–10 weeks before your first game. That leaves time for the sample, any changes, about 3 weeks of production and ${BUSINESS_CONFIG.airTransit} of shipping.`,
    },
  ],
  // Import duties series (scripts/blog-import-tariffs/)
  "importing-clothing-tariffs-duties-landed-cost-guide": [
    {
      question: "What is the import duty on clothing from Pakistan in 2026?",
      answer:
        "Into the USA, the normal MFN rate for the garment plus a 10% Section 301 tariff since July 24, 2026: about 26.5% for cotton hoodies and T-shirts and 38–42% for synthetic leggings and jerseys. Into the EU and UK, 0% for clothing that meets the GSP+ or DCTS origin rules, otherwise 12%.",
    },
    {
      question: "Do samples and small parcels pay duty?",
      answer:
        "Yes. The USA ended its $800 de minimis exemption on August 29, 2025, so every parcel pays duty. The EU ended its €150 duty-free limit on July 1, 2026 and charges a flat €3 per item on low-value parcels to consumers.",
    },
    {
      question: "What is landed cost?",
      answer:
        "The full cost of a garment in your warehouse: factory price plus freight, insurance, duty and tariffs, customs fees, broker and delivery, divided by the number of pieces. For 300 heavyweight hoodies at $28 it is about $40.31 each in the USA and $32.77 in the EU.",
    },
    {
      question: "Is it cheaper to import clothing into Europe or the USA?",
      answer:
        "From Pakistan, Europe is usually cheaper because qualifying clothing pays 0% duty, against roughly 26–42% in the USA. The same $28 hoodie lands about $7.50 cheaper in the EU, before VAT, which VAT-registered businesses reclaim.",
    },
    {
      question: "Can Gloves Storm deliver with duties paid?",
      answer:
        "Yes. Bulk orders to the USA are delivered duty paid: we cover the US import duty, so nothing is due on arrival. Samples go by express courier for speed, and any US duty on a sample is paid by you unless you ask for duty-paid delivery. For the UK and Europe, shipping is included and duty-paid delivery is available; we confirm the terms on your quote.",
    },
  ],
  "us-import-duty-on-clothing-from-pakistan": [
    {
      question: "What tariff does the US charge on Pakistan in 2026?",
      answer:
        "Since July 24, 2026, a 10% Section 301 tariff applies to goods from Pakistan, including clothing, on top of the normal MFN duty. It replaced the 10% Section 122 surcharge, which expired that day. 25 states have sued to block it, and the case was pending in December 2026.",
    },
    {
      question: "How much duty will I pay on a hoodie from Pakistan?",
      answer:
        "A cotton fleece hoodie (HTS 6110.20.20) pays 16.5% MFN plus 10%, so 26.5% of its value. On a $28 hoodie that is $7.42. Duty is charged on the goods value, not on international freight.",
    },
    {
      question: "Why do leggings and jerseys pay more duty than hoodies?",
      answer:
        "US duty depends on fibre. Cotton knits are around 16–17% MFN, while synthetic knits such as nylon leggings (28.2%) and polyester jerseys (32%) pay almost double, before the 10% Section 301 tariff.",
    },
    {
      question: "Can I get a refund of the 2025 tariffs?",
      answer:
        "Possibly. After the Supreme Court ruled against the IEEPA tariffs in February 2026, US Customs opened the CAPE refund process on April 20, 2026. Ask your customs broker to check entries where you paid the 19% IEEPA tariff on Pakistani goods.",
    },
    {
      question: "Do I need a customs broker?",
      answer:
        "For shipments over $2,500 you need a formal entry, normally through a licensed customs broker. Smaller shipments can usually clear as informal entries through DHL or FedEx.",
    },
  ],
  "duty-free-clothing-imports-eu-uk-gsp-plus": [
    {
      question: "Is clothing from Pakistan duty-free in the EU?",
      answer:
        "Yes, under GSP+, when it meets the rules of origin and the invoice has a valid statement on origin from a REX-registered exporter. For knitted clothing the fabric must be knitted in Pakistan as well as cut and sewn there. Otherwise the standard 12% applies.",
    },
    {
      question: "Is clothing from Pakistan duty-free in the UK?",
      answer:
        "Yes. Pakistan is in the Enhanced Preferences tier of the UK Developing Countries Trading Scheme, which gives 0% duty on qualifying clothing. The UK eased its origin rules in 2026, so check the rule for your product code on the UK Trade Tariff.",
    },
    {
      question: "Do I still pay VAT on duty-free clothing?",
      answer:
        "Yes. Import VAT is charged on the customs value plus any duty: 20% in the UK and 17–27% in EU countries. VAT-registered businesses reclaim it.",
    },
    {
      question: "What is a REX number?",
      answer:
        "REX is the EU's Registered Exporter system. A registered exporter writes a statement on origin with its REX number on the invoice, which replaces the old Form A certificate. Shipments of originating goods up to €6,000 can carry a statement from an unregistered exporter.",
    },
    {
      question: "How much does GSP+ save?",
      answer:
        "12% of the customs value. On 300 hoodies worth $9,705 including freight, that is $1,164.60, or $3.88 per hoodie, compared with the same goods at standard duty.",
    },
  ],
  "how-to-calculate-landed-cost-clothing": [
    {
      question: "How do you calculate landed cost for clothing?",
      answer:
        "Add the goods value, freight, insurance, import duty and tariffs, customs fees, broker charges, delivery to your warehouse and other costs such as samples and bank fees, then divide by the number of sellable pieces.",
    },
    {
      question: "What is the difference between FOB and DDP?",
      answer:
        "FOB means the factory delivers the goods onto the ship and you pay freight, duty and clearance from there. DDP means the factory's price includes everything to your door, including duty and customs clearance.",
    },
    {
      question: "Is duty charged on freight?",
      answer:
        "In the USA, no: duty is charged on the goods value only. In the EU and UK, yes: duty is charged on the goods plus freight and insurance to the border (CIF).",
    },
    {
      question: "Should I ship clothing by air or sea?",
      answer:
        `Air or courier takes ${BUSINESS_CONFIG.airTransit} and suits samples, first orders and anything under about 500 kg. Sea freight takes about ${BUSINESS_CONFIG.seaTransit} port to port and is much cheaper per piece on repeat orders of 1,000 pieces or more.`,
    },
    {
      question: "How should I price clothing from landed cost?",
      answer:
        "A common rule is a wholesale price of 2–2.5 times landed cost and a retail price of about twice wholesale. Direct-to-consumer brands often price at 2.5–3.5 times landed cost.",
    },
  ],
  "eu-clothing-compliance-2026-pfas-labelling-epr-dpp": [
    {
      question: "Is PFAS banned in clothing in the EU?",
      answer:
        "France has banned PFAS in clothing since January 1, 2026 and Denmark since July 1, 2026. EU-wide, PFHxA is limited to 25 ppb in consumer clothing from October 10, 2026, and a broader PFAS restriction is being prepared.",
    },
    {
      question: "What must an EU clothing label show?",
      answer:
        "The full fibre composition using standard fibre names, in the language of each country of sale. Under the GPSR the product, its packaging or accompanying documents must also show the manufacturer, an EU-based responsible business and a product identifier such as a batch number.",
    },
    {
      question: "When does the textile Digital Product Passport start?",
      answer:
        "Not before the EU adopts the detailed textile requirements, so likely 2028 or later. The EU's DPP registry went live in July 2026. Start collecting fibre, origin and chemical data from suppliers now.",
    },
    {
      question: "Do non-EU brands have to pay textile EPR fees?",
      answer:
        "Yes, if they sell directly to consumers in a country with a textile EPR scheme. France already has one, and every EU country must set one up by about April 2028. Non-EU sellers usually appoint an authorised representative.",
    },
    {
      question: "Can I still call my clothing sustainable?",
      answer:
        "From September 27, 2026, only with proof. Vague claims such as \"eco-friendly\" or \"sustainable\" and uncertified sustainability labels are banned. Specific claims backed by certificates, such as \"60% organic cotton (GOTS certified)\", are allowed.",
    },
  ],
  // Startup clothing brand series: main guide
  "how-to-start-a-clothing-brand": [
    {
      question: "How much money do I need to start a clothing brand?",
      answer:
        "About $5,500 for a lean first drop of two styles and 100 pieces made with a low-MOQ factory and delivered to the USA, including samples, labels, shipping, duty, a store and launch marketing. A 3-style streetwear capsule costs about $17,000. Print on demand can start from $500 to $1,500, but with thin margins.",
    },
    {
      question: "How long does it take to start a clothing brand?",
      answer:
        "About 4 months from idea to first sales with a low-MOQ manufacturer: 2 to 3 weeks for branding, 2 to 3 weeks for designs and tech packs, 3 to 5 weeks for samples, 3 to 6 weeks for bulk production and about a week for courier delivery.",
    },
    {
      question: "Can I start a clothing brand with no experience?",
      answer:
        "Yes. Most founders start without fashion training. A manufacturer that builds tech packs from your sketches, sends samples and accepts small orders lets you learn on a low-risk first drop.",
    },
    {
      question: "What is the minimum order for a new clothing brand?",
      answer:
        "With us, 30 pieces per style, and sizes can be mixed within that quantity. Many larger factories ask for 300 to 1,000 pieces, which is too much risk for a first drop.",
    },
    {
      question: "Do I need an LLC to start a clothing brand in the USA?",
      answer:
        "It is not required, but an LLC separates your personal assets from the business and is the most common choice. You will also want a free EIN from the IRS, a business bank account and a seller's permit for sales tax in most states.",
    },
    {
      question: "Should I start with print on demand or private label?",
      answer:
        "Print on demand is good for testing designs with almost no money. Private label gives you your own fabric, fit, labels and much better margins from 30 pieces per style, so it suits a brand you want to grow.",
    },
    {
      question: "How do I find a clothing manufacturer for a small brand?",
      answer:
        "Look for low published minimums, clear sample prices, photos or video of similar work and written payment terms. Order a sample before bulk, and compare suppliers on landed cost, not just factory price.",
    },
  ],
  // Startup clothing brand series: startup cost
  "how-much-does-it-cost-to-start-a-clothing-brand": [
    {
      question: "What is the cheapest way to start a clothing brand?",
      answer:
        "Print on demand, from about $500 to $1,500, because you hold no stock. The cheapest way to start with your own product is a lean drop of one or two styles at 30 to 50 pieces each, which costs about $5,500 all in.",
    },
    {
      question: "How much does it cost to start a streetwear brand?",
      answer:
        "About $17,000 for a typical 3-style capsule of 350 heavyweight pieces with an acid wash, delivered to the USA, including samples, branding, a store and $3,000 of launch marketing. A lean test drop costs about $5,500.",
    },
    {
      question: "What percentage of my budget goes on inventory?",
      answer:
        "Usually 45 to 50 percent. Shipping and US duty add 15 to 20 percent, and the rest goes on samples, branding, your store and marketing.",
    },
    {
      question: "What profit margin can a clothing brand make?",
      answer:
        "On a $95 heavyweight hoodie with a landed cost of about $46, gross margin is about 49 percent after card fees, before customer shipping, returns and ads. Price at 2.5 to 3.5 times landed cost.",
    },
    {
      question: "How can I start a clothing line with little money?",
      answer:
        "Launch fewer styles, keep one print location, use stock fabric colors, mix sizes within the minimum order and open pre-orders once your sample is approved to fund the balance payment.",
    },
    {
      question: "Is US import duty included in clothing startup costs?",
      answer:
        "It should be. US duty on a cotton hoodie from Pakistan is about 26.5 percent of its value in 2026. We can ship to the USA duty paid, so the duty is in your quote.",
    },
  ],
  // Startup clothing brand series: manufacturer mistakes
  "clothing-manufacturer-mistakes-startups": [
    {
      question: "What is the biggest mistake new clothing brands make?",
      answer:
        "Ordering bulk production before approving a physical sample. A sample costs $60 to $80 for a tee or hoodie; a bulk order with a fit or print problem can cost the whole first drop.",
    },
    {
      question: "Should I pay a clothing manufacturer 100% up front?",
      answer:
        "Not with a new supplier. The norm for small orders is a deposit to start production and the balance before shipping, after you have seen photos of finished goods. Our terms are 50 percent and 50 percent.",
    },
    {
      question: "How should I split sizes on my first order?",
      answer:
        "Use a size curve, not an even split. For 100 US unisex streetwear pieces a common split is about 4 XS, 14 S, 28 M, 28 L, 18 XL and 8 2XL. Choose a factory that lets you mix sizes within the minimum order.",
    },
    {
      question: "What labels does clothing sold in the USA need?",
      answer:
        "A permanent label with fiber content, country of origin and your company name or RN number, plus care instructions under the FTC Care Labeling Rule.",
    },
    {
      question: "What are red flags in a clothing manufacturer?",
      answer:
        "No sample, prices that drop with no change in spec, no photos of their own production, changing terms after you pay for the sample, and requests to pay a personal account or another company name.",
    },
    {
      question: "Do I need a tech pack before contacting a manufacturer?",
      answer:
        "No, but you need one before sampling. A good factory can build it from your sketches and reference garments. Approve it in writing so the sample and bulk follow the same spec.",
    },
  ],
  // Startup clothing brand series: puff vs screen print
  "puff-print-vs-screen-print": [
    {
      question: "What is the difference between puff print and screen print?",
      answer:
        "Both are printed through a mesh screen. Screen print leaves a thin, flat ink film. Puff print adds an expanding agent to the ink, so it rises about 1 to 2 mm when cured and gives a soft, raised 3D finish.",
    },
    {
      question: "Is puff print more expensive than screen print?",
      answer:
        "Yes. On our 2026 to 2027 price list one print is included in the garment, an extra screen print location is $1.00 and a puff print location is $2.00. US print shops also usually charge more for puff.",
    },
    {
      question: "Does puff print crack or peel?",
      answer:
        "A properly cured puff print holds up well, but its raised surface can soften or show fine cracks after many washes. Wash inside out in cold water, dry on low or hang dry and never iron over the print.",
    },
    {
      question: "What is the minimum line thickness for puff print?",
      answer:
        "Keep lines at least 2 mm thick and letters at least about 0.5 inch tall. Thinner lines and small text fill in as the ink rises.",
    },
    {
      question: "Is puff print or puff embroidery better for caps?",
      answer:
        "Puff embroidery. Thread stitched over foam holds a sharp 3D shape on a structured cap front. Puff print suits larger logos on hoodies and tees.",
    },
    {
      question: "Can you combine puff print and flat screen print in one design?",
      answer:
        "Yes. A flat graphic with a raised puff logo on top is one of the most popular streetwear looks. Each element is priced as its own location.",
    },
  ],
  // Startup clothing brand series: sample timeline
  "how-long-does-a-clothing-sample-take": [
    {
      question: "How long does it take to get a clothing sample?",
      answer:
        "About 2 to 3 weeks from tech pack to your door with an overseas factory: 1 to 2 days to quote, 2 to 3 days for pattern and fabric, 5 to 7 days to make and 4 to 7 working days by express courier to the USA.",
    },
    {
      question: "How much does a clothing sample cost?",
      answer:
        "About $50 to $160 per piece with us, depending on the garment: $60 for a tee, $80 for a heavyweight hoodie, $100 for a sweatsuit set. The price includes pattern, materials, making and express courier.",
    },
    {
      question: "How many sample rounds does a new style need?",
      answer:
        "One for private label styles on proven patterns, two when you change the fit or use a new print technique, and three or more for a pattern made from scratch.",
    },
    {
      question: "What is a pre-production sample?",
      answer:
        "A sample in the final fabric, color, print, labels and trims, approved before bulk production. It becomes the standard the whole order must match.",
    },
    {
      question: "How long does bulk production take after the sample is approved?",
      answer:
        "With us, 3 to 6 weeks for streetwear and 2 to 4 weeks for sportswear, then 4 to 7 working days by courier to the USA. Plan about 8 to 12 weeks from first contact to stock.",
    },
    {
      question: "How can I get my clothing sample faster?",
      answer:
        "Send a complete tech pack with measurements and vector artwork, use stock fabric colors and trims for the first sample, and give feedback in one written list with photos.",
    },
  ],
  // Custom hoodie manufacturing series: main guide
  "custom-hoodie-manufacturer-guide": [
    {
      question: "What is the minimum order for custom hoodies?",
      answer:
        "With us, 30 pieces per style, and sizes can be mixed within that quantity. Many large overseas factories ask for 300 to 1,000 pieces per color, and US print shops on blank hoodies often start at 12 to 50 pieces.",
    },
    {
      question: "How much does it cost to have custom hoodies made?",
      answer:
        "On our 2026–27 price list a 450–500 gsm heavyweight hoodie costs $35 per piece at 30–99 pieces, $29.75 at 100–299 and $28 at 300+, including one print or embroidery. A 350–400 gsm pullover starts at $32 and a zip-up at $34. Shipping and US import duty are extra.",
    },
    {
      question: "What GSM is best for a streetwear hoodie?",
      answer:
        "450–500 gsm French terry is the premium streetwear standard because it holds a boxy shape and feels heavy in the hand. 350–400 gsm is a classic midweight hoodie, and 240–300 gsm suits gym and layering hoodies.",
    },
    {
      question: "How long does it take to manufacture custom hoodies?",
      answer:
        "About 8 to 10 weeks from first message to delivery for a new style: a sample in 5–7 days plus 4–7 working days by courier, your review, 3–4 weeks of bulk production and 4–7 working days by courier to the USA.",
    },
    {
      question: "Should I use a hoodie manufacturer in the USA or overseas?",
      answer:
        "A US cut-and-sew shop is fastest and lets you sell Made in USA, but usually costs several times more per piece. An overseas private label factory such as ours in Pakistan makes heavyweight hoodies from $28 to $35 per piece with low minimums, at the cost of a longer lead time.",
    },
    {
      question: "Can I use my own labels on custom hoodies?",
      answer:
        "Yes. A private label manufacturer sews in your woven neck label, care and content label and hang tag during production. On our price list a custom woven label plus hang tag is $0.50 per piece.",
    },
  ],
  // Custom hoodie manufacturing series: fit guide
  "hoodie-fit-guide-oversized-boxy-regular": [
    {
      question: "What is the difference between a boxy and an oversized hoodie?",
      answer:
        "A boxy hoodie is wide and relatively short, about 24 inches across and 26 inches long in a size M, with a dropped shoulder and a tall rib. An oversized hoodie is wide and long, about 25.5 inches across and 29 inches long in a size M.",
    },
    {
      question: "How do you measure a hoodie for a size chart?",
      answer:
        "Lay it flat and measure body width 1 inch below the armholes, body length from the high point of the shoulder to the hem, shoulder width seam to seam, sleeve length from the shoulder seam to the cuff end and the height of the ribs.",
    },
    {
      question: "Should I size up for an oversized look?",
      answer:
        "Sizing up a regular hoodie gives longer sleeves and a bigger hood as well as more width. A true oversized or boxy pattern keeps the sleeves and hood in proportion, so tell customers to take their usual size in your oversized fit.",
    },
    {
      question: "How much does a hoodie shrink?",
      answer:
        "Cotton fleece and French terry usually shrink 3–5% in length if the fabric was not pre-shrunk, more after a garment wash. Ask your manufacturer for pre-shrunk fabric and approve measurements taken after a wash.",
    },
    {
      question: "What fabric weight suits a boxy hoodie?",
      answer:
        "450–500 gsm French terry. Heavy fabric holds the square boxy shape; in light fabric a boxy cut just looks short.",
    },
  ],
  // Custom hoodie manufacturing series: washes
  "acid-wash-vs-garment-dyed-hoodies": [
    {
      question: "Is acid wash made with acid?",
      answer:
        "No. Acid wash uses pumice stones soaked in a bleaching agent, usually potassium permanganate or chlorine bleach, tumbled with the finished garments. The stones strip color unevenly, leaving a marbled pattern.",
    },
    {
      question: "What does garment dyed mean on a hoodie?",
      answer:
        "The hoodie was sewn in undyed fabric and then dyed as a finished garment, so the color goes into every seam and rib, the fabric becomes softer and the color varies slightly between pieces.",
    },
    {
      question: "What is the difference between garment dye and pigment dye?",
      answer:
        "Garment dye usually uses reactive dye that bonds with cotton and keeps its color. Pigment dye sits on the surface with a binder and fades with every wash, giving a chalky, vintage look.",
    },
    {
      question: "How much does an acid wash add to a custom hoodie?",
      answer:
        "On our 2026–27 price list any acid, vintage or garment-dye wash is $2.50 per piece on top of the garment, from 30 pieces per style.",
    },
    {
      question: "Do washed hoodies shrink more?",
      answer:
        "Yes. A garment wash usually shrinks a cotton hoodie 3–5% in length and 2–4% in width, so the pattern must be cut bigger to land on your size chart after the wash.",
    },
    {
      question: "Should I print before or after the acid wash?",
      answer:
        "After. Bleach and stones damage prints, and garment dye changes ink colors. The standard order is sew, wash or dye, dry, then print or embroider.",
    },
  ],
  // Custom hoodie manufacturing series: printing methods
  "best-printing-method-for-hoodies": [
    {
      question: "What is the best printing method for hoodies?",
      answer:
        "Screen printing for most production runs: it is the most durable and cheapest per piece for bold designs in up to about 6 colors. Use DTF for full-color designs, embroidery for chest logos and 3D puff for a raised wordmark.",
    },
    {
      question: "Is DTF or DTG better for hoodies?",
      answer:
        "DTF is usually better on hoodies. It gives bright full color on any fabric, including dark fleece and blends. DTG feels softer but works best on 100% cotton, can look washed out on dark fleece and fades faster.",
    },
    {
      question: "Does screen printing crack on hoodies?",
      answer:
        "Not when the ink is fully cured and suited to fleece. Cracking usually comes from under-curing or very thick ink. Wash-test the sample before bulk and put wash inside out, cold, on the care label.",
    },
    {
      question: "Is embroidery or print better on a hoodie?",
      answer:
        "Embroidery looks more premium and lasts longer for small logos; printing is better and cheaper for large graphics and fine detail. Many brands combine an embroidered chest logo with a printed back.",
    },
    {
      question: "How much does it cost to print a hoodie?",
      answer:
        "With us, one print or embroidery is included in the hoodie price. Extra locations cost $1.00 for screen print, $1.50 for DTF or embroidery, $2.00 for 3D puff and $3.00 for a chenille patch.",
    },
  ],
  // Custom hoodie manufacturing series: labels and hang tags
  "custom-clothing-labels-and-hang-tags-guide": [
    {
      question: "What information is required on a clothing label in the USA?",
      answer:
        "Fiber content by generic name and percentage, the country of origin, and the name or RN number of the company responsible, plus permanent care instructions under the FTC Care Labeling Rule.",
    },
    {
      question: "Where does the country of origin label go?",
      answer:
        "On garments with a neck, the country of origin must be on the inside center of the neck, between the shoulder seams or next to another neck label.",
    },
    {
      question: "What is an RN number and do I need one?",
      answer:
        "An RN is a free Registered Identification Number from the FTC that can replace your company name on clothing labels. It is optional, but useful because it stays the same when you change factories.",
    },
    {
      question: "How much do custom woven labels cost?",
      answer:
        "On our price list a custom woven label plus a hang tag is $0.50 per piece, attached during production, and a custom printed poly bag is $0.30.",
    },
    {
      question: "Do I need barcodes on my hang tags?",
      answer:
        "Not to sell on your own website. Most retail stores and marketplaces such as Amazon ask for GS1 UPC barcodes, one for each size and color of each style.",
    },
  ],
  // Stand-alone hoodie post: best hoodie manufacturers for small brands
  "best-hoodie-manufacturers-for-small-brands": [
    {
      question: "What is the lowest minimum for custom hoodies?",
      answer:
        "No-minimum services can print on their own hoodie styles one at a time. For hoodies made to your own pattern and fabric, published minimums for small-batch manufacturers often start around 30 to 50 pieces per style. Gloves Storm's minimum is 30 pieces per style, with sizes mixed.",
    },
    {
      question: "What GSM is best for a streetwear hoodie?",
      answer:
        "Most streetwear brands want 400 GSM or heavier for a thick, structured feel, and 450 GSM and up for boxy oversized fits. For gym or layering hoodies, 280 to 350 GSM is usually more comfortable.",
    },
    {
      question: "Is 80/20 cotton-poly or 100% cotton fleece better?",
      answer:
        "Both make good hoodies. 80/20 has slight stretch and holds its shape well, while 100% cotton feels thicker and firmer with no stretch. They look the same in photos, so compare swatches before you decide.",
    },
    {
      question: "How much does a custom hoodie sample cost?",
      answer:
        "It varies by manufacturer and by how complex the design is. Gloves Storm's hoodie samples cost $70 to $80, including pattern, fabric, making and express courier, and the sample fee is credited against your bulk order.",
    },
    {
      question: "How long does it take to make custom hoodies?",
      answer:
        "At Gloves Storm, a sample takes 5 to 7 days to make and 4 to 7 working days by courier to the USA. Bulk hoodie production takes 3 to 4 weeks after you approve the sample and artwork, plus shipping time.",
    },
    {
      question: "Can I start without a tech pack?",
      answer:
        "Yes. Send a sketch, reference images or your logo, and Gloves Storm makes a free digital mockup and quote within 48 hours.",
    },
    {
      question: "Will I pay import duty on hoodies made in Pakistan?",
      answer:
        "Hoodies imported into the USA are subject to US duties. Gloves Storm's prices include shipping to the USA, and bulk orders ship duty-paid, so we cover the US import duty. Samples go by express courier for speed, so any duty on a sample is paid on arrival unless you ask for slower duty-paid delivery.",
    },
  ],
};
