"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Play, Sparkles, Trophy } from "lucide-react";
import {
  PlaygroundSection,
  usePlaygroundProgress,
} from "@/lib/progressDb";
import { TOTAL_ACTIVITIES_PER_SECTION } from "@/lib/curriculumEngine";
import { Reveal } from "./Motion";

const PLAYGROUND_PORTALS: {
  id: PlaygroundSection;
  href: string;
  emoji: string;
  title: string;
  countLabel: string;
  description: string;
  bg: string;
}[] = [
  {
    id: "coloring",
    href: "/playground/coloring",
    emoji: "🎨",
    title: "Coloring Studio",
    countLabel: "1,020 Activities",
    description:
      "Tap crayons to paint 10 cute worlds with colored guides & printable B&W worksheets.",
    bg: "from-[#EFF6FF] to-[#FFFFFF]",
  },
  {
    id: "dots",
    href: "/playground/dots",
    emoji: "✏️",
    title: "Count, Dots & Writing",
    countLabel: "1,020 Activities",
    description:
      "Join-the-dots from 1–5 to 1–20 & A–Z with voice counting + printable tracing sheets.",
    bg: "from-[#F0FDF4] to-[#FFFFFF]",
  },
  {
    id: "stories",
    href: "/playground/stories",
    emoji: "📖",
    title: "Audio Storybooks",
    countLabel: "1,020 Stories",
    description:
      "Interactive Mini & Bobo storybooks with spoken audio narration & fun star quizzes.",
    bg: "from-[#FFFBEB] to-[#FFFFFF]",
  },
  {
    id: "status",
    href: "/playground/status",
    emoji: "💛",
    title: "Daily Status Cards",
    countLabel: "1,020 HD Cards",
    description:
      "When Hearts Return reflections ready to customize, save & share in HD.",
    bg: "from-[#FFF7ED] to-[#FFFFFF]",
  },
];

const SECTION_PATH: Record<PlaygroundSection, string> = {
  coloring: "/playground/coloring",
  dots: "/playground/dots",
  stories: "/playground/stories",
  status: "/playground/status",
};

export function InteractiveStudio() {
  const {
    ready,
    lastPlayed,
    totalStars,
    totalCompleted,
    sectionCompletedCount,
    unlockedBadges,
    getContinueLevel,
  } = usePlaygroundProgress();

  return (
    <section id="playground" className="bg-[#F5F5F7] py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-4 py-1.5 text-[12.5px] font-semibold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                4,080+ Free Preschool Activities • Progress Saved Automatically
              </div>
              <h2 className="mt-4 text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F] sm:text-[52px]">
                The Fabloryn Learning Playground.
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#6E6E73]">
                1,020+ interactive activities in every room—with gentle sounds,
                printable sheets, trophy unlocks, and automatic save so kids can
                always continue right where they left off.
              </p>
            </div>

            <Link
              href="/playground"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1D1D1F] px-7 py-4 text-[14.5px] font-semibold text-white shadow-md transition hover:bg-[#0071E3]"
            >
              Open Full Playground
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* Live IndexedDB Continue Banner (Appears automatically once child starts playing!) */}
        {ready && (totalCompleted > 0 || lastPlayed) && (
          <Reveal delay={80}>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[30px] bg-gradient-to-r from-[#0071E3] via-[#0EA5E9] to-[#30B0C7] p-6 text-white shadow-[0_18px_46px_-16px_rgba(0,113,227,0.35)] sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-[28px] backdrop-blur-md">
                  ⭐
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-white/85">
                    <span>{totalStars} Stars Earned</span>
                    <span>•</span>
                    <span>{totalCompleted} Activities Done</span>
                    {unlockedBadges.length > 0 && (
                      <>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Trophy className="h-3.5 w-3.5" />
                          {unlockedBadges.length} Trophies
                        </span>
                      </>
                    )}
                  </div>
                  <div className="mt-1 text-[20px] font-bold tracking-[-0.02em]">
                    {lastPlayed
                      ? `Continue Level ${getContinueLevel(lastPlayed.section)} — ${lastPlayed.title}`
                      : "Keep unlocking new worlds!"}
                  </div>
                </div>
              </div>

              {lastPlayed && (
                <Link
                  href={`${SECTION_PATH[lastPlayed.section]}?level=${getContinueLevel(lastPlayed.section)}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#1D1D1F] shadow-md transition hover:scale-[1.03]"
                >
                  <Play className="h-4 w-4 fill-current text-[#0071E3]" />
                  Continue
                </Link>
              )}
            </div>
          </Reveal>
        )}

        {/* 4 Spacious Dedicated Room Cards */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PLAYGROUND_PORTALS.map((portal, idx) => {
            const done = sectionCompletedCount[portal.id] || 0;
            const nextLevel = getContinueLevel(portal.id);

            return (
              <Reveal key={portal.id} delay={idx * 80}>
                <Link
                  href={`${portal.href}?level=${nextLevel}`}
                  className={`apple-card group flex h-full flex-col justify-between bg-gradient-to-b p-7 ${portal.bg}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-white text-[30px] shadow-xs transition-transform duration-300 group-hover:scale-110">
                        {portal.emoji}
                      </span>
                      <span className="rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-bold text-[#0071E3] shadow-xs">
                        {portal.countLabel}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                      {portal.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">
                      {portal.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-black/[0.06] pt-4">
                    <div className="flex items-center justify-between text-[12px] font-semibold text-[#6E6E73]">
                      <span>
                        {done} / {TOTAL_ACTIVITIES_PER_SECTION} Done
                      </span>
                      <span className="text-emerald-700">Free</span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0071E3] group-hover:translate-x-0.5 transition-transform">
                      {done > 0 ? `Continue Level ${nextLevel}` : "Play Now"}
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
