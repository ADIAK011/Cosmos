"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { CosmosLogo } from "./CosmosLogo";
import { SearchModal } from "./SearchModal";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Solar System", href: "/solar-system" },
  { label: "Deep Space", href: "/deep-space" },
  { label: "Black Holes", href: "/black-holes" },
  { label: "Timeline", href: "/timeline" },
  { label: "Encyclopedia", href: "/encyclopedia" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || menuOpen
            ? "border-b border-white/10 bg-[#03050B]/88 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#03050B]/75 to-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="COSMOS Home" className="shrink-0">
            <CosmosLogo className="h-7 w-7" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                    "relative px-3.5 py-2 text-[13px] tracking-[0.02em] transition-colors",
                    active ? "text-ink-primary" : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-3.5 bottom-0.5 h-px bg-stellar-cyan" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search COSMOS (Ctrl+K)"
              className="inline-flex h-9 items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 text-[12px] text-ink-secondary transition-colors hover:border-stellar-cyan/40 hover:text-ink-primary"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-ink-primary transition-colors hover:border-white/30 lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-[#03050B]/98 px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/[0.07]">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-3.5 font-display text-base",
                      active ? "text-stellar-cyan" : "text-ink-primary"
                    )}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                        Active
                      </span>
                    )}
                  </Link>
                );
              })}
              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  href="/scale"
                  onClick={() => setMenuOpen(false)}
                  className="text-xs font-mono tracking-[0.1em] text-ink-secondary hover:text-ink-primary"
                >
                  Cosmic Scale →
                </Link>
                <Link
                  href="/missions"
                  onClick={() => setMenuOpen(false)}
                  className="text-xs font-mono tracking-[0.1em] text-ink-secondary hover:text-ink-primary"
                >
                  Space Missions →
                </Link>
                <Link
                  href="/sources"
                  onClick={() => setMenuOpen(false)}
                  className="text-xs font-mono tracking-[0.1em] text-ink-secondary hover:text-ink-primary"
                >
                  Sources →
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
