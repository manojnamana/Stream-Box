'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Trending", href: "#trending" },
  { label: "Top Rated", href: "#top-rated" },
  { label: "Upcoming", href: "#upcoming" },
];

export const Header = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="text-red-500">StreamBox</span>
          <span className="hidden text-sm text-muted md:inline">Beta</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition hover:text-white ${
                pathname === item.href ? "text-white" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button
            className="rounded-full border border-white/20 px-4 py-1 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
            type="button"
          >
            Sign In
          </button>
        </div>

        <button
          className="rounded-md border border-white/20 p-2 text-white md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="relative block h-0.5 w-5 bg-white" />
        </button>
      </div>

      {isOpen ? (
        <div className="space-y-2 border-t border-white/10 bg-black/80 px-4 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-md px-2 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <button className="w-full rounded-md border border-white/20 px-2 py-2 text-sm text-white">
            Sign In
          </button>
        </div>
      ) : null}
    </header>
  );
};

