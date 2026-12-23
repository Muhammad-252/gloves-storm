import { BUSINESS_CONFIG } from "@/lib/business";

// Shown in the homepage FAQ section and used for its FAQPage schema, so the two always match.
export const HOME_FAQS = [
  {
    question: "What custom apparel and sportswear does Gloves Storm manufacture?",
    answer:
      "Gloves Storm specializes in custom clothing and sportswear manufacturing, including custom team uniforms, athletic jerseys, gym and fitness activewear, compression sets, heavyweight streetwear hoodies, varsity jackets, and complete private label apparel lines.",
  },
  {
    question: "What is the minimum order quantity (MOQ) for custom clothing and sportswear?",
    answer:
      `Our minimum order quantity starts from ${BUSINESS_CONFIG.moq} pieces per style/colorway. This allows growing apparel brands, sports clubs, and established fashion labels to produce custom designs with low risk and flexible sizing breakdowns.`,
  },
  {
    question: "Do you manufacture and export custom apparel to the USA and UK?",
    answer:
      `Yes. The USA and UK are our primary export corridors, alongside the EU, Canada, and Australia. Our prices include shipping to the USA. Orders ship by DHL or FedEx in ${BUSINESS_CONFIG.airTransit}, and we can quote door-to-door DDP (Delivered Duty Paid) delivery with customs clearance and duties handled.`,
  },
  {
    question: "How long does custom clothing sampling take?",
    answer:
      "Pre-production master samples are typically completed in 5–7 working days once tech packs or design mockups are finalized. Master samples are shipped via express courier directly to you for fit, fabric hand-feel, and construction approval before full production.",
  },
  {
    question: "What private label branding options are available for custom clothing?",
    answer:
      "We provide full turnkey private label manufacturing: custom woven neck labels, satin wash care labels, high-density embroidery, screen printing, silicone heat transfers, custom hang tags, barcoded polybags, and retail-ready packaging.",
  },
];
