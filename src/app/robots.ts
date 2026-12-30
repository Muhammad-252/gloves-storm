import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        // Next.js page-data requests (?_rsc=...). Googlebot fetched 940 of these in
        // three months, about a quarter of its crawls, instead of crawling real pages.
        // They are not pages and never need to be indexed.
        "/*?_rsc=",
        "/*&_rsc=",
      ],
    },
    sitemap: "https://www.glovesstorm.com/sitemap.xml",
    host: "https://www.glovesstorm.com",
  };
}
