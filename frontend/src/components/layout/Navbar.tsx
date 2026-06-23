"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X, Search, Swords } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/heroes", label: "Heroes" },
  { href: "/items", label: "Items" },
  { href: "/counter", label: "Counter" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1e2d47] bg-[#070B14]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#6D4AFF] to-[#00D4FF] shadow-lg group-hover:shadow-[0_0_20px_rgba(109,74,255,0.5)] transition-shadow">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <span className="font-heading text-lg font-bold text-white hidden sm:block">
            <span className="gradient-text">MLBB</span>{" "}
            <span className="text-[#8899BB]">Counter</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                pathname === link.href
                  ? "text-white"
                  : "text-[#8899BB] hover:text-white hover:bg-white/5",
              )}
            >
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-lg bg-[#6D4AFF]/20 border border-[#6D4AFF]/30"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/counter"
            className="hidden sm:flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#6D4AFF] to-[#00D4FF] px-4 py-2 text-sm font-semibold text-white shadow-lg hover:shadow-[0_0_20px_rgba(109,74,255,0.4)] transition-all duration-200 hover:scale-105"
          >
            <Swords className="h-4 w-4" />
            Counter Finder
          </Link>
          <button
            className="md:hidden p-2 rounded-lg text-[#8899BB] hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#1e2d47] bg-[#070B14]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "bg-[#6D4AFF]/20 text-white border border-[#6D4AFF]/30"
                      : "text-[#8899BB] hover:text-white hover:bg-white/5",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/counter"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#6D4AFF] to-[#00D4FF] px-4 py-3 text-sm font-semibold text-white"
              >
                <Swords className="h-4 w-4" />
                Counter Finder
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
