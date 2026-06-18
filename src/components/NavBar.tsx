"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathName = usePathname();
  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/product" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200 transition group-hover:scale-105 active:scale-95">
            N
          </div>
          <span className="text-lg font-bold text-gray-900 tracking-tight transition group-hover:text-indigo-600">
            NEST COURSE
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/product"
            className={`text-sm font-medium transition ${
              pathName === "/product"
                ? "text-indigo-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
