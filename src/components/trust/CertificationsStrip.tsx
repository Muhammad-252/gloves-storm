import Image from "next/image";
import { BadgeCheck, PlayCircle } from "lucide-react";
import { getPublicSiteSettings } from "@/lib/siteSettings";
import { getYouTubeId, isYouTubeShort } from "@/lib/youtube";

/**
 * Factory tour video and registration certificates, both managed in Admin > Settings
 * ("Factory Video & Certificates"). Renders nothing until at least one is set.
 */
export default async function CertificationsStrip({ heading }: { heading?: string } = {}) {
  const settings = await getPublicSiteSettings();
  const certificates = settings.certificates.filter((c) => c.image_url && c.name);
  const videoId = getYouTubeId(settings.factory_video_url);
  const isShort = isYouTubeShort(settings.factory_video_url);

  if (!videoId && certificates.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 border-y border-line" aria-labelledby="factory-trust-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB900]" />
            Our factory in Sialkot, Pakistan
          </span>
          <h2 id="factory-trust-heading" className="text-2xl sm:text-4xl font-semibold tracking-[-0.04em] text-ink">
            {heading || "See where your order is made"}
          </h2>
        </div>

        <div className={videoId && certificates.length > 0 ? "grid lg:grid-cols-12 gap-8 lg:gap-12 items-start" : ""}>
          {videoId && (
            <div className={certificates.length > 0 ? "lg:col-span-7" : ""}>
              <div
                className={`relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-900 border border-neutral-200 ${
                  isShort ? "aspect-[9/16] max-w-sm mx-auto lg:mx-0" : "aspect-video"
                }`}
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                  title="Gloves Storm factory tour"
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <p className="mt-3 text-xs text-neutral-600 flex items-center gap-1.5">
                <PlayCircle className="w-4 h-4 text-[#B07F00]" />
                Factory tour: cutting, sublimation, stitching and quality checks
              </p>
            </div>
          )}

          {certificates.length > 0 && (
            <div className={videoId ? "lg:col-span-5" : ""}>
              <h3 className="text-sm font-semibold text-ink mb-4 flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-[#B07F00]" />
                Registered and verified
              </h3>
              <div className={`grid gap-4 ${videoId ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"}`}>
                {certificates.map((c) => (
                  <a
                    key={c.name}
                    href={c.verify_url || c.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl bg-white border border-neutral-200 overflow-hidden hover:shadow-md hover:border-neutral-900 transition-all"
                  >
                    <div className="relative aspect-[4/3] bg-neutral-50">
                      <Image
                        src={c.image_url}
                        alt={`${c.name} certificate`}
                        fill
                        // Served as uploaded: certificate files are already small, and this avoids
                        // depending on Vercel's image optimizer for admin uploads.
                        unoptimized
                        sizes="(min-width: 1024px) 240px, 50vw"
                        className="object-contain p-2"
                      />
                    </div>
                    <div className="p-3">
                      <span className="block text-xs sm:text-sm font-semibold text-neutral-900 leading-snug">{c.name}</span>
                      {c.issuer && <span className="block text-[11px] text-neutral-500 mt-0.5">{c.issuer}</span>}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
