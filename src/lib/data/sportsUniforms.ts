import type { NicheLandingConfig } from "@/components/landing/NicheLandingPage";
import { US_BUYER_FAQS } from "@/lib/data/decorationServices";
import { BUSINESS_CONFIG } from "@/lib/business";

/**
 * Sport uniform hub pages, served at /sports/[slug]. Each one targets "custom X uniforms"
 * for US clubs, schools, leagues and team-store brands, and links to the existing
 * product pages under /products (those URLs must not change). Prices come from priceList.ts.
 */
export interface SportPage {
  slug: string;
  /** Page title before the " | Gloves Storm" suffix, 45 characters or less */
  title: string;
  description: string;
  /** Short name for the hub card and menus */
  sport: string;
  summary: string;
  config: Omit<NicheLandingConfig, "path" | "breadcrumbParent">;
}

export const SPORTS_HUB = { label: "Team uniforms", href: "/sports" };

const TEAM_FAQS = [
  {
    q: "Can every player have their own name and number?",
    a: "Yes. On sublimated uniforms, names and numbers are included in the price. Send us your roster with each player's name, number and size, and we set up every piece.",
  },
  {
    q: "Can we mix youth and adult sizes in one order?",
    a: "Yes. We make US sizes from Youth S to Adult 5XL and you can mix them freely within the 30-piece minimum. Adult 4XL and above add 10%.",
  },
  {
    q: "Can we reorder later for new players?",
    a: "Yes. We keep your design and patterns on file, so you can reorder the same uniform with new names and numbers. Small top-up orders can be quoted on request.",
  },
  {
    q: "Our season starts soon. Can you hit our deadline?",
    a: `Tell us your date when you ask for a quote. A typical order takes about 5–7 working days for the sample, 2–3 weeks for production after approval, and ${BUSINESS_CONFIG.airTransit} by courier to the US. Plan for about 5–6 weeks in total.`,
  },
];

const FAQS_FOR_TEAMS = [...TEAM_FAQS, ...US_BUYER_FAQS];

const SHARED_RELATED = [
  { label: "Sublimation printing", href: "/services/dye-sublimation-printing" },
  { label: "Team uniforms guide (USA)", href: "/journal/custom-team-uniforms-manufacturer-usa-guide" },
  { label: "How much do team uniforms cost?", href: "/journal/how-much-do-custom-team-uniforms-cost" },
  { label: "Manufacturing for US brands", href: "/manufacturers-usa" },
];

const TEAMWEAR_EXTRAS = ["custom-tracksuits", "custom-quarter-zip-tops", "custom-sports-socks", "custom-training-jerseys"];

