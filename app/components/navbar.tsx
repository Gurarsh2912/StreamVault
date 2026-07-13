"use client";
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Video, Upload, Home } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const pathname = usePathname();
  const { data: session } = useSession();

  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      name: "Home",
      href: "/",
      icon: Home,
    },
    {
      name: "Videos",
      href: "/videos",
      icon: Video,
    },
    {
      name: "Upload",
      href: "/upload",
      icon: Upload,
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <span className="text-3xl">🎬</span>

          <span className="text-2xl font-bold text-white">
            StreamVault
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 transition-colors ${
                  pathname === item.href
                    ? "text-violet-400"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Search */}
        <div className="hidden lg:flex items-center bg-zinc-900 rounded-full px-4 py-2 w-72">
          <Search
            size={18}
            className="text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === "Enter") {
                router.push(`/videos?search=${encodeURIComponent(search)}`);
                }
            }}
            placeholder="Search videos..."
            className="bg-transparent outline-none px-3 w-full text-white"
        />
        <button onClick={() =>
            router.push(`/videos?search=${encodeURIComponent(search)}`)
        }
        >
  <Search size={18}/>
</button>
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-4">
          {!session ? (
            <>
              <Link
                href="/login"
                className="text-gray-300 hover:text-white"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-full text-white transition"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="text-white">
                {session.user?.email}
              </span>

              <button
                onClick={() => signOut()}
                className="bg-red-500 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800">

          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-6 py-4 text-white hover:bg-zinc-800"
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}

          {!session ? (
            <>
              <Link
                href="/login"
                className="block px-6 py-4"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="block px-6 py-4"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={() => signOut()}
              className="w-full text-left px-6 py-4 text-red-400"
            >
              Logout
            </button>
          )}

        </div>
      )}
    </nav>
  );
}