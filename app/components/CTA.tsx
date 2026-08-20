import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32">

      <div className="relative overflow-hidden border border-white/10 bg-zinc-900 px-8 py-16 md:px-14">

        {/* Small accent */}
        <div className="absolute left-0 top-0 h-full w-1 bg-violet-500" />

        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-sm text-zinc-500">
              Your library is waiting.
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
              Got something worth keeping?
              <br />
              Put it in the Vault.
            </h2>
          </div>

          <Link
            href="/upload"
            className="group flex w-fit items-center gap-3 border-b border-white pb-2 font-medium text-white"
          >
            Upload your first video

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

        </div>
      </div>
    </section>
  );
}