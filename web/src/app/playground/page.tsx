"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Palette,
  Pencil,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
} from "lucide-react";
import {
  PlaygroundSection,
  REWARD_BADGES,
  usePlaygroundProgress,
} from "@/lib/progressDb";
import { TOTAL_ACTIVITIES_PER_SECTION } from "@/lib/curriculumEngine";
import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { playTapPop } from "@/lib/soundEffects";

const SECTION_CARDS: {
  id: PlaygroundSection;
  href: string;
  title: string;
  emoji: string;
  tagline: string;
  gradient: string;
  icon: React.ElementType;
  badgeText: string;
}[] = [
  {
    id: "coloring",
    href: "/playground/coloring",
    title: "Coloring Studio",
    emoji: "🎨",
    tagline:
      "1,020 fun coloring worlds! Tap to paint with colored guides or print crisp uncolored sheets.",
    gradient: "from-[#EFF6FF] via-[#E0F2FE] to-[#FFFFFF]",
    icon: Palette,
    badgeText: "1,020 Coloring Pages",
  },
  {
    id: "dots",
    href: "/playground/dots",
    title: "Count, Dots & Writing",
    emoji: "✏️",
    tagline:
      "1,020 progressive puzzles from 1–5 to 1–20 & A–Z! Voice counting + printable tracing worksheets.",
    gradient: "from-[#F0FDF4] via-[#DCFCE7] to-[#FFFFFF]",
    icon: Pencil,
    badgeText: "1,020 Counting & ABC Puzzles",
  },
  {
    id: "stories",
    href: "/playground/stories",
    title: "Audio Storybooks",
    emoji: "📖",
    tagline:
      "1,020 interactive Mini & Bobo stories with real spoken narration, chimes & fun star quizzes.",
    gradient: "from-[#FFFBEB] via-[#FEF3C7] to-[#FFFFFF]",
    icon: Volume2,
    badgeText: "1,020 Audio Stories",
  },
  {
    id: "status",
    href: "/playground/status",
    title: "Daily Status Studio",
    emoji: "💛",
    tagline:
      "1,020 When Hearts Return reflection cards! Customize themes and save or share HD status images.",
    gradient: "from-[#FFF7ED] via-[#FFEDD5] to-[#FFFFFF]",
    icon: Heart,
    badgeText: "1,020 HD Status Cards",
  },
];

const SECTION_PATH: Record<PlaygroundSection, string> = {
  coloring: "/playground/coloring",
  dots: "/playground/dots",
  stories: "/playground/stories",
  status: "/playground/status",
};

