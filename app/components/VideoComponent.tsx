"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { IVideo } from "@/models/Video";

export default function VideoComponent({ video }: { video: IVideo }) {
  const formattedDate = video.createdAt
    ? new Date(video.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Recently uploaded";

  return (
    <Link
      href={`/videos/${video._id}`}
      aria-label={`Watch ${video.title}`}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/60 hover:shadow-violet-500/10"
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-black">
        <video
          src={video.videoUrl}
          muted
          playsInline
          preload="none"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          onMouseEnter={(e) => {
            e.currentTarget.play().catch(() => {});
          }}
          onMouseLeave={(e) => {
            e.currentTarget.pause();
            e.currentTarget.currentTime = 0;
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="rounded-full bg-white/90 p-3 shadow-xl backdrop-blur">
            <Play className="h-7 w-7 fill-black text-black" />
          </div>
        </div>

        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          HD
        </span>
      </div>

      <div className="space-y-2 p-4">
        <h2 className="line-clamp-1 text-lg font-semibold text-white transition-colors group-hover:text-violet-400">
          {video.title}
        </h2>

        <p className="line-clamp-2 text-sm leading-5 text-zinc-400">
          {video.description}
        </p>

        <div className="flex items-center justify-between pt-2 text-xs text-zinc-500">
          <span>{formattedDate}</span>

          <span className="font-medium text-violet-400 transition-colors group-hover:text-violet-300">
            Watch
          </span>
        </div>
      </div>
    </Link>
  );
}