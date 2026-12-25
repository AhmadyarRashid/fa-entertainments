"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Globe,
  Heart,
  Instagram,
  Mail,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  X,
  Youtube,
  BookOpen,
  CreditCard,
  Building2,
  Eye,
  TrendingUp,
} from "lucide-react";
import {
  BRAND,
  DIGITAL_PRODUCTS,
  MAGICAL_LAUGH_POSTERS,
  MOBILE_APPS,
  SERVICE_PACKAGES,
  STUDIO_WORLDS,
  VIRAL_INSTAGRAM_POSTERS,
} from "@/lib/brand";
import { BrandLogo } from "./BrandLogo";
import { Navbar } from "./Navbar";
import { VideoTheater, ChannelBrandingMap } from "./VideoTheater";
import { AdBanner } from "./AdBanner";
import { AnimatedCounter, Reveal, ScrollProgressBar } from "./Motion";
import { InteractiveStudio } from "./InteractiveStudio";

export default function StudioLanding() {
  const [audienceTab, setAudienceTab] = useState<"b2b" | "b2c">("b2b");
  const [reelsTab, setReelsTab] = useState<"when-hearts-return" | "magical-laugh-world">(
    "when-hearts-return"
  );
  const [activeAppId, setActiveAppId] = useState<
    "miniworld-kids" | "hearts-daily" | "story-creator"
  >("miniworld-kids");
  const [channelBranding, setChannelBranding] = useState<ChannelBrandingMap>(
    {}
  );

  // Modals
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderPackageName, setOrderPackageName] = useState(
    "Miniature Product Reel"
  );
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [mediaKitOpen, setMediaKitOpen] = useState(false);

  // Forms
  const [orderForm, setOrderForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    notes: "",
  });
  const [orderStatus, setOrderStatus] = useState<{
    loading: boolean;
    message?: string;
    referenceId?: string;
    error?: string;
  }>({ loading: false });

  const [storyForm, setStoryForm] = useState({
    authorName: "",
    email: "",
    title: "",
    story: "",
  });
  const [storyStatus, setStoryStatus] = useState<{
    loading: boolean;
    message?: string;
    error?: string;
  }>({ loading: false });

  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistPlatform, setWaitlistPlatform] = useState("ios_and_android");
  const [waitlistStatus, setWaitlistStatus] = useState<{
    loading: boolean;
    message?: string;
    error?: string;
  }>({ loading: false });

  const visiblePackages = SERVICE_PACKAGES.filter(
    (pkg) => pkg.audience === audienceTab
  );

  const activeApp =
    MOBILE_APPS.find((app) => app.id === activeAppId) || MOBILE_APPS[0];

  const formatPrice = (usd: number) => {
    if (usd === 0) return "Free";
    return `$${usd.toLocaleString()}`;
  };

  const openOrderModal = (packageName?: string) => {
    setOrderPackageName(packageName || "Brand Partnership or Custom Film");
    setOrderStatus({ loading: false });
    setOrderModalOpen(true);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderStatus({ loading: true });
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...orderForm,
          packageName: orderPackageName,
          currency: "USD",
          type: audienceTab === "b2b" ? "brand_reel" : "family_tribute",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setOrderStatus({
        loading: false,
        message: data.message,
        referenceId: data.referenceId,
      });
      setOrderForm({ name: "", email: "", whatsapp: "", notes: "" });
    } catch (err) {
      setOrderStatus({
        loading: false,
        error:
          err instanceof Error ? err.message : "Could not submit your request.",
      });
    }
  };

  const handleStorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStoryStatus({ loading: true });
    try {
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(storyForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setStoryStatus({ loading: false, message: data.message });
      setStoryForm({ authorName: "", email: "", title: "", story: "" });
    } catch (err) {
      setStoryStatus({
        loading: false,
        error:
          err instanceof Error ? err.message : "Could not submit your story.",
      });
    }
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistStatus({ loading: true });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: waitlistEmail,
          appId: activeAppId,
          platform: waitlistPlatform,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not join waitlist.");
      setWaitlistStatus({ loading: false, message: data.message });
      setWaitlistEmail("");
    } catch (err) {
      setWaitlistStatus({
        loading: false,
        error:
          err instanceof Error ? err.message : "Could not join the waitlist.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F]">
      <ScrollProgressBar />

      <Navbar
        onOpenOrder={openOrderModal}
        onOpenStoryModal={() => {
          setStoryStatus({ loading: false });
          setStoryModalOpen(true);
        }}
      />

      {/* ================= SERENE APPLE KEYNOTE HERO ================= */}
      <section className="hero-glow relative overflow-hidden pt-32 pb-28 sm:pt-44 sm:pb-36">
        <div
          aria-hidden="true"
          className="animate-orb-drift pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#E87A3E]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-orb-drift pointer-events-none absolute top-24 right-1/5 h-80 w-80 rounded-full bg-[#0071E3]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white/85 px-4.5 py-2 text-[13px] font-medium text-[#1D1D1F]/85 shadow-sm backdrop-blur-md">
                <span className="animate-pulse-soft h-2 w-2 rounded-full bg-[#E87A3E]" />
                <span>
                  <strong className="text-[#1D1D1F]">860K+ Views</strong> Across
                  3 Original Worlds • Top Reel{" "}
                  <strong className="text-[#E87A3E]">217K</strong>
                </span>
              </div>

              <h1 className="text-[46px] font-semibold leading-[1.03] tracking-[-0.04em] text-[#1D1D1F] sm:text-[68px] lg:text-[78px]">
                Stories that stay.
                <br />
                <span className="bg-gradient-to-r from-[#E87A3E] via-[#D97706] to-[#0071E3] bg-clip-text text-transparent">
                  Worlds that wonder.
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-[17.5px] leading-[1.65] text-[#6E6E73] sm:text-[19.5px]">
                {BRAND.subTagline}
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#cinema"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-8 py-4 text-[15px] font-medium text-white shadow-[0_14px_34px_rgba(29,29,31,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0071E3] active:scale-[0.98]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Watch Live Videos
                </a>
                <button
                  type="button"
                  onClick={() => openOrderModal("Miniature Product Reel")}
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/90 px-8 py-4 text-[15px] font-medium text-[#1D1D1F] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:bg-white cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[#E87A3E]" />
                  Work With Us
                </button>
              </div>
            </div>
          </Reveal>

          {/* Animated Real Viewer Milestones */}
          <Reveal delay={140}>
            <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              <div className="apple-card flex flex-col items-center justify-center border-amber-500/20 bg-gradient-to-b from-[#FFFBF5] to-white px-6 py-7 text-center">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#D96B27]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Total Views
                </div>
                <div className="mt-3 bg-gradient-to-r from-[#E87A3E] via-[#F59E0B] to-[#D97706] bg-clip-text text-[40px] font-bold leading-none tracking-[-0.04em] text-transparent tabular-nums sm:text-[48px]">
                  <AnimatedCounter target={860} suffix="K+" />
                </div>
                <p className="mt-2 text-[13px] font-medium text-[#6E6E73]">
                  Verified Instagram Reel Views
                </p>
              </div>

              <div className="apple-card flex flex-col items-center justify-center border-sky-500/20 bg-gradient-to-b from-[#F5FAFF] to-white px-6 py-7 text-center">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0071E3]">
                  <Eye className="h-3.5 w-3.5" />
                  #1 Viral Reel
                </div>
                <div className="mt-3 bg-gradient-to-r from-[#0071E3] to-[#30B0C7] bg-clip-text text-[40px] font-bold leading-none tracking-[-0.04em] text-transparent tabular-nums sm:text-[48px]">
                  <AnimatedCounter target={217} suffix="K" />
                </div>
                <p className="mt-2 text-[13px] font-medium text-[#6E6E73]">
                  Views on &ldquo;SIGN&rdquo; Alone
                </p>
              </div>

              <div className="apple-card flex flex-col items-center justify-center px-6 py-7 text-center">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-emerald-700">
                  Original Worlds
                </div>
                <div className="mt-3 text-[40px] font-bold leading-none tracking-[-0.04em] text-[#1D1D1F] tabular-nums sm:text-[48px]">
                  <AnimatedCounter target={3} />
                </div>
                <p className="mt-2 text-[13px] font-medium text-[#6E6E73]">
                  Hearts, Mini World &amp; Laugh World
                </p>
              </div>

              <div className="apple-card flex flex-col items-center justify-center px-6 py-7 text-center">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-purple-700">
                  Coming Soon
                </div>
                <div className="mt-3 text-[40px] font-bold leading-none tracking-[-0.04em] text-[#1D1D1F] tabular-nums sm:text-[48px]">
                  <AnimatedCounter target={3} />
                </div>
                <p className="mt-2 text-[13px] font-medium text-[#6E6E73]">
                  iPhone &amp; Android Family Apps
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= VIRAL ON INSTAGRAM — REAL POSTER WALL ================= */}
      <section id="viral-reels" className="bg-[#F5F5F7] py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#E87A3E]">
                  <Instagram className="h-4 w-4" />
                  Most-Watched on Instagram
                </div>
                <h2 className="mt-3 text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F] sm:text-[50px]">
                  {reelsTab === "when-hearts-return"
                    ? "Stories that moved hundreds of thousands."
                    : "Meet Ali × Sara — 3D couple comedy."}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-[#6E6E73]">
                  {reelsTab === "when-hearts-return" ? (
                    <>
                      Real viral hits from{" "}
                      <strong className="text-[#1D1D1F]">
                        @when_hearts_return
                      </strong>
                      —led by <strong>SIGN (217K)</strong>,{" "}
                      <strong>LEFTOVERS (169K)</strong>,{" "}
                      <strong>THE CLEANER (148K)</strong>, and{" "}
                      <strong>SECOND OPINION (138K)</strong>.
                    </>
                  ) : (
                    <>
                      Relatable 3D animated couple comedy from{" "}
                      <strong className="text-[#1D1D1F]">
                        @magicallaughworld
                      </strong>
                      —42+ Reels starring <strong>Ali × Sara</strong> led by{" "}
                      <strong>Ice Cream Date (18.7K)</strong>,{" "}
                      <strong>GERMS ATTACK! (7.3K)</strong> &amp;{" "}
                      <strong>ROAD TRIP!</strong>
                    </>
                  )}
                </p>

                {/* Apple Segmented Channel Switcher for Real Instagram Posters */}
                <div className="mt-7 inline-flex flex-wrap rounded-full bg-[#E5E5EA] p-1">
                  <button
                    type="button"
                    onClick={() => setReelsTab("when-hearts-return")}
                    className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all cursor-pointer ${
                      reelsTab === "when-hearts-return"
                        ? "bg-white text-[#1D1D1F] shadow-sm"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    When Hearts Return (217K)
                  </button>
                  <button
                    type="button"
                    onClick={() => setReelsTab("magical-laugh-world")}
                    className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all cursor-pointer ${
                      reelsTab === "magical-laugh-world"
                        ? "bg-white text-[#1D1D1F] shadow-sm"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    Magical Laugh World • Ali × Sara
                  </button>
                </div>
              </div>

              <a
                href={
                  reelsTab === "when-hearts-return"
                    ? "https://www.instagram.com/when_hearts_return/reels/"
                    : "https://www.instagram.com/magicallaughworld/reels/"
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3.5 text-[14px] font-medium text-white transition hover:bg-pink-600"
              >
                <Instagram className="h-4 w-4" />
                {reelsTab === "when-hearts-return"
                  ? "Watch @when_hearts_return"
                  : "Watch @magicallaughworld"}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* 6 Real Cropped Pixar-Grade Posters */}
          <div className="mt-14 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-3">
            {(reelsTab === "when-hearts-return"
              ? VIRAL_INSTAGRAM_POSTERS
              : MAGICAL_LAUGH_POSTERS
            ).map((reel, idx) => (
              <Reveal key={reel.id} delay={(idx % 3) * 90}>
                <a
                  href={reel.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-[28px] bg-[#14141A] shadow-[0_18px_46px_-16px_rgba(0,0,0,0.22)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_32px_68px_-18px_rgba(0,0,0,0.32)]"
                >
                  <div className="aspect-[544/722] w-full overflow-hidden bg-[#0F0F14]">
                    <img
                      src={reel.poster}
                      alt={`${reel.title} — ${reel.views}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Clean Bottom Overlay Bar with Prominent, Professional Views Pill */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-4 pt-16 sm:p-5">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E87A3E] to-[#F59E0B] px-3.5 py-1 text-[13px] font-bold tracking-[-0.01em] text-white tabular-nums shadow-[0_6px_20px_rgba(232,122,62,0.45)]">
                        <Eye className="h-3.5 w-3.5 stroke-[2.4]" />
                        {reel.views}
                      </span>
                      <span className="text-[11px] font-medium text-white/75">
                        {reel.handle}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[17px] font-semibold tracking-[-0.02em] text-white sm:text-[19px]">
                        {reel.title}
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1D1D1F] shadow-md transition-transform duration-300 group-hover:scale-110">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Clean Breathable Partner Banner */}
          <Reveal delay={160}>
            <div className="mt-14">
              <AdBanner
                slotId="fabloryn-top-leaderboard-01"
                variant="leaderboard"
                onSponsorClick={() =>
                  openOrderModal("Homepage Partner Spotlight")
                }
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= LIVE PLAYABLE SCREENING ROOM (ZERO DUPLICATES / ZERO FAKES) ================= */}
      <VideoTheater
        onOpenOrder={openOrderModal}
        onChannelsLoaded={setChannelBranding}
      />

      {/* ================= FREE INTERACTIVE LEARNING, AUDIO STORIES & STATUS STUDIO ================= */}
      <InteractiveStudio />

      {/* ================= OUR TWO CHANNELS (CLEAN & AIRY) ================= */}
      <section id="worlds" className="bg-[#FBFBFD] py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#0071E3]">
                Our Channels
              </p>
              <h2 className="mt-3 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] sm:text-[48px]">
                Three loved worlds under {BRAND.name}.
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {STUDIO_WORLDS.map((world, idx) => {
              const liveBrand = channelBranding[world.id];
              const logoSrc = liveBrand?.avatarUrl || world.image;

              return (
                <Reveal key={world.id} delay={idx * 100}>
                  <article className="apple-card flex h-full flex-col overflow-hidden p-4">
                    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-[#14141A]">
                      <img
                        src={logoSrc}
                        alt={`${world.name} official channel logo`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                      />
                      <div className="absolute left-3.5 top-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3.5 py-1.5 text-[12px] font-bold shadow-sm backdrop-blur-md tabular-nums ${world.badgeColor}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          {world.viralHighlight}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[#1D1D1F]">
                        {world.name}
                      </h3>
                      <p className="mt-1 text-[14px] font-medium text-[#6E6E73]">
                        {world.tagline}
                      </p>

                      <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#424245]">
                        {world.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {world.featuredTitles.map((title) => (
                          <span
                            key={title}
                            className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]"
                          >
                            {title}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-7">
                        <a
                          href={world.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-pink-600"
                        >
                          <Instagram className="h-3.5 w-3.5" />
                          {world.instagramHandle}
                        </a>
                        {world.youtubeUrl && world.youtubeHandle && (
                          <a
                            href={world.youtubeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-medium text-[#1D1D1F] transition hover:border-black/25"
                          >
                            <Youtube className="h-3.5 w-3.5 text-red-600" />
                            YouTube
                          </a>
                        )}
                        {world.id === "when-hearts-return" && (
                          <button
                            type="button"
                            onClick={() => {
                              setStoryStatus({ loading: false });
                              setStoryModalOpen(true);
                            }}
                            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0071E3] hover:underline cursor-pointer"
                          >
                            Submit Story
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CUSTOM STUDIO & PRICING ================= */}
      <section id="custom-studio" className="bg-[#F5F5F7] py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#E87A3E]">
                {BRAND.shortName} Custom Studio
              </p>
              <h2 className="mt-3 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] sm:text-[50px]">
                Commission a story people remember.
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#6E6E73]">
                Scroll-stopping miniature product reels for brands, or heartfelt
                animated tribute gifts for families.
              </p>

              <div className="mt-9 flex items-center justify-center">
                <div className="inline-flex rounded-full bg-[#E5E5EA] p-1">
                  <button
                    type="button"
                    onClick={() => setAudienceTab("b2b")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all cursor-pointer ${
                      audienceTab === "b2b"
                        ? "bg-white text-[#1D1D1F] shadow-sm"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    For Brands &amp; NGOs
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudienceTab("b2c")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all cursor-pointer ${
                      audienceTab === "b2c"
                        ? "bg-white text-[#1D1D1F] shadow-sm"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" />
                    For Families &amp; Gifts
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {visiblePackages.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 90}>
                <div
                  className={`relative flex h-full flex-col rounded-[32px] p-8 transition-all duration-400 ${
                    pkg.highlighted
                      ? "bg-[#1D1D1F] text-white shadow-[0_28px_64px_-18px_rgba(0,0,0,0.3)] lg:-translate-y-2"
                      : "apple-card text-[#1D1D1F]"
                  }`}
                >
                  {pkg.badge && (
                    <span className="mb-5 inline-flex w-fit items-center gap-1 rounded-full bg-gradient-to-r from-[#E87A3E] to-[#F59E0B] px-3.5 py-1 text-[11.5px] font-semibold text-white">
                      <Star className="h-3 w-3 fill-current" />
                      {pkg.badge}
                    </span>
                  )}

                  <h3 className="text-[23px] font-semibold tracking-[-0.02em]">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-[14.5px] ${
                      pkg.highlighted ? "text-white/65" : "text-[#6E6E73]"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <div className="mt-7 flex items-baseline gap-2">
                    <span className="text-[38px] font-semibold tracking-[-0.03em]">
                      {formatPrice(pkg.priceUsd)}
                    </span>
                    <span
                      className={`text-[13px] ${
                        pkg.highlighted ? "text-white/50" : "text-[#86868B]"
                      }`}
                    >
                      / {pkg.turnaround}
                    </span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14.5px] leading-snug"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.highlighted
                              ? "text-amber-400"
                              : "text-[#0071E3]"
                          }`}
                        />
                        <span
                          className={
                            pkg.highlighted
                              ? "text-white/85"
                              : "text-[#424245]"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => openOrderModal(pkg.name)}
                    className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[14.5px] font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                      pkg.highlighted
                        ? "bg-white text-[#1D1D1F] hover:bg-amber-50"
                        : "bg-[#0071E3] text-white hover:bg-[#0077ED]"
                    }`}
                  >
                    Book This Package
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3 rounded-full border border-black/[0.06] bg-white px-6 py-4 text-center text-[13.5px] text-[#424245]">
              <CreditCard className="h-4 w-4 text-[#0071E3]" />
              <span>{BRAND.paymentNote}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= DIGITAL STUDIO STORE ================= */}
      <section id="store" className="bg-[#FBFBFD] py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-emerald-600">
                  Free Printables &amp; Status Packs
                </p>
                <h2 className="mt-3 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] sm:text-[46px]">
                  Everything free during launch.
                </h2>
              </div>
              <p className="max-w-sm text-[15.5px] text-[#6E6E73]">
                Download printable coloring sheets, counting worksheets, and
                When Hearts Return status cards for free.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {DIGITAL_PRODUCTS.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 90}>
                <div className="apple-card flex h-full flex-col justify-between p-7">
                  <div>
                    <div
                      className={`mb-6 flex h-36 items-center justify-center rounded-[22px] bg-gradient-to-br ${product.accent}`}
                    >
                      <BookOpen className="h-11 w-11 text-[#1D1D1F]/70" />
                    </div>
                    <div className="flex items-center justify-between text-[12px] font-semibold text-[#6E6E73]">
                      <span>{product.world}</span>
                      <span className="rounded-full bg-[#F5F5F7] px-3 py-0.5 text-[#1D1D1F]">
                        {product.format}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#6E6E73]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-black/[0.06] pt-5">
                    <span className="inline-flex items-center rounded-full bg-emerald-500/12 px-3.5 py-1 text-[15px] font-semibold text-emerald-700">
                      Free
                    </span>
                    <a
                      href={
                        product.id === "prod-free-coloring"
                          ? "/playground/coloring"
                          : product.id === "prod-coloring-book"
                            ? "/playground/dots"
                            : "/playground/status"
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#0071E3]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Open 1,020+ Free
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="mt-14">
              <AdBanner
                slotId="fabloryn-mid-leaderboard-02"
                variant="leaderboard"
                onSponsorClick={() =>
                  openOrderModal("Featured Partner Placement")
                }
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= UPCOMING MOBILE APPS (NO INTERNAL TECH WORDS) ================= */}
      <section id="apps" className="bg-[#F5F5F7] py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/10 px-4 py-1.5 text-[12.5px] font-semibold text-[#0071E3]">
                <Smartphone className="h-3.5 w-3.5" />
                Coming Soon to iPhone &amp; Android
              </div>
              <h2 className="mt-4 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] sm:text-[50px]">
                Three apps designed for daily joy.
              </h2>
              <p className="mt-4 text-[17px] text-[#6E6E73]">
                Ad-free Mini &amp; Bobo preschool learning, daily 60-second
                reflections, and personalized family storybooks.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {MOBILE_APPS.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    setActiveAppId(app.id);
                    setWaitlistStatus({ loading: false });
                  }}
                  className={`rounded-full px-6 py-3 text-[14px] font-semibold transition-all cursor-pointer ${
                    activeAppId === app.id
                      ? "bg-[#1D1D1F] text-white shadow-md"
                      : "border border-black/10 bg-white text-[#424245] hover:border-black/25"
                  }`}
                >
                  {app.name}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-12 grid items-center gap-12 rounded-[38px] border border-black/[0.06] bg-white p-7 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.06)] sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#F5F5F7] px-4 py-1.5 text-[12px] font-semibold text-[#6E6E73]">
                  {activeApp.worldBadge}
                </span>
                <h3 className="mt-5 text-[32px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[38px]">
                  {activeApp.name}
                </h3>
                <p className="mt-1 text-[17.5px] font-medium text-[#0071E3]">
                  {activeApp.subtitle}
                </p>
                <p className="mt-4 text-[15.5px] leading-relaxed text-[#424245]">
                  {activeApp.description}
                </p>

                <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
                  {activeApp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-[20px] bg-[#FBFBFD] border border-black/[0.05] p-4 text-[13.5px] font-medium text-[#1D1D1F]"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#34C759]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <form
                  onSubmit={handleWaitlistSubmit}
                  className="mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    placeholder={`Get early access to ${activeApp.name}...`}
                    className="flex-1 rounded-full border border-black/10 bg-[#FBFBFD] px-5 py-3.5 text-[14px] text-[#1D1D1F] outline-none focus:border-[#0071E3]"
                  />
                  <select
                    value={waitlistPlatform}
                    onChange={(e) => setWaitlistPlatform(e.target.value)}
                    aria-label="Mobile Platform"
                    className="rounded-full border border-black/10 bg-[#FBFBFD] px-4 py-3.5 text-[13.5px] font-medium text-[#1D1D1F] outline-none"
                  >
                    <option value="ios_and_android">iPhone &amp; Android</option>
                    <option value="ios">iPhone</option>
                    <option value="android">Android</option>
                  </select>
                  <button
                    type="submit"
                    disabled={waitlistStatus.loading}
                    className="rounded-full bg-[#0071E3] px-7 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#0077ED] disabled:opacity-60 cursor-pointer"
                  >
                    {waitlistStatus.loading ? "Joining..." : "Notify Me"}
                  </button>
                </form>

                {waitlistStatus.message && (
                  <p className="mt-3 text-[13.5px] font-medium text-emerald-700">
                    {waitlistStatus.message}
                  </p>
                )}
                {waitlistStatus.error && (
                  <p className="mt-3 text-[13.5px] font-medium text-red-600">
                    {waitlistStatus.error}
                  </p>
                )}
              </div>

              {/* Floating Apple iPhone Preview */}
              <div className="flex justify-center lg:col-span-5">
                <div className="animate-float-slow relative w-[294px] rounded-[48px] border-[8px] border-[#1D1D1F] bg-[#0B0B0F] p-3.5 shadow-[0_36px_80px_-20px_rgba(0,0,0,0.34)]">
                  <div className="mx-auto mb-3.5 h-6 w-24 rounded-full bg-black" />
                  <div className="overflow-hidden rounded-[34px] bg-[#FBFBFD] p-4 text-[#1D1D1F]">
                    <div
                      className="rounded-[24px] p-4.5 text-white transition-all duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${activeApp.accentFrom}, ${activeApp.accentTo})`,
                      }}
                    >
                      <div className="text-[11px] font-medium text-white/80">
                        {activeApp.previewStatus}
                      </div>
                      <div className="mt-1 text-[20px] font-semibold tracking-[-0.02em]">
                        {activeApp.previewTitle}
                      </div>
                      <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                        <Sparkles className="h-3 w-3" />
                        {BRAND.shortName} Original
                      </div>
                    </div>

                    <div className="mt-3.5 space-y-2.5">
                      {activeApp.previewCards.map((card) => (
                        <div
                          key={card.title}
                          className="flex items-center justify-between rounded-[18px] border border-black/[0.06] bg-white p-3.5 shadow-xs"
                        >
                          <div>
                            <div className="text-[13px] font-semibold text-[#1D1D1F]">
                              {card.title}
                            </div>
                            <div className="text-[11px] text-[#86868B]">
                              {card.meta}
                            </div>
                          </div>
                          <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#0071E3]">
                            {card.pill}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-around border-t border-black/[0.06] pt-3 text-[10px] font-medium text-[#86868B]">
                      <span className="text-[#0071E3]">Home</span>
                      <span>Library</span>
                      <span>Create</span>
                      <span>Profile</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= BRAND PARTNERSHIPS ================= */}
      <section id="sponsors" className="bg-[#1D1D1F] py-28 text-white sm:py-36">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-amber-300">
                  <Globe className="h-3.5 w-3.5" />
                  Brand Partnerships • 810K+ Proven Views
                </div>
                <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
                  Put your brand inside stories people watch to the very end.
                </h2>
                <p className="mt-5 text-[17px] leading-relaxed text-white/70">
                  Built for ethical consumer brands, charities &amp; Ramadan
                  campaigns, fragrance houses, modest fashion, and parenting or
                  early-learning brands.
                </p>

                <div className="mt-9 flex flex-wrap gap-3.5">
                  <button
                    type="button"
                    onClick={() => openOrderModal("Brand Sponsorship Campaign")}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[14.5px] font-semibold text-[#1D1D1F] transition hover:bg-amber-50 cursor-pointer"
                  >
                    <Mail className="h-4 w-4" />
                    Book a Sponsorship
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaKitOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-4 text-[14.5px] font-medium text-white transition hover:bg-white/15 cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Media Kit
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[34px] border border-white/12 bg-[#2A2A2E] p-3.5">
                  <img
                    src="/images/brand-mini-ad.jpg"
                    alt="Miniature luxury brand diorama commercial showcase"
                    className="aspect-[16/11] w-full rounded-[24px] object-cover"
                  />
                  <div className="p-5">
                    <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-amber-300">
                      Bespoke Commercial Format
                    </div>
                    <div className="mt-1.5 text-[19px] font-semibold text-white">
                      Miniature World Product Reveal
                    </div>
                    <p className="mt-1.5 text-[14px] text-white/65">
                      Scroll-stopping miniature scenes built around your real
                      product for Instagram Reels, YouTube Shorts &amp; TikTok.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= MINIMAL APPLE FOOTER ================= */}
      <footer className="border-t border-black/[0.06] bg-[#F5F5F7] py-16 text-[13.5px] text-[#6E6E73]">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="md:col-span-2">
              <BrandLogo size="md" showSubtext />
              <p className="mt-4 max-w-sm leading-relaxed">
                {BRAND.tagline} Home of When Hearts Return &amp; Baby Mini World
                (Mini &amp; Bobo).
              </p>
              <p className="mt-3 text-[12.5px] text-[#86868B]">
                Partnerships:{" "}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-medium text-[#1D1D1F] hover:text-[#0071E3]"
                >
                  {BRAND.email}
                </a>
              </p>
            </div>

            <div>
              <div className="font-semibold text-[#1D1D1F]">Channels</div>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <a
                    href="https://www.instagram.com/when_hearts_return/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#1D1D1F]"
                  >
                    IG • @when_hearts_return
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@when_hearts_return"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#1D1D1F]"
                  >
                    YT • @when_hearts_return
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/babyminiworld1/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#1D1D1F]"
                  >
                    IG • @babyminiworld1
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/magicallaughworld/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#1D1D1F]"
                  >
                    IG • @magicallaughworld
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@MiniWorld-journey"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#1D1D1F]"
                  >
                    YT • @MiniWorld-journey
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-[#1D1D1F]">Explore</div>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <a href="#viral-reels" className="hover:text-[#1D1D1F]">
                    Viral Reels
                  </a>
                </li>
                <li>
                  <a href="#cinema" className="hover:text-[#1D1D1F]">
                    Live Screening Room
                  </a>
                </li>
                <li>
                  <a href="#custom-studio" className="hover:text-[#1D1D1F]">
                    Custom Studio
                  </a>
                </li>
                <li>
                  <a href="#apps" className="hover:text-[#1D1D1F]">
                    Upcoming Apps
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-black/[0.06] pt-6 text-[12px] text-[#86868B] sm:flex-row">
            <span>
              © {new Date().getFullYear()} {BRAND.name} ({BRAND.parentCompany}).
              All rights reserved.
            </span>
            <span>Original storytelling studio • {BRAND.location}</span>
          </div>
        </div>
      </footer>

      {/* ================= ORDER / PARTNERSHIP MODAL ================= */}
      {orderModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setOrderModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[32px] bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0071E3]">
                  {BRAND.name}
                </p>
                <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                  {orderPackageName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOrderModalOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orderStatus.message ? (
              <div className="mt-6 rounded-[24px] bg-emerald-50 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="mt-3 text-[18px] font-semibold text-emerald-950">
                  Request Confirmed ({orderStatus.referenceId})
                </h4>
                <p className="mt-2 text-[14px] text-emerald-800">
                  {orderStatus.message}
                </p>
                <button
                  type="button"
                  onClick={() => setOrderModalOpen(false)}
                  className="mt-5 rounded-full bg-[#1D1D1F] px-6 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                    Your Name / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={orderForm.name}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, name: e.target.value })
                    }
                    placeholder="e.g. Ayesha / Noor Fragrances"
                    className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#0071E3]"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={orderForm.email}
                      onChange={(e) =>
                        setOrderForm({ ...orderForm, email: e.target.value })
                      }
                      placeholder="you@brand.com"
                      className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#0071E3]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                      WhatsApp (Optional)
                    </label>
                    <input
                      type="text"
                      value={orderForm.whatsapp}
                      onChange={(e) =>
                        setOrderForm({ ...orderForm, whatsapp: e.target.value })
                      }
                      placeholder="+92 300 0000000"
                      className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#0071E3]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                    Tell us about your story, product, or campaign
                  </label>
                  <textarea
                    rows={3}
                    value={orderForm.notes}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, notes: e.target.value })
                    }
                    placeholder="Share your vision, preferred language, and target timeline..."
                    className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#0071E3]"
                  />
                </div>

                {orderStatus.error && (
                  <p className="text-[13px] font-medium text-red-600">
                    {orderStatus.error}
                  </p>
                )}

                <p className="text-[12px] text-[#86868B]">
                  All packages billed in <strong>USD ($)</strong> • Secure
                  online invoice sent once your brief is reviewed.
                </p>

                <button
                  type="submit"
                  disabled={orderStatus.loading}
                  className="w-full rounded-full bg-[#0071E3] py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-[#0077ED] disabled:opacity-60 cursor-pointer"
                >
                  {orderStatus.loading ? "Sending Brief..." : "Submit Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= SUBMIT YOUR STORY MODAL ================= */}
      {storyModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setStoryModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[32px] bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#E87A3E]">
                  When Hearts Return • Community
                </p>
                <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                  Submit Your Real-Life Story
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStoryModalOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {storyStatus.message ? (
              <div className="mt-6 rounded-[24px] bg-amber-50 p-6 text-center">
                <Heart className="mx-auto h-10 w-10 text-[#E87A3E]" />
                <p className="mt-3 text-[14.5px] font-medium text-[#1D1D1F]">
                  {storyStatus.message}
                </p>
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(false)}
                  className="mt-5 rounded-full bg-[#1D1D1F] px-6 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleStorySubmit} className="mt-5 space-y-3.5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={storyForm.authorName}
                    onChange={(e) =>
                      setStoryForm({ ...storyForm, authorName: e.target.value })
                    }
                    placeholder="Your Name (or Anonymous)"
                    className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#E87A3E]"
                  />
                  <input
                    type="email"
                    value={storyForm.email}
                    onChange={(e) =>
                      setStoryForm({ ...storyForm, email: e.target.value })
                    }
                    placeholder="Email (to notify if selected)"
                    className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#E87A3E]"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={storyForm.title}
                  onChange={(e) =>
                    setStoryForm({ ...storyForm, title: e.target.value })
                  }
                  placeholder="Story Title"
                  className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#E87A3E]"
                />
                <textarea
                  rows={4}
                  required
                  value={storyForm.story}
                  onChange={(e) =>
                    setStoryForm({ ...storyForm, story: e.target.value })
                  }
                  placeholder="Share the moment of kindness, sacrifice, or gratitude that stayed with you..."
                  className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#E87A3E]"
                />
                {storyStatus.error && (
                  <p className="text-[13px] font-medium text-red-600">
                    {storyStatus.error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={storyStatus.loading}
                  className="w-full rounded-full bg-[#1D1D1F] py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-[#E87A3E] disabled:opacity-60 cursor-pointer"
                >
                  {storyStatus.loading
                    ? "Submitting..."
                    : "Submit for Animation Consideration"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= MEDIA KIT MODAL ================= */}
      {mediaKitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          onClick={() => setMediaKitOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-[32px] bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <BrandLogo size="sm" showSubtext />
              <button
                type="button"
                onClick={() => setMediaKitOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
              {BRAND.name} • 2026–2027 Media Kit
            </h3>
            <p className="mt-1.5 text-[14px] text-[#6E6E73]">
              Established animation studio with <strong>810K+ verified views</strong>{" "}
              across viral Instagram Reels (led by SIGN at 217K, LEFTOVERS at
              169K, and THE CLEANER at 148K).
            </p>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-[20px] bg-[#F5F5F7] p-4">
                <div className="text-[12px] font-semibold text-[#E87A3E]">
                  When Hearts Return • 217K Top Reel
                </div>
                <div className="mt-1 text-[14px] font-semibold text-[#1D1D1F]">
                  Emotional &amp; Values Cinema
                </div>
                <p className="mt-1 text-[12.5px] text-[#6E6E73]">
                  High DM &amp; WhatsApp share rate. Ideal for charities,
                  Ramadan campaigns, fragrances, modest fashion &amp; family
                  apps.
                </p>
              </div>
              <div className="rounded-[20px] bg-[#F5F5F7] p-4">
                <div className="text-[12px] font-semibold text-[#0071E3]">
                  Baby Mini World • Mini &amp; Bobo
                </div>
                <div className="mt-1 text-[14px] font-semibold text-[#1D1D1F]">
                  Preschool Learning &amp; Habits
                </div>
                <p className="mt-1 text-[12.5px] text-[#6E6E73]">
                  Global family reach. Ideal for parenting brands, kids
                  education, toys &amp; miniature product diorama ads.
                </p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMediaKitOpen(false);
                  openOrderModal("Brand Sponsorship Campaign");
                }}
                className="flex-1 rounded-full bg-[#0071E3] py-3.5 text-[14px] font-semibold text-white hover:bg-[#0077ED] cursor-pointer"
              >
                Request Custom Quote
              </button>
              <button
                type="button"
                onClick={() => setMediaKitOpen(false)}
                className="rounded-full border border-black/10 px-5 py-3.5 text-[14px] font-medium text-[#1D1D1F] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
