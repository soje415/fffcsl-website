"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NewsCard } from "@/components/news/news-card";
import type { NewsItem } from "@/lib/news";

/** How long each announcement stays up before the next one slides in. */
const INTERVAL_MS = 5000;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * Rotates the featured news card. Pauses while hovered or focused (so a
 * reader isn't cut off), and stays still for visitors who ask for reduced
 * motion. All cards share one grid cell, so the box never jumps in height.
 */
export function NewsCarousel({ items }: { items: NewsItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const count = items.length;
  const running = count > 1 && !paused && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [running, index, count]);

  const go = (i: number) => setIndex((i + count) % count);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Latest announcements"
    >
      <div className="grid">
        {items.map((item, i) => {
          const active = i === index;
          return (
            <div
              key={item.slug}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "[grid-area:1/1] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                active ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-4 opacity-0"
              )}
            >
              <NewsCard item={item} featured />
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show announcement ${i + 1} of ${count}`}
                aria-current={i === index}
                className={cn(
                  "relative h-2 overflow-hidden rounded-full bg-line transition-all duration-300",
                  i === index ? "w-10" : "w-2 hover:bg-ink-soft/40"
                )}
              >
                {i === index && (
                  <span
                    key={`${index}-${running}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-forest"
                    style={
                      running
                        ? { animation: `news-progress ${INTERVAL_MS}ms linear forwards` }
                        : { width: "100%" }
                    }
                  />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous announcement"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-forest-dark transition-colors hover:border-forest/40 hover:bg-cream-soft"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next announcement"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-forest-dark transition-colors hover:border-forest/40 hover:bg-cream-soft"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
