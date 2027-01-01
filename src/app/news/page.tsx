import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { NewsCard } from "@/components/news/news-card";
import { NEWS } from "@/lib/news";

export const metadata: Metadata = {
  title: "News & Announcements",
  description:
    "Official news, appointments and announcements from the Federation of Fadama Farmers Cooperative Society Limited (FFFCSL) to its members.",
};

export default function NewsPage() {
  const [latest, ...rest] = NEWS;

  return (
    <>
      <PageHero
        eyebrow="News & Announcements"
        title="From the Federation to Every Member"
        description="Official publications, appointments and updates from the FFFCSL National Headquarters. Each announcement has its own link you can share."
      />

      <section className="py-16 sm:py-20">
        <Container>
          {latest ? (
            <>
              <Reveal>
                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-terracotta">Latest</p>
                <NewsCard item={latest} featured />
              </Reveal>

              {rest.length > 0 && (
                <>
                  <Reveal>
                    <p className="mb-4 mt-14 text-sm font-semibold uppercase tracking-widest text-terracotta">
                      Earlier announcements
                    </p>
                  </Reveal>
                  <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((item) => (
                      <Reveal key={item.slug}>
                        <NewsCard item={item} />
                      </Reveal>
                    ))}
                  </RevealGroup>
                </>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-line bg-white py-16 text-center">
              <Newspaper size={28} className="text-ink-soft" />
              <p className="mt-3 text-sm text-ink-soft">No announcements yet. Check back soon.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
