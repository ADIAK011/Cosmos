"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { searchCosmos } from "@/data/search-index";
import { cn } from "@/lib/cn";

const QUICK_SUGGESTIONS = [
  "Earth",
  "Mars",
  "Saturn",
  "Black holes",
  "Andromeda",
  "Nebulae",
  "Chandrayaan-3",
  "Light-year",
  "Exoplanets",
];

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => searchCosmos(query, 12), [query]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (event.key === "Enter" && results[activeIndex]) {
        event.preventDefault();
        router.push(results[activeIndex].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, activeIndex, onClose, router]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#03050B]/82 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Global COSMOS Search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/14 bg-[#080D1A] shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-stellar-cyan" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search planets, black holes, nebulae, missions, units…"
            aria-label="Search COSMOS database"
            className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
              }}
              className="rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary hover:bg-white/5 hover:text-ink-primary"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-ink-secondary hover:bg-white/5 hover:text-ink-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Suggestions when empty */}
        {!query && (
          <div className="flex flex-wrap gap-1.5 border-b border-white/[0.06] px-4 py-3">
            <span className="mr-1 self-center font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Suggested:
            </span>
            {QUICK_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-ink-secondary transition-colors hover:border-stellar-cyan/40 hover:text-ink-primary"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results list */}
        <div className="max-h-[58vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="font-display text-base text-ink-primary">
                No cosmic entries found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Try searching for a planet (Saturn, Mars), deep-space object (Andromeda, Orion),
                mission (Voyager, Chandrayaan-3), or concept (Time dilation, Light-year).
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results" className="space-y-0.5">
              {results.map((item, idx) => (
                <li key={item.id} role="option" aria-selected={idx === activeIndex}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      router.push(item.href);
                      onClose();
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 rounded-lg px-3.5 py-2.5 text-left transition-colors",
                      idx === activeIndex
                        ? "bg-white/[0.07] text-ink-primary"
                        : "text-ink-secondary hover:bg-white/[0.04]"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-display text-sm font-medium text-ink-primary">
                          {item.title}
                        </span>
                        <span className="shrink-0 rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-stellar-cyan">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-ink-secondary">{item.subtitle}</p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2 font-mono text-[10px] tracking-[0.08em] text-ink-muted">
          <span>↑ ↓ navigate · Enter open · Esc close</span>
          <span>{results.length} {results.length === 1 ? "result" : "results"}</span>
        </div>
      </div>
    </div>
  );
}
