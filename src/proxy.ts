import type { NextRequest } from "next/server";

// Old URLs whose content is gone for good, with no matching page to redirect to.
// They answer 410 Gone so Google drops them, instead of redirecting to a hub page
// (which Google reports as a soft 404 and keeps recrawling).
//
// Old URLs that DO have a replacement page stay as permanent redirects in
// next.config.ts. Those redirects run before this proxy, so the mapped
// /product-category/... paths never reach it.
//
// To retire another URL: add it to GONE_PATHS (exact) or GONE_PREFIXES (the path
// and everything under it), and add the same pattern to config.matcher below.

const GONE_PATHS = new Set([
  "/journal/how-championship-boxing-gloves-are-made",
  "/journal/boxing-glove-weight-calibration-8oz-to-16oz-specifications",
  "/journal/anatomy-of-championship-boxing-glove-foam-density-leather",
]);

const GONE_PREFIXES = [
  "/products/boxing-equipment",
  "/products/swimwear-beachwear",
  "/product-category", // unmapped old WooCommerce categories
  "/product", // old WooCommerce product pages
  "/shop",
];

function isGone(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (GONE_PATHS.has(path)) return true;
  return GONE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

const GONE_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page removed | Gloves Storm</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#F6F4EF;color:#0f172a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:24px;box-sizing:border-box;text-align:center}
main{max-width:520px;background:#fff;border:1px solid #e5e5e5;border-radius:20px;padding:40px 28px}
h1{font-size:28px;margin:0 0 12px}
p{color:#525252;line-height:1.6;margin:0 0 28px;font-size:15px}
a{display:inline-block;margin:6px;padding:12px 24px;border-radius:999px;text-decoration:none;font-size:14px;font-weight:500}
.primary{background:#FFB900;color:#000}
.secondary{background:#f5f5f5;color:#0f172a;border:1px solid #d4d4d4}
</style>
</head>
<body>
<main>
<h1>This page has been removed</h1>
<p>We no longer offer this product or article. Browse our current custom sportswear, team uniforms, gym wear and streetwear, or get in touch for a quote.</p>
<a class="primary" href="/products">View the catalogue</a>
<a class="secondary" href="/contact">Contact us</a>
</main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  if (!isGone(request.nextUrl.pathname)) return;

  return new Response(GONE_PAGE, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export const config = {
  matcher: [
    "/journal/how-championship-boxing-gloves-are-made",
    "/journal/boxing-glove-weight-calibration-8oz-to-16oz-specifications",
    "/journal/anatomy-of-championship-boxing-glove-foam-density-leather",
    "/products/boxing-equipment/:path*",
    "/products/swimwear-beachwear/:path*",
    "/product-category/:path*",
    "/product/:path*",
    "/shop/:path*",
  ],
};
