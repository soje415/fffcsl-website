import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatNewsDate, type NewsItem } from "@/lib/news";

export function NewsMeta({ item, className }: { item: NewsItem; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3 text-xs", className)}>
      <span className="rounded-full bg-terracotta/10 px-2.5 py-1 font-semibold uppercase tracking-wide text-terracotta-dark">
        {item.category}
      </span>
      <span className="inline-flex items-center gap-1.5 text-ink-soft">
        <CalendarDays size={13} />
        <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
      </span>
    </div>
  );
}

/** Title + a two-line summary, the whole card links to the article. */
export function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  return (
    <Link
      href={`/news/${item.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-lg hover:shadow-forest/5",
        featured ? "p-8 sm:p-10" : "p-6"
      )}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-forest to-amber opacity-0 transition-opacity group-hover:opacity-100" />
      <NewsMeta item={item} />
      <h3
        className={cn(
          "mt-4 font-serif font-semibold leading-snug text-forest-dark",
          featured ? "text-2xl sm:text-3xl" : "text-lg"
        )}
      >
        {item.title}
      </h3>
      <p className={cn("mt-3 line-clamp-2 leading-relaxed text-ink-soft", featured ? "text-base" : "text-sm")}>
        {item.summary}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-forest transition-colors group-hover:text-forest-dark">
        Read full announcement
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
