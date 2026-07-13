import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-violet-700/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-600/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          🚀 Built with Next.js • MongoDB • ImageKit
        </span>

        <h1 className="mt-8 max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Upload.
          <br />
          Share.
          <br />
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Stream.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-gray-400">
          StreamVault is a modern cloud-based video platform that lets users
          upload, manage and stream videos securely from anywhere.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <Link
            href="/upload"
            className="rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-violet-700"
          >
            Upload Video
          </Link>

          <Link
            href="/videos"
            className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
          >
            Explore Videos
          </Link>
        </div>
      </div>
    </section>
  );
}