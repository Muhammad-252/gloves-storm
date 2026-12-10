import { Star, ExternalLink } from "lucide-react";
import Image from "next/image";
import { getTestimonials } from "@/lib/data/store";
import { getYouTubeId } from "@/lib/utils";

const GOOGLE_PROFILE_URL = "https://www.google.com/maps/search/?api=1&query=Gloves+Storm+Sialkot";

// Shows the active testimonials managed under Admin → Testimonials.
// Renders nothing when there are none, so no placeholder reviews ever appear.
export default async function VerifiedTestimonialsSection() {
  const all = await getTestimonials();
  if (!all.length) {
    return null;
  }

  // A testimonial with a YouTube link is a video review; the rest are written (Google) reviews.
  const videos = all
    .map((t) => ({ t, videoId: getYouTubeId(t.video_url) }))
    .filter((v): v is { t: typeof v.t; videoId: string } => Boolean(v.videoId));
  const testimonials = all.filter((t) => !getYouTubeId(t.video_url));

  const average = testimonials.length
    ? testimonials.reduce((sum, t) => sum + (t.rating || 5), 0) / testimonials.length
    : 0;

  return (
    <section className="py-12 sm:py-20 lg:py-28 border-b border-line relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] sm:text-xs text-neutral-500 font-medium block mb-2">
            {testimonials.length ? `Client reviews · ${average.toFixed(1)} on Google` : "Client reviews"}
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.04em] text-ink">
            What our clients say
          </h2>
        </div>
        {videos.length > 0 && (
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 mb-10 sm:justify-center">
            {videos.map(({ t, videoId }) => (
              <figure
                key={t.id}
                className="snap-center shrink-0 w-[260px] sm:w-[280px] rounded-2xl bg-white border border-neutral-200 shadow-sm overflow-hidden"
              >
                <div className="relative w-full aspect-[9/16] bg-neutral-900">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`}
                    title={`Video review from ${t.client_name}`}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
                <figcaption className="p-4">
                  <span className="text-xs font-bold text-neutral-900 block">{t.client_name}</span>
                  <span className="text-[11px] text-neutral-500 block">
                    {[t.role || "Video review", t.company, t.country].filter(Boolean).join(" · ")}
                  </span>
                  {t.testimonial && (
                    <p className="mt-2 text-[13px] text-neutral-700 leading-relaxed">{t.testimonial}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        {testimonials.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center text-[#FFB900] mb-3" aria-label={`${t.rating || 5} out of 5 stars`}>
                  {Array.from({ length: t.rating || 5 }, (_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-sm text-neutral-700 leading-relaxed mb-6">
                  &ldquo;{t.testimonial}&rdquo;
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                {t.photo_url ? (
                  <Image
                    src={t.photo_url}
                    alt={t.client_name}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-10 h-10 rounded-full bg-neutral-100 text-neutral-700 text-sm font-semibold flex items-center justify-center shrink-0">
                    {t.client_name.trim().charAt(0).toUpperCase()}
                  </span>
                )}
                <div>
                  <span className="text-xs font-bold text-neutral-900 block">{t.client_name}</span>
                  <span className="text-[11px] text-neutral-500">
                    {[t.role, t.company, t.country].filter(Boolean).join(" · ")}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        )}
        <div className="text-center mt-8">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 hover:text-neutral-950 underline underline-offset-4"
          >
            Read all reviews on Google
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
