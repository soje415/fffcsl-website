import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, UserRound } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { NewsCard, NewsMeta } from "@/components/news/news-card";
import { ShareBar } from "@/components/news/share-bar";
import { NEWS, formatNewsDate, getNews, type NewsBlock } from "@/lib/news";

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getNews((await params).slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.title,
      description: item.summary,
      url: `/news/${item.slug}`,
      publishedTime: item.date,
      siteName: "FFFCSL",
    },
    twitter: { card: "summary_large_image", title: item.title, description: item.summary },
  };
}

function Block({ block }: { block: NewsBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-[17px] leading-8 text-ink">{block.text}</p>;
    case "list":
      return (
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {block.items.map((it, i) => (
            <li key={it.title} className="flex items-start gap-4 rounded-xl border border-line bg-cream-soft p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-base font-semibold text-cream">
                {block.style === "numbered" ? i + 1 : <UserRound size={18} />}
              </span>
              <div>
                {block.style !== "numbered" && <p className="text-xs font-semibold text-ink-soft">{i + 1}.</p>}
                <p className="font-serif text-lg font-semibold leading-snug text-forest-dark">{it.title}</p>
                {it.detail && <p className="mt-0.5 text-sm font-medium text-terracotta-dark">{it.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      );
    case "signoff":
      return (
        <div className="border-t border-line pt-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">Signed</p>
          <p className="mt-2 font-serif text-xl font-semibold text-forest-dark">{block.name}</p>
          <p className="text-sm font-medium text-ink">{block.role}</p>
          {block.org && <p className="text-sm text-ink-soft">{block.org}</p>}
        </div>
      );
  }
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getNews((await params).slug);
  if (!item) notFound();
  const others = NEWS.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <>
      <div className="border-b border-line bg-cream-soft">
        <Container className="max-w-4xl py-12 sm:py-16">
          <Reveal>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-dark hover:text-forest"
            >
              <ArrowLeft size={15} /> All news
            </Link>
            <NewsMeta item={item} className="mt-6" />
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-forest-dark sm:text-4xl lg:text-[2.75rem]">
              {item.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">{item.summary}</p>
            <div className="mt-7">
              <ShareBar slug={item.slug} title={item.title} />
            </div>
          </Reveal>
        </Container>
      </div>

      <section className="py-12 sm:py-16">
        <Container className="max-w-4xl">
          <Reveal>
            <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              {/* Letterhead */}
              <div className="border-b border-line bg-forest-dark px-6 py-6 text-center text-cream sm:px-10">
                <p className="font-serif text-base font-semibold tracking-wide sm:text-lg">
                  Federation of Fadama Farmers Cooperative Society Limited
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cream/70">
                  {item.issuedBy ?? "National Headquarters, Abuja"}
                </p>
              </div>
              <div className="h-1 bg-gradient-to-r from-forest via-amber to-terracotta" />

              <div className="flex flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10">
                {item.body.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
                <p className="text-sm text-ink-soft">
                  Date: <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
                </p>
              </div>
            </article>
          </Reveal>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-cream-soft p-5 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-forest-dark">Know a member who should see this?</p>
            <ShareBar slug={item.slug} title={item.title} />
          </div>
        </Container>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line bg-cream-soft py-16">
          <Container>
            <h2 className="font-serif text-2xl font-semibold text-forest-dark">More announcements</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((n) => (
                <NewsCard key={n.slug} item={n} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
