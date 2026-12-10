"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface VideoReviewPlayerProps {
  videoId: string;
  title: string;
  vertical?: boolean;
}

// Shows the YouTube thumbnail and only loads the player when the visitor taps play,
// so the homepage does not pay for YouTube's scripts up front.
export default function VideoReviewPlayer({ videoId, title, vertical = true }: VideoReviewPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const aspect = vertical ? "aspect-[9/16]" : "aspect-video";

  if (playing) {
    return (
      <div className={`relative w-full ${aspect} rounded-xl overflow-hidden bg-black`}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className={`group relative w-full ${aspect} rounded-xl overflow-hidden bg-neutral-900 block`}
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
        className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="w-14 h-14 rounded-full bg-white/95 shadow-lg flex items-center justify-center group-hover:scale-105 transition-transform">
          <Play className="w-6 h-6 text-neutral-900 fill-current ml-0.5" />
        </span>
      </span>
      <span className="absolute left-3 bottom-3 text-[10px] font-semibold uppercase tracking-wider text-white bg-black/60 rounded-full px-2.5 py-1">
        Video review
      </span>
    </button>
  );
}
