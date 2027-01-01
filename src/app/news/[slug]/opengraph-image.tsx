import { ImageResponse } from "next/og";
import { NEWS, formatNewsDate, getNews } from "@/lib/news";

// The preview card shown when a news link is pasted into WhatsApp, Facebook, X, etc.
export const alt = "FFFCSL announcement";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = getNews((await params).slug);
  const title = item?.title ?? "News & Announcements";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#123a20",
          color: "#fdf8ef",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, letterSpacing: 4 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#d98324" }} />
          FFFCSL · {item ? item.category.toUpperCase() : "NEWS"}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 80 ? 54 : 64, fontWeight: 700, lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", height: 6, width: "100%", background: "linear-gradient(90deg,#1e5631,#d98324,#c2542a)" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(253,248,239,0.75)" }}>
            <span>Federation of Fadama Farmers Cooperative Society Ltd</span>
            <span>{item ? formatNewsDate(item.date) : ""}</span>
          </div>
        </div>
      </div>
    ),
    size
  );
}
