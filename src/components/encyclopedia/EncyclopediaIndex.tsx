"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpDown, Search } from "lucide-react";
import { ENCYCLOPEDIA_ARTICLES, ENCYCLOPEDIA_CATEGORIES } from "@/data/encyclopedia";
import type { EncyclopediaCategory } from "@/types/cosmos";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { TagPill } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export function EncyclopediaIndex() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | EncyclopediaCategory>("All");
  const [sortOrder, setSortOrder] = useState<"default" | "az" | "za">("default");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = ENCYCLOPEDIA_ARTICLES.filter((article) => {
      if (category !== "All" && article.category !== category) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.level.toLowerCase().includes(q)
      );
    });

    if (sortOrder === "az") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOrder === "za") {
      list = [...list].sort((a, b) => b.title.localeCompare(a.title));
    }
    return list;
  }, [query, category, sortOrder]);

  return (
    <div className="min-h-screen bg-space-black pt-16">
      <section className="border-b border-white/10 bg-[#050812]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionEyebrow>Knowledge Library // 11 Categories</SectionEyebrow>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
            Space Encyclopedia
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Clear, approachable articles introducing fundamental astronomy gradually — from rocky
            worlds and ocean moons to dark matter, exoplanet atmospheres, and the cosmic distance
            ladder.
          </p>

          {/* Search & Sort Controls */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter articles by topic, category, or level…"
                aria-label="Search encyclopedia articles"
                className="h-11 w-full rounded-full border border-white/14 bg-[#03050B] pl-10 pr-4 text-sm text-ink-primary placeholder:text-ink-muted focus:border-stellar-cyan focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setSortOrder((s) => (s === "default" ? "az" : s === "az" ? "za" : "default"))
              }
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/14 bg-[#03050B] px-5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-stellar-cyan/50 hover:text-ink-primary"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
              Sort: {sortOrder === "default" ? "Curated" : sortOrder === "az" ? "A → Z" : "Z → A"}
            </button>
          </div>

          {/* Category filter pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {(["All", ...ENCYCLOPEDIA_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  category === cat
                    ? "border-stellar-cyan bg-stellar-cyan/15 text-stellar-cyan"
                    : "border-white/12 bg-white/[0.02] text-ink-secondary hover:border-white/30 hover:text-ink-primary"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-white/10 bg-[#080D1A]/60 p-12 text-center">
            <p className="font-display text-xl text-ink-primary">No matching articles</p>
            <p className="mt-2 text-sm text-ink-secondary">
              Try clearing your search term or selecting &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-5 rounded-full border border-white/20 px-5 py-2 text-xs text-ink-primary hover:border-stellar-cyan"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                href={`/encyclopedia/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-md border border-white/10 bg-[#080D1A]/75 transition-colors hover:border-stellar-cyan/45"
              >
                {article.image && (
                  <div className="aspect-[16/9] overflow-hidden border-b border-white/[0.08] bg-black">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <TagPill>{article.category}</TagPill>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {article.readTimeMin} min · {article.level}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-medium text-ink-primary transition-colors group-hover:text-stellar-cyan">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stellar-cyan">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
