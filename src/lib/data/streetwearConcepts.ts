// AI-generated design concepts shown in the /previous-work gallery (Streetwear filter).
// These are NOT customer orders: wahab's real streetwear orders are under NDA, so these
// images show styles and decoration methods Gloves Storm can make. Keep them labeled as
// concepts on the site. Replace with real sample photos when available.
// Full-size originals: project files folder streetwear-concepts/ (Figma file
// "Gloves Storm streetwear design concepts").

export type StreetwearConcept = {
  /** Gallery category pill, e.g. "Streetwear". */
  category: string;
  /** Product-type sub-filter inside the category. */
  type: string;
  title: string;
  decoration: string;
  src: string;
};

export const STREETWEAR_CONCEPT_TYPES = ["Hoodies", "Tracksuits & sets", "T-shirts", "Sweatshirts", "Baggy pants & jeans", "Shorts"] as const;

export const STREETWEAR_CONCEPTS: StreetwearConcept[] = [
  { category: "Streetwear", type: "Hoodies", title: "Black oversized hoodie", decoration: "Puff print", src: "/images/streetwear-concepts/gloves-storm-hoodie-01-black-puff-print.webp" },
  { category: "Streetwear", type: "Hoodies", title: "Cream heavyweight hoodie", decoration: "Chenille patch", src: "/images/streetwear-concepts/gloves-storm-hoodie-02-cream-chenille.webp" },
  { category: "Streetwear", type: "Hoodies", title: "Olive full-zip hoodie", decoration: "Embroidery + sleeve print", src: "/images/streetwear-concepts/gloves-storm-hoodie-03-olive-zip.webp" },
  { category: "Streetwear", type: "Hoodies", title: "Acid-wash vintage hoodie", decoration: "Distressed screen print", src: "/images/streetwear-concepts/gloves-storm-hoodie-04-acid-wash.webp" },
  { category: "Streetwear", type: "Tracksuits & sets", title: "Navy velour tracksuit", decoration: "Gold embroidery", src: "/images/streetwear-concepts/gloves-storm-tracksuit-01-navy-velour.webp" },
  { category: "Streetwear", type: "Tracksuits & sets", title: "Nylon windbreaker tracksuit", decoration: "Reflective print", src: "/images/streetwear-concepts/gloves-storm-tracksuit-02-nylon-windbreaker.webp" },
  { category: "Streetwear", type: "Tracksuits & sets", title: "Green striped track suit", decoration: "Embroidery + side tape", src: "/images/streetwear-concepts/gloves-storm-tracksuit-03-green-stripe.webp" },
  { category: "Streetwear", type: "Tracksuits & sets", title: "Grey fleece sweatsuit", decoration: "Puff print", src: "/images/streetwear-concepts/gloves-storm-tracksuit-04-grey-fleece-set.webp" },
  { category: "Streetwear", type: "Tracksuits & sets", title: "Pink hoodie and sweatpants set", decoration: "Embossed logo", src: "/images/streetwear-concepts/gloves-storm-set-01-pink-hoodie-sweatpants.webp" },
  { category: "Streetwear", type: "Tracksuits & sets", title: "Sky blue T-shirt and shorts set", decoration: "Puff print", src: "/images/streetwear-concepts/gloves-storm-set-02-sky-blue-tee-shorts.webp" },
  { category: "Streetwear", type: "T-shirts", title: "White oversized graphic tee", decoration: "Full-colour screen print", src: "/images/streetwear-concepts/gloves-storm-tshirt-01-white-graphic.webp" },
  { category: "Streetwear", type: "T-shirts", title: "Vintage washed boxy tee", decoration: "Cracked print, garment dye", src: "/images/streetwear-concepts/gloves-storm-tshirt-02-vintage-brown.webp" },
  { category: "Streetwear", type: "T-shirts", title: "Black rhinestone tee", decoration: "Rhinestone transfer", src: "/images/streetwear-concepts/gloves-storm-tshirt-03-black-rhinestone.webp" },
  { category: "Streetwear", type: "T-shirts", title: "Sage heavyweight pocket tee", decoration: "Embroidery", src: "/images/streetwear-concepts/gloves-storm-tshirt-04-sage-pocket.webp" },
  { category: "Streetwear", type: "T-shirts", title: "White long-sleeve tee", decoration: "Sleeve screen print", src: "/images/streetwear-concepts/gloves-storm-longsleeve-01-white-sleeve-print.webp" },
  { category: "Streetwear", type: "T-shirts", title: "Black waffle-knit henley", decoration: "Tonal embroidery", src: "/images/streetwear-concepts/gloves-storm-longsleeve-02-black-waffle-henley.webp" },
  { category: "Streetwear", type: "Sweatshirts", title: "Burgundy crewneck", decoration: "3D embroidery", src: "/images/streetwear-concepts/gloves-storm-sweatshirt-01-burgundy-crewneck.webp" },
  { category: "Streetwear", type: "Sweatshirts", title: "Navy quarter-zip", decoration: "Embroidery", src: "/images/streetwear-concepts/gloves-storm-sweatshirt-02-navy-quarter-zip.webp" },
  { category: "Streetwear", type: "Sweatshirts", title: "Striped rugby shirt", decoration: "Embroidery", src: "/images/streetwear-concepts/gloves-storm-sweatshirt-03-striped-rugby.webp" },
  { category: "Streetwear", type: "Baggy pants & jeans", title: "Baggy wide-leg denim jeans", decoration: "Chain-stitch embroidery", src: "/images/streetwear-concepts/gloves-storm-baggy-01-denim-jeans.webp" },
  { category: "Streetwear", type: "Baggy pants & jeans", title: "Black baggy cargo pants", decoration: "Rubber badge", src: "/images/streetwear-concepts/gloves-storm-baggy-02-black-cargo.webp" },
  { category: "Streetwear", type: "Baggy pants & jeans", title: "Khaki parachute pants", decoration: "Screen print", src: "/images/streetwear-concepts/gloves-storm-baggy-03-parachute.webp" },
  { category: "Streetwear", type: "Baggy pants & jeans", title: "Charcoal straight-leg sweatpants", decoration: "Leg print", src: "/images/streetwear-concepts/gloves-storm-sweatpants-01-charcoal-straight-leg.webp" },
  { category: "Streetwear", type: "Baggy pants & jeans", title: "Brown flared sweatpants", decoration: "Embroidery", src: "/images/streetwear-concepts/gloves-storm-sweatpants-02-brown-flared.webp" },
  { category: "Streetwear", type: "Baggy pants & jeans", title: "Grey cuffed joggers", decoration: "Embroidery", src: "/images/streetwear-concepts/gloves-storm-sweatpants-03-grey-joggers.webp" },
  { category: "Streetwear", type: "Shorts", title: "Black mesh shorts", decoration: "Sublimation", src: "/images/streetwear-concepts/gloves-storm-shorts-01-mesh-black-purple.webp" },
  { category: "Streetwear", type: "Shorts", title: "Oatmeal raw-hem sweat shorts", decoration: "Puff print", src: "/images/streetwear-concepts/gloves-storm-shorts-02-oatmeal-sweat-shorts.webp" },
  { category: "Streetwear", type: "Shorts", title: "Black washed denim jorts", decoration: "Distressed applique", src: "/images/streetwear-concepts/gloves-storm-shorts-03-black-denim-jorts.webp" },
];
