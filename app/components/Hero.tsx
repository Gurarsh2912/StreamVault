import Link from "next/link";
import { ArrowUpRight, Play, Upload } from "lucide-react";

export default function Hero() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto grid min-h-[82vh] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]">

        {/* LEFT */}
        <div>
          <div className="mb-8 flex items-center gap-3 text-sm text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            Personal video cloud
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-white md:text-7xl">
            Your videos,
            <br />
            without the clutter.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-400">
            Upload, organize and stream your videos from one place.
            StreamVault keeps the experience simple while ImageKit handles
            delivery behind the scenes.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/upload"
              className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-black transition hover:bg-zinc-200"
            >
              <Upload size={18} />
              Upload a video
            </Link>

            <Link
              href="/videos"
              className="group flex items-center gap-2 px-3 py-3 font-medium text-zinc-300 transition hover:text-white"
            >
              Browse library
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-zinc-500">
            <span>Next.js</span>
            <span>MongoDB</span>
            <span>ImageKit</span>
            <span>NextAuth</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative hidden lg:block">

          <div className="absolute -inset-8 bg-violet-500/5 blur-3xl" />

          <div className="relative rotate-[1.5deg] border border-white/10 bg-zinc-900 p-3 shadow-2xl">

            {/* Fake browser header */}
            <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>

              <span className="text-xs text-zinc-600">
                streamvault/videos
              </span>
            </div>

            {/* Preview */}
            <div className="relative mt-3 aspect-video overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-950">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-xl">
                  <Play size={25} className="ml-1 fill-black" />
                </div>
              </div>

              <div className="absolute bottom-4 left-4">
                <p className="font-medium text-white">
                  Evening ride.mp4
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  1080p • 01:24
                </p>
              </div>
            </div>

            {/* Video info */}
            <div className="flex items-center justify-between px-2 py-5">
              <div>
                <p className="text-sm font-medium text-white">
                  Recently uploaded
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Delivered through ImageKit
                </p>
              </div>

              <span className="rounded-md border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                Ready
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}