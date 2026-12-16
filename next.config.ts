import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        hostname: "**.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "**.fbcdn.net",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "glovesstorm.com" }],
        destination: "https://www.glovesstorm.com/:path*",
        permanent: true,
      },
      {
        // The default Vercel address serves the same site; send it to the main domain
        // so Google sees one copy. Exact host only, so preview deployments are unaffected.
        source: "/:path*",
        has: [{ type: "host", value: "gloves-storm.vercel.app" }],
        destination: "https://www.glovesstorm.com/:path*",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/previous-work",
        permanent: true,
      },
      {
        source: "/projects/:slug",
        destination: "/previous-work",
        permanent: true,
      },
      {
        source: "/manufacturing",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/products/boxing-equipment",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/products/boxing-equipment/:slug*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/products/swimwear-beachwear",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/products/swimwear-beachwear/:slug*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/customize",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/journal/how-championship-boxing-gloves-are-made",
        destination: "/journal",
        permanent: true,
      },
      // Legacy WordPress / WooCommerce URL 301 redirects to live pages
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/contact-us/",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/product-category/fitness-wears/:slug*",
        destination: "/products/gym-fitness-wear",
        permanent: true,
      },
      {
        source: "/product-category/sports-uniforms/:slug*",
        destination: "/products/sportswear-teamwear",
        permanent: true,
      },
      {
        source: "/product-category/mens/:slug*",
        destination: "/products/clothing-streetwear",
        permanent: true,
      },
      {
        source: "/product-category/casual-wear/:slug*",
        destination: "/products/clothing-streetwear",
        permanent: true,
      },
      {
        source: "/product-category/womens/:slug*",
        destination: "/products/gym-fitness-wear",
        permanent: true,
      },
      {
        source: "/product-category/:slug*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/product/:slug*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/shop/:slug*",
        destination: "/products",
        permanent: true,
      },
      // Old URLs still listed in Google Search Console (Nov 2026) -> closest live page
      {
        source: "/journal/boxing-glove-weight-calibration-8oz-to-16oz-specifications",
        destination: "/journal",
        permanent: true,
      },
      {
        source: "/journal/anatomy-of-championship-boxing-glove-foam-density-leather",
        destination: "/journal",
        permanent: true,
      },
      {
        source: "/journal/engineering-mma-fight-shorts-rash-guards-bjj-oem",
        destination: "/journal/bjj-rash-guard-manufacturer-guide",
        permanent: true,
      },
      {
        source: "/journal/sublimation-vs-screen-printing-custom-teamwear-guide",
        destination: "/journal/custom-team-uniforms-manufacturer-guide",
        permanent: true,
      },
      {
        source: "/journal/sialkot-oem-manufacturing-guide-moq-customs-quality-audits",
        destination: "/journal/pakistan-vs-china-clothing-manufacturer",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/seamless-gym-leggings",
        destination: "/products/gym-fitness-wear/custom-high-waist-seamless-gym-leggings",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/custom-performance-tees",
        destination: "/products/gym-fitness-wear",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/custom-gym-t-shirts",
        destination: "/products/gym-fitness-wear",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/custom-fitness-sets",
        destination: "/products/gym-fitness-wear/custom-mens-gym-set-manufacturer",
        permanent: true,
      },
      // Duplicate products merged into the page with real photos (Nov 2026,
      // scripts/merge-duplicate-products.ts)
      {
        source: "/products/clothing-streetwear/custom-varsity-jackets",
        destination: "/products/sportswear-teamwear/custom-team-jackets",
        permanent: true,
      },
      {
        source: "/products/sportswear-teamwear/custom-compression-wear",
        destination: "/products/gym-fitness-wear/custom-compression-base-layer-top-manufacturer",
        permanent: true,
      },
      {
        source: "/products/custom-compression-wear",
        destination: "/products/gym-fitness-wear/custom-compression-base-layer-top-manufacturer",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/custom-2-in-1-gym-shorts",
        destination: "/products/gym-fitness-wear/custom-mens-training-shorts-manufacturer",
        permanent: true,
      },
      {
        source: "/products/clothing-streetwear/custom-boxy-t-shirts",
        destination: "/products/clothing-streetwear/custom-oversized-t-shirts",
        permanent: true,
      },
      // Overlapping service pages with no search impressions (Nov 2026)
      {
        source: "/products/custom-manufacturing-private-label/custom-apparel-manufacturing",
        destination: "/products/custom-manufacturing-private-label/private-label-clothing-manufacturing",
        permanent: true,
      },
      {
        source: "/products/custom-manufacturing-private-label/low-moq-custom-manufacturing",
        destination: "/clothing-manufacturer-for-startups",
        permanent: true,
      },
      // Journal articles link to these product URLs, which have no page of their own.
      // Product links that skip the category segment:
      ...[
        "custom-compression-base-layer-top-manufacturer",
        "custom-cycling-shorts-manufacturer",
        "custom-high-waist-biker-shorts-manufacturer",
        "custom-high-waist-seamless-gym-leggings",
        "custom-lightweight-gym-hoodie-manufacturer",
        "custom-lightweight-gym-joggers-manufacturer",
        "custom-womens-gym-coord-set-manufacturer",
        "custom-womens-gym-crop-top-manufacturer",
      ].map((slug) => ({
        source: `/products/${slug}`,
        destination: `/products/gym-fitness-wear/${slug}`,
        permanent: true,
      })),
      {
        source: "/products/custom-labels-and-hang-tags",
        destination: "/products/custom-manufacturing-private-label/custom-labels-and-hang-tags",
        permanent: true,
      },
      // Gym products that were never created under these names:
      {
        source: "/products/gym-fitness-wear/custom-biker-shorts",
        destination: "/products/gym-fitness-wear/custom-high-waist-biker-shorts-manufacturer",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/custom-womens-workout-sets",
        destination: "/products/gym-fitness-wear/custom-womens-gym-coord-set-manufacturer",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/custom-compression-tights",
        destination: "/products/gym-fitness-wear/custom-high-waist-seamless-gym-leggings",
        permanent: true,
      },
      {
        source: "/products/gym-fitness-wear/custom-performance-t-shirts",
        destination: "/products/gym-fitness-wear",
        permanent: true,
      },
      // Blog permanent redirects to journal
      {
        source: "/blog",
        destination: "/journal",
        permanent: true,
      },
      {
        source: "/blog/:slug*",
        destination: "/journal/:slug*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
