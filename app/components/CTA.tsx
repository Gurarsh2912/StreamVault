import Link from "next/link";

export default function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-28">
      <div className="rounded-3xl bg-gradient-to-r from-violet-700 to-cyan-600 p-16 text-center">
        <h2 className="text-4xl font-bold text-white">
          Ready to upload your first video?
        </h2>

        <p className="mt-6 text-lg text-white/80">
          Join StreamVault and start sharing your content with the world.
        </p>

        <Link
          href="/upload"
          className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
        >
          Upload Now
        </Link>
      </div>
    </section>
  );
}