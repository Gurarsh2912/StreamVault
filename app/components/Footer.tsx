import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="flex flex-col justify-between gap-10 md:flex-row">

          {/* Brand */}
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-white">
              StreamVault
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-500">
              A personal video platform built to explore modern media
              uploading, authentication and cloud delivery.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-12 text-sm">

            <div className="flex flex-col gap-3">
              <span className="text-zinc-600">Navigate</span>

              <Link
                href="/videos"
                className="text-zinc-400 transition hover:text-white"
              >
                Videos
              </Link>

              <Link
                href="/upload"
                className="text-zinc-400 transition hover:text-white"
              >
                Upload
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-zinc-600">
                Project
              </span>

              <a
                href="https://github.com/"
                target="_blank"
                className="flex items-center gap-2 text-zinc-400 transition hover:text-white"
              >
              </a>
            </div>

          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} StreamVault
          </p>

          <p>
            Next.js · MongoDB · ImageKit
          </p>
        </div>

      </div>
    </footer>
  );
}