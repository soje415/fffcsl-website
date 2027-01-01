"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { SOCIALS } from "@/components/social-links";

function iconPath(name: string) {
  return SOCIALS.find((s) => s.name === name)?.path ?? "";
}

function BrandIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d={iconPath(name)} />
    </svg>
  );
}

export function ShareBar({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = useState(false);
  // Only phones/tablets have a native share sheet; false during server render.
  const canShare = useSyncExternalStore(
    () => () => {},
    () => "share" in navigator,
    () => false
  );

  const url = () => `${window.location.origin}/news/${slug}`;

  function open(href: string) {
    window.open(href, "_blank", "noopener,noreferrer");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: fall back to the native share sheet if there is one.
      if (navigator.share) navigator.share({ title, url: url() }).catch(() => {});
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, url: url() });
    } catch {
      /* cancelled */
    }
  }

  const btn =
    "inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-forest-dark transition-colors hover:border-forest/40 hover:bg-cream-soft";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-widest text-ink-soft">Share</span>
      <button
        type="button"
        className={btn}
        onClick={() => open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${url()}`)}`)}
      >
        <BrandIcon name="WhatsApp" /> WhatsApp
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`)}
      >
        <BrandIcon name="Facebook" /> Facebook
      </button>
      <button
        type="button"
        className={btn}
        onClick={() =>
          open(`https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`)
        }
      >
        <BrandIcon name="X (Twitter)" /> X
      </button>
      <button type="button" className={btn} onClick={copy} aria-live="polite">
        {copied ? <Check size={15} className="text-forest" /> : <Link2 size={15} />}
        {copied ? "Link copied" : "Copy link"}
      </button>
      {canShare && (
        <button type="button" className={`${btn} sm:hidden`} onClick={nativeShare}>
          <Share2 size={15} /> More
        </button>
      )}
    </div>
  );
}