export default function PlaygroundHubPage() {
  const {
    ready,
    lastPlayed,
    totalStars,
    totalCompleted,
    sectionCompletedCount,
    unlockedBadges,
    getContinueLevel,
    resetProgress,
  } = usePlaygroundProgress();

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <PlaygroundShell
      title="Fabloryn Kids Playground 🌈"
      subtitle="4,080+ free preschool learning activities, printable worksheets & daily stories—your progress saves automatically right on this device!"
      totalStars={totalStars}
      completedCount={totalCompleted}
      soundEnabled={soundEnabled}
      onToggleSound={() => setSoundEnabled(!soundEnabled)}
      backHref="/"
      backLabel="Back to Studio"
    >
      {/* Continue Where You Left Off Hero Card */}
      {ready && lastPlayed && (
        <div className="mb-10 overflow-hidden rounded-[34px] border-2 border-[#0071E3]/20 bg-gradient-to-r from-[#0071E3] via-[#0EA5E9] to-[#30B0C7] p-7 text-white shadow-[0_22px_54px_-16px_rgba(0,113,227,0.35)] sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.08em] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                Continue Where You Left Off
              </span>
              <h2 className="mt-3 text-[28px] font-bold tracking-[-0.025em] sm:text-[34px]">
                Ready for Level {getContinueLevel(lastPlayed.section)}?
              </h2>
              <p className="mt-1.5 text-[15.5px] text-white/85">
                Last completed: <strong>{lastPlayed.title}</strong> (Level{" "}
                {lastPlayed.level}) • Saved automatically in your browser.
              </p>
            </div>

            <Link
              href={`${SECTION_PATH[lastPlayed.section]}?level=${getContinueLevel(lastPlayed.section)}`}
              onClick={() => soundEnabled && playTapPop(660)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-4 text-[15.5px] font-bold text-[#1D1D1F] shadow-xl transition hover:scale-[1.03] active:scale-[0.98]"
            >
              <Play className="h-4.5 w-4.5 fill-current text-[#0071E3]" />
              Continue Playing
            </Link>
          </div>
        </div>
      )}

      {/* 4 Big Child-Friendly Section Cards */}
      <div className="grid gap-7 md:grid-cols-2">
        {SECTION_CARDS.map((card) => {
          const done = sectionCompletedCount[card.id] || 0;
          const nextLevel = getContinueLevel(card.id);
          const pct = Math.min(
            100,
            Math.round((done / TOTAL_ACTIVITIES_PER_SECTION) * 100)
          );

          return (
            <Link
              key={card.id}
              href={`${card.href}?level=${nextLevel}`}
              onClick={() => soundEnabled && playTapPop(580)}
              className={`group flex flex-col justify-between rounded-[34px] border border-black/[0.06] bg-gradient-to-br p-7 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.06)] transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_26px_54px_-16px_rgba(0,0,0,0.12)] sm:p-8 ${card.gradient}`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-white text-[34px] shadow-sm transition-transform duration-300 group-hover:scale-110">
                    {card.emoji}
                  </span>
                  <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-bold text-[#1D1D1F] shadow-xs">
                    {card.badgeText}
                  </span>
                </div>

                <h2 className="mt-5 text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
                  {card.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#424245]">
                  {card.tagline}
                </p>
              </div>

              <div className="mt-7">
                {/* Progress Bar */}
                <div className="flex items-center justify-between text-[12.5px] font-bold text-[#6E6E73]">
                  <span>
                    {done} / {TOTAL_ACTIVITIES_PER_SECTION.toLocaleString()}{" "}
                    Completed
                  </span>
                  <span className="text-[#0071E3]">
                    {done > 0 ? `Next: Level ${nextLevel}` : "Start Level 1"}
                  </span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-black/[0.07]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0071E3] to-[#34C759] transition-all duration-700"
                    style={{ width: `${Math.max(done > 0 ? 4 : 0, pct)}%` }}
                  />
                </div>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-[14px] font-bold text-white transition group-hover:bg-[#0071E3]">
                  {done > 0 ? `Continue Level ${nextLevel}` : "Start Playing Free"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Trophy & Stickers Reward Shelf (Unlockable on Completing Activities) */}
      <section className="mt-14 rounded-[34px] border border-black/[0.06] bg-white p-7 shadow-xs sm:p-9">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-amber-600">
              <Trophy className="h-4 w-4" />
              Sticker &amp; Trophy Shelf
            </div>
            <h2 className="mt-1 text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
              Complete activities to unlock rewards!
            </h2>
          </div>
          <div className="text-[14px] font-bold text-[#6E6E73]">
            {unlockedBadges.length} / {REWARD_BADGES.length} Unlocked
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {REWARD_BADGES.map((badge) => {
            const earned = totalStars >= badge.requiredStars;
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center rounded-[24px] border-2 p-5 text-center transition-all ${
                  earned
                    ? "border-amber-300 bg-gradient-to-b from-amber-50 to-white shadow-sm"
                    : "border-dashed border-black/10 bg-[#FBFBFD] opacity-65"
                }`}
              >
                <div
                  className={`text-[40px] leading-none ${earned ? "animate-float-slow" : "grayscale"}`}
                >
                  {badge.emoji}
                </div>
                <div className="mt-3 text-[14px] font-bold text-[#1D1D1F]">
                  {badge.name}
                </div>
                <div className="mt-1 text-[11.5px] font-medium text-[#6E6E73]">
                  {earned ? "Unlocked! ⭐" : `${badge.requiredStars} ⭐ needed`}
                </div>
              </div>
            );
          })}
        </div>

        {totalCompleted > 0 && (
          <div className="mt-8 flex items-center justify-end border-t border-black/[0.06] pt-5">
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium text-[#6E6E73]">
                  Reset all saved progress?
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    await resetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-full bg-red-600 px-4 py-1.5 text-[12.5px] font-bold text-white cursor-pointer"
                >
                  Yes, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-full bg-[#F5F5F7] px-4 py-1.5 text-[12.5px] font-semibold text-[#1D1D1F] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#86868B] hover:text-red-600 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Device Progress
              </button>
            )}
          </div>
        )}
      </section>
    </PlaygroundShell>
  );
}
