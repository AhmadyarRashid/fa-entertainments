"use client";

import React, { useEffect } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  slotId: string;
  variant?: "leaderboard" | "in-feed" | "player-companion";
  dark?: boolean;
  onSponsorClick?: () => void;
}

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

export function AdBanner({
  slotId,
  variant = "leaderboard",
  dark = false,
  onSponsorClick,
}: AdBannerProps) {
  useEffect(() => {
    if (!ADSENSE_CLIENT) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad script not initialized yet
    }
  }, [slotId]);

  if (ADSENSE_CLIENT) {
    return (
      <div
        className={`overflow-hidden rounded-[28px] border p-4 text-center ${
          dark
            ? "border-white/10 bg-white/[0.03]"
            : "border-black/[0.05] bg-white"
        }`}
      >
        <div
          className={`mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] ${
            dark ? "text-white/35" : "text-[#86868B]"
          }`}
        >
          Sponsored
        </div>
        <ins
          className="adsbygoogle block"
          style={{
            display: "block",
            minHeight: variant === "in-feed" ? "240px" : "90px",
          }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Clean, consumer-facing Sponsor Spotlight (zero internal developer wording)
  if (variant === "in-feed") {
    return (
      <div className="flex h-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/12 bg-gradient-to-br from-[#1B1A26] to-[#121520] p-7 text-white transition-all duration-400 hover:-translate-y-1 hover:border-amber-400/40">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
            <Sparkles className="h-3 w-3" />
            Brand Spotlight
          </span>
          <h3 className="mt-5 text-[21px] font-semibold leading-snug tracking-[-0.02em]">
            Feature your brand to 810K+ story viewers
          </h3>
          <p className="mt-3 text-[14px] leading-relaxed text-white/60">
            Showcase your product inside Fabloryn&apos;s Screening Room with
            high-retention audience attention.
          </p>
        </div>

        {onSponsorClick && (
          <button
            type="button"
            onClick={onSponsorClick}
            className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#1D1D1F] transition hover:bg-amber-50 cursor-pointer"
          >
            Partner With Us
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-between gap-4 rounded-full border px-6 py-3.5 sm:flex-row ${
        dark
          ? "border-white/10 bg-white/[0.04] text-white"
          : "border-black/[0.06] bg-white/90 text-[#1D1D1F] shadow-xs"
      }`}
    >
      <div className="flex items-center gap-3 text-[13.5px]">
        <span
          className={`rounded-full px-3 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] ${
            dark
              ? "bg-amber-400/15 text-amber-300"
              : "bg-[#F5F5F7] text-[#6E6E73]"
          }`}
        >
          Partner Spot
        </span>
        <span className={dark ? "text-white/75" : "text-[#424245]"}>
          {variant === "player-companion"
            ? "Feature your brand beside Fabloryn's most-watched stories."
            : "Reach 810K+ family & lifestyle viewers across Fabloryn Studios."}
        </span>
      </div>

      {onSponsorClick && (
        <button
          type="button"
          onClick={onSponsorClick}
          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-4.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
            dark
              ? "bg-white text-[#1D1D1F] hover:bg-amber-50"
              : "bg-[#1D1D1F] text-white hover:bg-[#0071E3]"
          }`}
        >
          Sponsor Here
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
