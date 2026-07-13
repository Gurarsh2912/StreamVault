export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div>
          <h2 className="text-2xl font-bold">🎬 StreamVault</h2>

          <p className="mt-2 text-gray-400">
            Built with Next.js, MongoDB, ImageKit and Tailwind CSS.
          </p>
        </div>

        <p className="text-gray-500">
          © {new Date().getFullYear()} StreamVault. All rights reserved.
        </p>
      </div>
    </footer>
  );
}