"use client";
import Link from "next/link";
import { Play } from "lucide-react";
import { IVideo } from "@/models/Video";

export default function VideoComponent({ video }: { video: IVideo }) {
  return (
    <Link
      href={`/videos/${video._id}`}
      className="group block overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/70 hover:shadow-2xl hover:shadow-violet-500/20"
    >
      {/* Video Preview */}
      <div className="relative aspect-[9/16] overflow-hidden">
        <video
          src={video.videoUrl}
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onMouseEnter={(e) => e.currentTarget.play()}
          onMouseLeave={(e) => {
            e.currentTarget.pause();
            e.currentTarget.currentTime = 0;
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="rounded-full bg-white/90 p-4 shadow-lg">
            <Play className="h-8 w-8 fill-black text-black" />
          </div>
        </div>

        {/* HD Badge */}
        <span className="absolute right-3 top-3 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
          HD
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3 p-5">
        <h2 className="line-clamp-1 text-xl font-bold text-white transition-colors group-hover:text-violet-400">
          {video.title}
        </h2>

        <p className="line-clamp-2 text-sm leading-6 text-zinc-400">
          {video.description}
        </p>

        <div className="flex items-center justify-between pt-2 text-sm text-zinc-500">
          <span>
            {video.createdAt
              ? new Date(video.createdAt).toLocaleDateString()
              : "Recently uploaded"}
          </span>

          <span className="text-violet-400">▶ Watch</span>
        </div>
      </div>
    </Link>
  );
}