export const SPORT_PAGES: SportPage[] = [
  {
    slug: "soccer-uniforms",
    sport: "Soccer",
    title: "Custom Soccer Uniforms for US Clubs",
    description:
      "Sublimated soccer uniforms, jerseys and goalkeeper kits for US clubs, academies and leagues. Names and numbers included, from $17.22 per kit, MOQ 30.",
    summary: "Match kits, jerseys, padded goalkeeper kits, socks and training wear.",
    config: {
      eyebrow: "Soccer uniforms",
      serviceName: "Custom soccer uniforms",
      h1: "Custom soccer uniforms for clubs, academies and leagues",
      intro:
        "We design, sublimate and sew soccer kits in Sialkot for youth clubs, high schools, adult leagues and soccer brands across the United States. Every kit is made to your design, with your crest, sponsors, names and numbers printed into the fabric.",
      highlights: [
        "Full kits (jersey + shorts) from $17.22 per set",
        "Names, numbers, crest and sponsors included",
        "Padded goalkeeper kits and matching socks",
        "Youth S to Adult 5XL, MOQ 30 per design",
      ],
      productsHeading: "Soccer uniforms we make",
      productSlugs: ["custom-soccer-kits", "custom-soccer-jerseys", "custom-goalkeeper-kits", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-soccer-kits", "custom-soccer-jerseys", "custom-goalkeeper-kits", "custom-tracksuits", "custom-sports-socks"],
      sections: [
        {
          heading: "Built for 90 minutes on the field",
          body:
            "Our soccer jerseys use 140–160 gsm interlock or mesh polyester that wicks sweat and dries fast. Shorts have an elastic waist with drawcord, and goalkeeper kits add padding on the elbows and hips.",
          bullets: [
            "Home, away and third kits in one order",
            "Crew neck, V-neck or collar options",
            "Long sleeve or short sleeve goalkeeper jerseys",
            "Matching socks with knitted logo",
          ],
        },
        {
          heading: "Your design, or ours",
          body:
            "Send a mockup, a sketch or just your club colours and crest. Our design team builds the full kit in a template, adds sponsors and the roster, and sends you a proof to approve before we sample.",
        },
        {
          heading: "Full club packages",
          body:
            "Many US clubs order match kits together with training tops, warm-up jackets, tracksuits and bags in club colours. Ordering everything from one factory keeps colours consistent across every piece.",
        },
      ],
      faqs: [
        {
          q: "How much do custom soccer uniforms cost?",
          a: "A full sublimated kit (jersey and shorts) is $21 per set for 30–99 sets, $18.90 for 100–299 and $17.22 for 300+. Names, numbers, crest and sponsors are included. Socks are $4.50 per pair or less.",
        },
        {
          q: "Do you make goalkeeper kits in different colours?",
          a: "Yes. Goalkeeper kits are usually made in a different colour from the outfield kit, with padding on the elbows and hips. They are $27 per set at 30–99 sets.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: [
        { label: "Soccer uniforms buying guide", href: "/journal/custom-soccer-uniforms-guide" },
        ...SHARED_RELATED,
      ],
    },
  },
  {
    slug: "american-football-uniforms",
    sport: "American football",
    title: "Custom American Football Uniforms",
    description:
      "Custom football jerseys and pants for US high schools, youth leagues and 7v7 teams. Sublimated or tackle twill, from $20.50 per jersey, MOQ 30 pieces.",
    summary: "Game jerseys, football pants, 7v7 and practice wear, sublimated or tackle twill.",
    config: {
      eyebrow: "American football uniforms",
      serviceName: "Custom American football uniforms",
      h1: "Custom American football uniforms for schools and leagues",
      intro:
        "We make game jerseys, football pants and practice wear for high school programs, youth leagues, 7v7 teams and flag football clubs across the US. Choose fully sublimated designs or the classic look of tackle twill numbers.",
      highlights: [
        "Game jerseys from $20.50, pants from $23.78",
        "Sublimated or tackle twill names and numbers",
        "Pro cut with stretch shoulder panels",
        "Pants with pad pockets, MOQ 30 per design",
      ],
      productsHeading: "Football uniforms we make",
      productSlugs: ["custom-american-football-uniforms", "custom-football-pants", "custom-compression-base-layer-top-manufacturer", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-american-football-uniforms", "custom-football-pants", "custom-compression-base-layer-top-manufacturer", "custom-tracksuits"],
      sections: [
        {
          heading: "Cut to fit over pads",
          body:
            "Our football jerseys are cut to sit over shoulder pads, with stretch panels on the shoulders and sides so they stay tight on the field. Pants use 4-way stretch fabric with pockets for thigh and knee pads.",
          bullets: [
            "Tackle football, 7v7 and flag football styles",
            "Sublimated stripes, logos and numbers",
            "Tackle twill numbers for a traditional look",
            "Compression base layers to wear underneath",
          ],
        },
        {
          heading: "Home and away sets",
          body:
            "Most programs order a dark home jersey and a white away jersey with matching pants. We make both in one order so the colours and numbering match exactly.",
        },
        {
          heading: "Practice and sideline wear",
          body:
            "Add practice jerseys, compression tops, quarter-zips and team tracksuits in your school colours so the whole program looks the same on game day.",
        },
      ],
      faqs: [
        {
          q: "How much does a custom football jersey cost?",
          a: "A pro-cut game jersey is $25 for 30–99 pieces, $22.50 for 100–299 and $20.50 for 300+. Football pants with pad pockets start at $29 and go down to $23.78 at volume.",
        },
        {
          q: "Sublimated or tackle twill: which is better for football?",
          a: "Sublimation is lighter and lets you use any design, with numbers included. Tackle twill gives the raised, stitched numbers many US high schools prefer. We make both.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: [
        { label: "American football uniforms guide", href: "/journal/custom-american-football-uniforms-guide" },
        { label: "Chenille & tackle twill", href: "/services/chenille-tackle-twill" },
        ...SHARED_RELATED,
      ],
    },
  },
  {
    slug: "basketball-uniforms",
    sport: "Basketball",
    title: "Custom Basketball Uniforms for Teams",
    description:
      "Sublimated and reversible basketball uniforms for US high schools, AAU teams and leagues. Names and numbers included, from $18.86 per set, MOQ 30.",
    summary: "Sublimated and reversible uniforms, shooting shirts and warm-ups for AAU and school teams.",
    config: {
      eyebrow: "Basketball uniforms",
      serviceName: "Custom basketball uniforms",
      h1: "Custom basketball uniforms for AAU, school and league teams",
      intro:
        "We make sublimated and reversible basketball uniforms for AAU programs, high schools, rec leagues and basketball brands across the US. Any design, any colours, with names and numbers included.",
      highlights: [
        "Uniform sets (jersey + shorts) from $18.86",
        "Reversible uniforms with two designs",
        "Mesh or dazzle polyester, fully sublimated",
        "Youth S to Adult 5XL, MOQ 30 per design",
      ],
      productsHeading: "Basketball uniforms we make",
      productSlugs: ["custom-basketball-uniforms", "custom-reversible-basketball-uniforms", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-basketball-uniforms", "custom-reversible-basketball-uniforms", "custom-training-jerseys", "custom-tracksuits"],
      sections: [
        {
          heading: "Light, breathable and built to move",
          body:
            "Our basketball jerseys and shorts use lightweight mesh or dazzle polyester with full sublimation, so the design never cracks or peels. Shorts come with an elastic waistband and drawcord, in the length your players prefer.",
          bullets: [
            "Standard or reversible uniforms",
            "Shooting shirts and warm-up tops",
            "Side panels, piping and trim in any colour",
            "Women's and men's fits",
          ],
        },
        {
          heading: "Reversible uniforms for practice and games",
          body:
            "A reversible uniform has two layers with a different design on each side, so one set covers home and away or practice scrimmages. They are popular with AAU and rec programs that want to keep costs down.",
        },
        {
          heading: "Ready for tournament season",
          body:
            "AAU tournaments run on tight schedules. Tell us your first tournament date and we plan the sample and production around it.",
        },
      ],
      faqs: [
        {
          q: "How much do custom basketball uniforms cost?",
          a: "A sublimated uniform set (jersey and shorts) is $23 for 30–99 sets, $20.70 for 100–299 and $18.86 for 300+. Reversible sets start at $33. Names and numbers are included.",
        },
        {
          q: "Can we have different designs on the two sides of a reversible uniform?",
          a: "Yes. Each side is sublimated separately, so the designs and colours can be completely different.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: [
        { label: "Basketball uniforms guide", href: "/journal/custom-basketball-uniforms-guide" },
        ...SHARED_RELATED,
      ],
    },
  },
  {
    slug: "baseball-uniforms",
    sport: "Baseball",
    title: "Custom Baseball Uniforms & Pants",
    description:
      "Custom button-front baseball jerseys and pants for US travel ball, high school and Little League teams. From $18.04 per jersey, MOQ 30 pieces.",
    summary: "Button-front jerseys, baseball pants, cage jackets and training wear.",
    config: {
      eyebrow: "Baseball uniforms",
      serviceName: "Custom baseball uniforms",
      h1: "Custom baseball uniforms for travel ball and school teams",
      intro:
        "We make button-front baseball jerseys, pants and team warm-ups for travel ball organizations, high schools, Little League and adult leagues across the US. Choose sublimated designs, piping and tackle twill lettering in your team colours.",
      highlights: [
        "Button-front jerseys from $18.04",
        "Baseball pants with belt loops from $15.58",
        "Sublimated designs, piping or tackle twill",
        "Youth S to Adult 5XL, MOQ 30 per design",
      ],
      productsHeading: "Baseball uniforms we make",
      productSlugs: ["custom-baseball-uniforms", "custom-baseball-pants", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-baseball-uniforms", "custom-baseball-pants", "custom-quarter-zip-tops", "custom-sports-socks"],
      sections: [
        {
          heading: "Classic look, modern fabric",
          body:
            "Our baseball jerseys use breathable sublimated polyester with a full button front, available with piping on the placket, sleeves and collar. Pants are poly/spandex with belt loops and reinforced knees.",
          bullets: [
            "Full-button, two-button and crew neck jerseys",
            "Pinstripes, gradients and camo designs",
            "Solid, piped or striped pants",
            "Cage jackets, quarter-zips and socks",
          ],
        },
        {
          heading: "Tackle twill lettering",
          body:
            "For the traditional script look, we can stitch tackle twill team names and numbers onto the front and back instead of sublimating them.",
        },
        {
          heading: "Travel ball packages",
          body:
            "Travel organizations often order two jerseys per player, pants, socks and a quarter-zip or cage jacket. We bundle these into one order and one shipment.",
        },
      ],
      faqs: [
        {
          q: "How much do custom baseball uniforms cost?",
          a: "A sublimated button-front jersey is $22 for 30–99 pieces, $19.80 for 100–299 and $18.04 for 300+. Baseball pants start at $19 and go down to $15.58.",
        },
        {
          q: "Do you also make softball uniforms?",
          a: "Yes. See our softball uniforms page for fastpitch styles, including sleeveless jerseys and women's fits.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: [
        { label: "Baseball uniforms guide", href: "/journal/custom-baseball-uniforms-guide" },
        { label: "Softball uniforms", href: "/sports/softball-uniforms" },
        { label: "Chenille & tackle twill", href: "/services/chenille-tackle-twill" },
        ...SHARED_RELATED,
      ],
    },
  },
  {
    slug: "softball-uniforms",
    sport: "Softball",
    title: "Custom Softball Uniforms for Teams",
    description:
      "Custom fastpitch and slowpitch softball jerseys and pants for US travel, school and rec teams. Sublimated designs, women's fits, MOQ 30 pieces.",
    summary: "Fastpitch and slowpitch jerseys and pants in women's and men's fits.",
    config: {
      eyebrow: "Softball uniforms",
      serviceName: "Custom softball uniforms",
      h1: "Custom softball uniforms for fastpitch and slowpitch teams",
      intro:
        "We make sublimated softball jerseys and pants for travel fastpitch programs, high school teams and adult slowpitch leagues across the US. Women's and men's fits, with names and numbers in any style.",
      highlights: [
        "Button-front, crew neck and sleeveless jerseys",
        "Women's and men's fits",
        "Sublimated designs with names and numbers",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Softball uniforms we make",
      productSlugs: ["custom-baseball-uniforms", "custom-baseball-pants", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-baseball-uniforms", "custom-baseball-pants", "custom-quarter-zip-tops"],
      sections: [
        {
          heading: "Made for fastpitch and slowpitch",
          body:
            "Fastpitch teams often choose fitted sleeveless or short-sleeve jerseys with matching pants. Slowpitch leagues usually prefer relaxed crew neck or button-front jerseys. We make all of these from the same sublimated polyester as our baseball range.",
          bullets: [
            "Sleeveless, short-sleeve and button-front styles",
            "Low-rise and standard softball pants",
            "Bold sublimated designs and gradients",
            "Matching socks, quarter-zips and tracksuits",
          ],
        },
        {
          heading: "Pricing",
          body:
            "Softball jerseys and pants follow our baseball pricing: jerseys from $18.04 and pants from $15.58 at 300+ pieces. Sleeveless and special cuts are quoted from your design.",
        },
      ],
      faqs: [
        {
          q: "Do you make women's fit softball jerseys?",
          a: "Yes. We have women's fit patterns for jerseys and pants, and we can follow your own size chart if your team has one.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: [{ label: "Baseball uniforms", href: "/sports/baseball-uniforms" }, ...SHARED_RELATED],
    },
  },
  {
    slug: "volleyball-uniforms",
    sport: "Volleyball",
    title: "Custom Volleyball Uniforms & Jerseys",
    description:
      "Sublimated volleyball jerseys and uniforms for US club, high school and college teams. Libero jerseys in contrast colours, from $10.66 each, MOQ 30.",
    summary: "Lightweight sublimated jerseys, libero tops and team warm-ups for indoor and beach.",
    config: {
      eyebrow: "Volleyball uniforms",
      serviceName: "Custom volleyball uniforms",
      h1: "Custom volleyball uniforms for club and school teams",
      intro:
        "We make lightweight sublimated volleyball jerseys for club volleyball programs, high schools and adult leagues across the US, plus contrast libero jerseys and warm-up gear in team colours.",
      highlights: [
        "Sublimated jerseys from $10.66",
        "Libero jerseys in a contrast colour",
        "Sleeveless, cap sleeve, short and long sleeve",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Volleyball uniforms we make",
      productSlugs: ["custom-volleyball-uniforms", "custom-sports-shorts", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-volleyball-uniforms", "custom-sports-shorts", "custom-quarter-zip-tops", "custom-tracksuits"],
      sections: [
        {
          heading: "Light, stretchy and quick-drying",
          body:
            "Volleyball jerseys are made from lightweight polyester with stretch, so they move with every jump and dig. The design, names and numbers are sublimated into the fabric and will not crack.",
          bullets: [
            "Women's and men's fits",
            "Libero jerseys to match the team design",
            "Team shorts and warm-up tops",
            "Beach volleyball tops and shorts on request",
          ],
        },
        {
          heading: "Club season packages",
          body:
            "Club programs often order two jerseys per player, a libero set, warm-up shirts and a backpack or tracksuit. We make it all in one order so colours match.",
        },
      ],
      faqs: [
        {
          q: "How much do custom volleyball jerseys cost?",
          a: "A sublimated volleyball jersey is $13 for 30–99 pieces, $11.70 for 100–299 and $10.66 for 300+, with names and numbers included.",
        },
        {
          q: "Can the libero jersey use a different colour with the same design?",
          a: "Yes. We flip the colours of your main design for the libero jersey so it contrasts clearly, as most league rules require.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: SHARED_RELATED,
    },
  },
  {
    slug: "ice-hockey-jerseys",
    sport: "Ice hockey",
    title: "Custom Ice Hockey Jerseys for Teams",
    description:
      "Custom sublimated ice hockey jerseys for US youth, high school and adult league teams. Heavy mesh, fight strap optional, from $22.14 each, MOQ 30.",
    summary: "Heavy-mesh game jerseys with fight straps, socks and warm-ups for rink teams.",
    config: {
      eyebrow: "Ice hockey jerseys",
      serviceName: "Custom ice hockey jerseys",
      h1: "Custom ice hockey jerseys for youth, school and adult leagues",
      intro:
        "We make sublimated ice hockey jerseys for youth associations, high school teams and adult beer-league teams across the US. Heavy mesh, cut to fit over pads, with your crest, names and numbers.",
      highlights: [
        "Game jerseys from $22.14",
        "Heavy-duty mesh, cut for pads",
        "Fight strap optional",
        "Youth S to Adult 5XL, MOQ 30 per design",
      ],
      productsHeading: "Hockey gear we make",
      productSlugs: ["custom-ice-hockey-jerseys", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-ice-hockey-jerseys", "custom-sports-socks", "custom-tracksuits", "custom-quarter-zip-tops"],
      sections: [
        {
          heading: "Built for contact",
          body:
            "Our hockey jerseys use heavy, durable mesh with reinforced elbows and a generous cut that fits over shoulder and elbow pads. Add a fight strap for higher levels of play.",
          bullets: [
            "Home and away jerseys in one order",
            "Sublimated crests, stripes and numbers",
            "Tackle twill or embroidered crests on request",
            "Matching hockey socks and team jackets",
          ],
        },
        {
          heading: "Adult league teams welcome",
          body:
            "Beer-league and adult rec teams are some of our most common hockey customers. 30 jerseys can cover two sets for a full roster, or one set for a bigger club.",
        },
      ],
      faqs: [
        {
          q: "How much does a custom hockey jersey cost?",
          a: "A sublimated hockey jersey is $27 for 30–99 pieces, $24.30 for 100–299 and $22.14 for 300+. A fight strap can be added on request.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: [{ label: "Field hockey uniforms", href: "/sports/field-hockey-uniforms" }, ...SHARED_RELATED],
    },
  },
  {
    slug: "field-hockey-uniforms",
    sport: "Field hockey",
    title: "Custom Field Hockey Uniforms",
    description:
      "Custom field hockey jerseys, skirts and kilts for US high school and club teams. Sublimated designs, women's fits, goalie tops, MOQ 30 pieces.",
    summary: "Jerseys, skirts and kilts and goalie tops for school and club field hockey.",
    config: {
      eyebrow: "Field hockey uniforms",
      serviceName: "Custom field hockey uniforms",
      h1: "Custom field hockey uniforms for school and club teams",
      intro:
        "We make sublimated field hockey jerseys, skirts and kilts for high school, college club and youth programs across the US. Designs are printed into the fabric, so they stay bright through a full season.",
      highlights: [
        "Jerseys, skirts, kilts and shorts",
        "Goalie tops in a contrast colour",
        "Women's fits and youth sizes",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Teamwear for field hockey",
      productSlugs: ["custom-training-jerseys", "custom-sports-shorts", "custom-sports-socks", "custom-tracksuits", "custom-quarter-zip-tops"],
      priceSlugs: ["custom-training-jerseys", "custom-sports-shorts", "custom-sports-socks", "custom-tracksuits"],
      sections: [
        {
          heading: "What we make",
          body:
            "Field hockey jerseys are made from lightweight sublimated polyester. Skirts and kilts have built-in shorts, and goalie tops are cut larger to fit over protective gear.",
          bullets: [
            "Sleeveless, short and long sleeve jerseys",
            "Pleated kilts and skirts with built-in shorts",
            "Goalie jerseys with numbers",
            "Matching socks and warm-ups",
          ],
        },
        {
          heading: "Pricing",
          body:
            "Field hockey uniforms are quoted from your design. As a guide, sublimated jerseys and shorts start at around $8–10 per piece at volume, and kilts are quoted on the pattern and fabric you choose.",
        },
      ],
      faqs: [...FAQS_FOR_TEAMS],
      related: [{ label: "Ice hockey jerseys", href: "/sports/ice-hockey-jerseys" }, ...SHARED_RELATED],
    },
  },
  {
    slug: "rugby-uniforms",
    sport: "Rugby",
    title: "Custom Rugby Jerseys & Uniforms",
    description:
      "Heavy-duty sublimated rugby jerseys and shorts for US college, high school and club teams. From $18.86 per jersey, rugby shorts from $9.02, MOQ 30.",
    summary: "Heavy-duty jerseys and reinforced shorts for club, college and 7s rugby.",
    config: {
      eyebrow: "Rugby uniforms",
      serviceName: "Custom rugby uniforms",
      h1: "Custom rugby jerseys and shorts for club and college teams",
      intro:
        "We make heavy-duty rugby jerseys and shorts for US college clubs, high school programs, men's and women's clubs and rugby 7s teams. Reinforced knit and seams built to survive scrums and tackles.",
      highlights: [
        "Heavy-duty jerseys from $18.86",
        "Rugby shorts from $9.02",
        "220–260 gsm reinforced knit",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Rugby gear we make",
      productSlugs: ["custom-rugby-kits", "custom-rugby-shorts", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-rugby-kits", "custom-rugby-shorts", "custom-sports-socks", "custom-tracksuits"],
      sections: [
        {
          heading: "Built to be pulled and grabbed",
          body:
            "Rugby jerseys need to take far more punishment than other sportswear. Ours use a 220–260 gsm reinforced knit with tight, close-fitting cuts that are harder to grip, plus reinforced seams.",
          bullets: [
            "15s and 7s cuts",
            "Sublimated designs, names and numbers",
            "Twill or poly shorts with reinforced seams",
            "Training tops, socks and tracksuits",
          ],
        },
        {
          heading: "Clubs and colleges",
          body:
            "College rugby clubs and men's and women's clubs often need small runs with different sizes. Our 30-piece minimum fits a typical squad.",
        },
      ],
      faqs: [
        {
          q: "How much do custom rugby jerseys cost?",
          a: "A heavy-duty sublimated rugby jersey is $23 for 30–99 pieces, $20.70 for 100–299 and $18.86 for 300+. Rugby shorts are $11, $9.90 and $9.02.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: SHARED_RELATED,
    },
  },
  {
    slug: "cricket-uniforms",
    sport: "Cricket",
    title: "Custom Cricket Uniforms & Kits",
    description:
      "Custom cricket shirts and trousers, coloured or whites, for US cricket leagues and clubs. Sublimated kits from $22.14 per set, MOQ 30 sets.",
    summary: "Coloured T20 kits and traditional whites for US cricket leagues and clubs.",
    config: {
      eyebrow: "Cricket uniforms",
      serviceName: "Custom cricket uniforms",
      h1: "Custom cricket uniforms for US leagues and clubs",
      intro:
        "Cricket is growing fast in the US, and we have deep roots in it. Sialkot is one of the world's main centres for cricket gear. We make coloured T20 kits and traditional whites for US cricket leagues, clubs and academies.",
      highlights: [
        "Shirt and trouser sets from $22.14",
        "Coloured T20 kits or whites",
        "Names, numbers and sponsors sublimated",
        "MOQ 30 sets per design",
      ],
      productsHeading: "Cricket gear we make",
      productSlugs: ["custom-cricket-uniforms", ...TEAMWEAR_EXTRAS],
      priceSlugs: ["custom-cricket-uniforms", "custom-training-jerseys", "custom-tracksuits", "custom-quarter-zip-tops"],
      sections: [
        {
          heading: "Coloured kits and whites",
          body:
            "T20 and limited-overs teams wear fully sublimated coloured kits with names, numbers and sponsors. For longer formats we make traditional whites with embroidered or printed club crests.",
          bullets: [
            "Short and long sleeve shirts",
            "Trousers with belt loops",
            "Training shirts, caps and tracksuits",
            "Sweater vests and jackets on request",
          ],
        },
        {
          heading: "Leagues and academies",
          body:
            "US cricket leagues often need many teams kitted out in different colours with one design template. We set up the template once and run each team's colours and roster in the same order.",
        },
      ],
      faqs: [
        {
          q: "How much does a custom cricket kit cost?",
          a: "A sublimated shirt and trouser set is $27 for 30–99 sets, $24.30 for 100–299 and $22.14 for 300+.",
        },
        ...FAQS_FOR_TEAMS,
      ],
      related: SHARED_RELATED,
    },
  },
  {
    slug: "tennis-apparel",
    sport: "Tennis",
    title: "Custom Tennis Apparel for Teams & Brands",
    description:
      "Custom tennis polos, shirts, skirts and shorts for US high school teams, clubs and tennis brands. Moisture-wicking fabrics, sublimated or embroidered, MOQ 30.",
    summary: "Polos, performance tees, skirts and shorts for school teams, clubs and tennis brands.",
    config: {
      eyebrow: "Tennis apparel",
      serviceName: "Custom tennis apparel",
      h1: "Custom tennis apparel for teams, clubs and brands",
      intro:
        "We make tennis polos, performance shirts, skirts and shorts for US high school and college teams, tennis clubs and private label tennis brands. Lightweight, moisture-wicking fabrics with sublimated designs or embroidered logos.",
      highlights: [
        "Polos, crew neck tees and tanks",
        "Skirts and skorts with built-in shorts",
        "Sublimated designs or embroidered logos",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Tennis apparel we make",
      productSlugs: ["custom-polo-shirts", "custom-training-jerseys", "custom-sports-shorts", "custom-sports-bras", "custom-quarter-zip-tops", "custom-sports-socks"],
      priceSlugs: ["custom-polo-shirts", "custom-training-jerseys", "custom-sports-shorts", "custom-quarter-zip-tops"],
      sections: [
        {
          heading: "For teams and for tennis brands",
          body:
            "School and club teams usually want matching polos or shirts with an embroidered logo. Tennis brands want their own fits and fabrics under their label. We make both, with your woven labels and hang tags for retail.",
          bullets: [
            "Men's and women's fits",
            "Lightweight poly and poly/spandex fabrics",
            "Skorts, skirts and shorts with ball pockets",
            "Warm-up jackets and quarter-zips",
          ],
        },
        {
          heading: "Pricing",
          body:
            "Performance tees start from $8.20 and polos from $11.55 at volume. Skirts, skorts and special fabrics are quoted from your design.",
        },
      ],
      faqs: [
        {
          q: "Can you make tennis skirts with built-in shorts?",
          a: "Yes. Our skirts and skorts can include built-in compression shorts with a ball pocket.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Embroidery", href: "/services/custom-embroidery" },
        { label: "Private label activewear guide", href: "/journal/private-label-activewear-manufacturer-guide" },
        ...SHARED_RELATED,
      ],
    },
  },
  {
    slug: "badminton-apparel",
    sport: "Badminton",
    title: "Custom Badminton Jerseys & Apparel",
    description:
      "Custom sublimated badminton jerseys, shorts and skirts for US clubs, college teams and tournaments. Lightweight, breathable fabrics, MOQ 30 pieces.",
    summary: "Lightweight sublimated jerseys, shorts and skirts for clubs and tournaments.",
    config: {
      eyebrow: "Badminton apparel",
      serviceName: "Custom badminton apparel",
      h1: "Custom badminton jerseys for clubs and tournaments",
      intro:
        "We make lightweight sublimated badminton jerseys, shorts and skirts for US badminton clubs, college teams and tournament organizers. Bright, detailed designs printed into breathable fabric.",
      highlights: [
        "Sublimated jerseys with any design",
        "Shorts and skirts to match",
        "Names, numbers and sponsors included",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Badminton apparel we make",
      productSlugs: ["custom-training-jerseys", "custom-sports-shorts", "custom-polo-shirts", "custom-tracksuits", "custom-sports-socks"],
      priceSlugs: ["custom-training-jerseys", "custom-sports-shorts", "custom-polo-shirts", "custom-tracksuits"],
      sections: [
        {
          heading: "Made for fast, light movement",
          body:
            "Badminton players need very light, breathable shirts that do not cling. We use lightweight polyester with full sublimation, so the colours stay sharp and the fabric stays dry.",
          bullets: [
            "Crew neck and polo-collar jerseys",
            "Shorts and skirts with built-in shorts",
            "Tournament shirts with event branding",
            "Club tracksuits and socks",
          ],
        },
        {
          heading: "Pricing",
          body:
            "Sublimated badminton jerseys follow our training jersey prices, from $8.20 per piece at volume, and shorts from $8.20. Skirts are quoted from your design.",
        },
      ],
      faqs: [...FAQS_FOR_TEAMS],
      related: [{ label: "Tennis apparel", href: "/sports/tennis-apparel" }, ...SHARED_RELATED],
    },
  },
  {
    slug: "cycling-jerseys",
    sport: "Cycling",
    title: "Custom Cycling Jerseys & Bib Shorts",
    description:
      "Custom sublimated cycling jerseys, bib shorts and kits for US cycling clubs, race teams and charity rides. Full-zip jerseys with rear pockets, MOQ 30.",
    summary: "Club and race kits: full-zip jerseys, bib shorts and event ride jerseys.",
    config: {
      eyebrow: "Cycling jerseys",
      serviceName: "Custom cycling apparel",
      h1: "Custom cycling jerseys and kits for clubs and events",
      intro:
        "We make sublimated cycling jerseys and shorts for US cycling clubs, race teams, gran fondos and charity rides. Full-colour designs, race and club fits, with your sponsors printed edge to edge.",
      highlights: [
        "Full-zip jerseys with three rear pockets",
        "Bib shorts and shorts with chamois",
        "Club, race and relaxed fits",
        "MOQ 30 pieces per design",
      ],
      productsHeading: "Teamwear we pair with cycling kits",
      productSlugs: ["custom-compression-base-layer-top-manufacturer", "custom-windbreaker-jackets", "custom-sports-socks", "custom-training-jerseys"],
      priceSlugs: ["custom-compression-base-layer-top-manufacturer", "custom-windbreaker-jackets", "custom-sports-socks"],
      sections: [
        {
          heading: "What goes into a cycling kit",
          body:
            "A cycling jersey is cut longer at the back for the riding position, with a full zip, silicone gripper at the hem and three rear pockets. Bib shorts use 4-way stretch fabric with a padded chamois.",
          bullets: [
            "Short and long sleeve jerseys",
            "Bib shorts, shorts and tights",
            "Wind vests and light jackets",
            "Cycling socks with your logo",
          ],
        },
        {
          heading: "Event and charity ride jerseys",
          body:
            "Gran fondos and charity rides often order one design in a wide size range for every rider. Our 30-piece minimum and mixed sizes make this simple.",
        },
        {
          heading: "Pricing",
          body:
            "Cycling jerseys and bib shorts are quoted from your design, fabric and chamois choice. Send your design and rider count for a quote within 48 hours.",
        },
      ],
      faqs: [
        {
          q: "Can you make a cycling kit for our charity ride?",
          a: "Yes. Send your design or event logo and the size breakdown, and we make one jersey design across all sizes, with sponsors on the back and sleeves.",
        },
        ...US_BUYER_FAQS,
      ],
      related: [
        { label: "Sublimation printing", href: "/services/dye-sublimation-printing" },
        { label: "Labels & packaging", href: "/services/custom-labels-packaging" },
        { label: "Manufacturing for US brands", href: "/manufacturers-usa" },
      ],
    },
  },
];

export function getSportPage(slug: string) {
  return SPORT_PAGES.find((s) => s.slug === slug);
}
