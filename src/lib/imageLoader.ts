'use client'

// Image loader for every next/image on the site (see images.loaderFile in next.config.ts).
//
// The Vercel Hobby plan has a monthly limit on image optimizations. Once it is used up,
// every new /_next/image URL returns 402 "Payment required" and the image does not show
// (this happened in December 2026 to journal and product images). So the site no longer
// sends images through Vercel's optimizer:
// - Unsplash photos are resized by Unsplash's own free image CDN.
// - Everything else (files in /public, Supabase storage uploads, YouTube thumbnails)
//   is served as the original file, which is already compressed (mostly WebP).
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string
  width: number
  quality?: number
}): string {
  if (/^https:\/\/([a-z0-9-]+\.)*unsplash\.com\//i.test(src)) {
    try {
      const url = new URL(src)
      url.searchParams.set('w', String(width))
      url.searchParams.set('q', String(quality || 75))
      url.searchParams.set('auto', 'format')
      url.searchParams.set('fit', 'max')
      return url.toString()
    } catch {
      return src
    }
  }
  return src
}
