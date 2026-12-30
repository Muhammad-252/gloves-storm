// Single Source of Truth for Business Information
// Gloves Storm — B2B Custom Apparel & Sportswear Manufacturer

export const BUSINESS_CONFIG = {
  name: "Gloves Storm",
  legalName: "Gloves Storm",
  tagline: "Custom Apparel & Sportswear Manufacturer",

  // TODO-CONFIRM: Confirm exact minimum order quantity with owner (currently set to 30 pieces per style)
  moq: 30,
  moqText: "30 pieces per style",
  moqShort: "30 pcs",

  // From the 2026–27 price list: sample made in 5–7 days, then 4–7 working days by courier
  sampleLeadTime: "5–7 working days",
  samplingDaysShort: "5–7 days",

  // From the 2026–27 price list: 2–4 weeks sportswear, 3–6 weeks streetwear, after sample approval
  bulkLeadTime: "2–6 weeks",
  bulkDaysShort: "2–6 weeks",

  // Shipping transit times. Every page should read these instead of writing its own figures.
  // Confirmed by the owner 2026-12-23.
  airTransit: "4–7 working days", // DHL / FedEx / air express, door to door
  airTransitShort: "4–7 days",
  seaTransit: "22–26 days", // sea freight, port to port
  seaTransitShort: "22–26 days",

  // What our prices include for delivery, confirmed by the owner 2026-12-23. Every page and
  // journal post should use this wording. Say "duty paid, we cover the duty", never "no duty"
  // or "tax-free": duty is still owed on clothing from Pakistan, we just pay it.
  // Sea freight is not confirmed either way, so do not mention it in price terms.
  priceBasis: "including shipping",
  priceBasisShort: "Shipping included",
  usBulkDuty: "Bulk orders to the USA are delivered duty paid: we cover the US import duty.",
  usBulkDutyShort: "US bulk orders duty paid",
  sampleDuty:
    "Samples go straight to you by express courier for speed, and any US import duty on a sample is paid by you on arrival. If you prefer, we can send your sample duty paid; it takes a little longer.",
  ukEuDuty:
    "For the UK and Europe, shipping is included and duty-paid delivery is available; we confirm the terms on your quote.",
  get priceTerms() {
    return `In USD per piece, set or pair, including shipping to your door. ${this.usBulkDuty} ${this.ukEuDuty}`;
  },

  // Contact Information
  // TODO-CONFIRM: Switch to a domain address (e.g. sales@glovesstorm.com) once that mailbox exists.
  // Inquiry notifications are delivered separately (see lib/email/sendInquiryEmail.ts).
  email: "glovesstorm@gmail.com",
  phone: "+92-341-7146935",
  phoneDisplay: "+92 341 7146935",
  phoneRaw: "+923417146935",
  whatsapp: "+923417146935",
  whatsappUrl:
    "https://wa.me/923417146935?text=Hi%20Gloves%20Storm%2C%20I'm%20interested%20in%20custom%20manufacturing%20and%20would%20like%20to%20discuss%20a%20project.",

  // Physical Factory Location
  // Confirmed by the owner 2026-12-23; matches the address in Admin > Settings.
  address: {
    street: "Doburji Araiyan Rd, Neka Pura",
    city: "Sialkot",
    state: "Punjab",
    region: "Punjab",
    postalCode: "51310",
    country: "PK",
    countryName: "Pakistan",
    full: "Doburji Araiyan Rd, Neka Pura, Sialkot 51310, Punjab, Pakistan",
    mapUrl: "https://maps.google.com/?q=Doburji+Araiyan+Rd%2C+Neka+Pura%2C+Sialkot+51310",
  },

  // Operating Hours
  operatingHours: {
    days: "Mon - Sat",
    hours: "08:00 - 18:00 PKT (UTC +5)",
    opens: "08:00",
    closes: "18:00",
  },

  // Social Channels
  social: {
    instagram: "https://www.instagram.com/glovesstorm_enterprise/",
    // Confirmed by the owner as the company's current profiles (2026-12-30).
    linkedin: "https://www.linkedin.com/in/glovesstorm/",
    tiktok: "https://www.tiktok.com/@glovesstorm",
    youtube: "https://youtube.com/@glovesstorm",
  },

  // Certifications list. Confirmed by the owner (2026-12-23): only FBR registration and
  // Sialkot Chamber (SCCI) membership, both uploaded in Admin > Settings. No OEKO-TEX, ISO,
  // BSCI, WRAP or SEDEX certificates, so pages must not claim them.
  certifications: [] as Array<{
    name: string;
    issuer: string;
    year?: string;
    badgeUrl?: string;
  }>,

  // Testimonials list (Empty by default until real verified client reviews exist)
  // TODO-CONFIRM: Provide authentic customer reviews & testimonials with explicit client permission
  testimonials: [] as Array<{
    id: string;
    quote: string;
    author: string;
    role: string;
    company: string;
    country: string;
    rating: number;
    avatarUrl?: string;
  }>,

  // Team members list for About page (Empty by default until real team info and photos provided)
  // TODO-CONFIRM: Provide actual team leadership member names, roles, and headshots for the About page
  teamMembers: [] as Array<{
    name: string;
    role: string;
    bio: string;
    photoUrl?: string;
  }>,
} as const;

export default BUSINESS_CONFIG;
