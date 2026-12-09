"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "ホーム", href: "/" },
  { label: "会社紹介", href: "/about" },
  { label: "サービス", href: "/services" },
  { label: "お問い合わせ", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-bp-paper/95 backdrop-blur border-b border-bp-ink/15 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-xl font-black text-bp-ink tracking-wider">
          Louvia
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors border-b-2 pb-0.5 ${
                pathname === item.href
                  ? "text-bp-ink border-bp-mark"
                  : "text-bp-ink/65 hover:text-bp-ink border-transparent"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-bp-navy text-white text-sm font-medium px-4 py-2 rounded-[3px] hover:bg-bp-mark hover:text-bp-navy transition-colors"
          >
            お問い合わせ
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-bp-ink"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          <span className="block w-5 h-0.5 bg-current mb-1" />
          <span className="block w-5 h-0.5 bg-current mb-1" />
          <span className="block w-5 h-0.5 bg-current" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-bp-paper border-t border-bp-ink/15 px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium ${
                pathname === item.href ? "text-bp-ink" : "text-bp-ink/60"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
