"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Download, Share2 } from "lucide-react";
import {
  getStatusCardActivity,
  STATUS_WORLDS,
  TOTAL_ACTIVITIES_PER_SECTION,
} from "@/lib/curriculumEngine";
import { RewardBadge, usePlaygroundProgress } from "@/lib/progressDb";
import { playTapPop } from "@/lib/soundEffects";
import {
  downloadStatusCardPng,
  shareStatusCardImage,
} from "@/lib/printableGenerator";
import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { LevelMap } from "@/components/playground/LevelMapDrawer";
import { CelebrationModal } from "@/components/playground/CelebrationModal";

function StatusPlaygroundInner() {
  const searchParams = useSearchParams();
  const {
    ready,
    totalStars,
    totalCompleted,
    isCompleted,
    isUnlocked,
    getContinueLevel,
    markComplete,
    trackVisit,
  } = usePlaygroundProgress();

  const [level, setLevel] = useState(1);
  const [initializedFromDb, setInitializedFromDb] = useState(false);
  const [theme, setTheme] = useState<
    "midnight" | "sunset" | "porcelain" | "emerald"
  >("midnight");
  const [customAuthor, setCustomAuthor] = useState("");
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [notice, setNotice] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [parentUnlockAll, setParentUnlockAll] = useState(true); // Status cards open freely by default, while still rewarding stars!

  const [celebration, setCelebration] = useState<{
    open: boolean;
    earnedStars: number;
    nextLevel: number;
    badge: RewardBadge | null;
  }>({ open: false, earnedStars: 3, nextLevel: 2, badge: null });

  useEffect(() => {
    if (!ready || initializedFromDb) return;
    const paramLvl = Number(searchParams.get("level"));
    if (paramLvl >= 1 && paramLvl <= TOTAL_ACTIVITIES_PER_SECTION) {
      setLevel(paramLvl);
    } else {
      setLevel(getContinueLevel("status"));
    }
    setInitializedFromDb(true);
  }, [ready, initializedFromDb, searchParams, getContinueLevel]);

  const card = getStatusCardActivity(level);
  const alreadyDone = isCompleted("status", level);

  useEffect(() => {
    setTheme(card.defaultTheme);
    setNotice("");
    if (ready) {
      trackVisit("status", level, card.storyTitle);
    }
  }, [ready, level, card.defaultTheme, card.storyTitle, trackVisit]);

  const completeCardAction = async () => {
    const res = await markComplete("status", level, card.storyTitle);
    if (!res.alreadyDone) {
      setCelebration({
        open: true,
        earnedStars: res.earnedStars,
        nextLevel: Math.min(TOTAL_ACTIVITIES_PER_SECTION, res.nextLevelUnlocked),
        badge: res.newlyUnlockedBadge,
      });
    }
  };

  const handleDownload = async () => {
    downloadStatusCardPng({
      quote: card.quote,
      storyTitle: card.storyTitle,
      theme,
      customAuthor,
    });
    setNotice("HD Status image downloaded! Ready to post.");
    await completeCardAction();
  };

  const handleShare = async () => {
    setSharing(true);
    setNotice("");
    const result = await shareStatusCardImage({
      quote: card.quote,
      storyTitle: card.storyTitle,
      theme,
      customAuthor,
    });
    setSharing(false);
    if (result === "shared") {
      setNotice("HD Status image shared! Pick WhatsApp, Instagram, or any app.");
      await completeCardAction();
    } else if (result === "copied_and_saved") {
      setNotice(
        "HD Status image copied & saved! Paste (Cmd+V / Ctrl+V) or attach it in any app."
      );
      await completeCardAction();
    } else if (result === "downloaded") {
      setNotice("HD Status image saved! Ready to post on your status.");
      await completeCardAction();
    }
  };

  const themeClasses = {
    midnight:
      "bg-gradient-to-br from-[#0B0B10] to-[#1C1A29] text-white border-white/15",
    sunset:
      "bg-gradient-to-br from-[#2A120A] to-[#7C3216] text-white border-amber-300/20",
    porcelain:
      "bg-gradient-to-br from-[#FBFBFD] to-[#E8E8EE] text-[#1D1D1F] border-black/10",
    emerald:
      "bg-gradient-to-br from-[#071E19] to-[#103F35] text-white border-emerald-300/20",
  };

  const goToLevel = (nextLvl: number) => {
    setLevel(nextLvl);
    setCelebration((c) => ({ ...c, open: false }));
    if (soundEnabled) playTapPop(620);
  };

  return (
    <PlaygroundShell
      title={`💛 Daily Status Studio — Card #${level}`}
      subtitle={`${card.world.emoji} ${card.world.name} • 1,020 Free When Hearts Return HD Status Cards`}
      totalStars={totalStars}
      completedCount={totalCompleted}
      soundEnabled={soundEnabled}
      onToggleSound={() => setSoundEnabled(!soundEnabled)}
      parentUnlockAll={parentUnlockAll}
      onToggleParentUnlock={() => setParentUnlockAll(!parentUnlockAll)}
    >
      <div className="rounded-[36px] border border-black/[0.06] bg-white p-6 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.08)] sm:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-4 py-1 text-[12.5px] font-bold"
                style={{
                  backgroundColor: card.world.softBg,
                  color: card.world.accent,
                }}
              >
                {card.world.emoji} {card.world.name}
              </span>
              <span className="rounded-full bg-[#F5F5F7] px-3.5 py-1 text-[12.5px] font-bold text-[#1D1D1F]">
                Card #{level} / {TOTAL_ACTIVITIES_PER_SECTION}
              </span>
              {alreadyDone && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-bold text-emerald-800">
                  <Check className="h-3.5 w-3.5" />
                  Saved ⭐
                </span>
              )}
            </div>

            <h2 className="mt-4 text-[28px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
              {card.storyTitle}
            </h2>
            <p className="mt-3 rounded-[22px] bg-[#FBFBFD] border border-black/[0.06] p-5 text-[17.5px] font-medium leading-relaxed text-[#1D1D1F]">
              &ldquo;{card.quote}&rdquo;
            </p>

            {/* Theme Switcher */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="text-[13px] font-bold text-[#424245]">
                Theme:
              </span>
              {(
                [
                  { id: "midnight", label: "Midnight Gold" },
                  { id: "sunset", label: "Warm Sunset" },
                  { id: "porcelain", label: "Apple Light" },
                  { id: "emerald", label: "Emerald Peace" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`rounded-full px-4 py-2 text-[13px] font-bold transition cursor-pointer ${
                    theme === t.id
                      ? "bg-[#1D1D1F] text-white"
                      : "bg-[#F5F5F7] text-[#424245]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-5">
              <input
                type="text"
                value={customAuthor}
                onChange={(e) => setCustomAuthor(e.target.value)}
                placeholder="Optional: Add your name at the bottom..."
                className="w-full rounded-full border border-black/10 bg-[#FBFBFD] px-5 py-3.5 text-[14px] outline-none focus:border-[#E87A3E]"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3.5 text-[14px] font-bold text-white transition hover:bg-[#E87A3E] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download HD Status
              </button>
              <button
                type="button"
                disabled={sharing}
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-[14px] font-bold text-white transition hover:bg-[#0077ED] disabled:opacity-60 cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
                {sharing ? "Preparing..." : "Share"}
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `"${card.quote}" — ${card.storyTitle} (@when_hearts_return)`
                  );
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-5 py-3.5 text-[13.5px] font-bold text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {notice && (
              <p className="mt-3 text-[13.5px] font-semibold text-emerald-700">
                {notice}
              </p>
            )}
          </div>

          {/* 9:16 Live Preview */}
          <div className="flex justify-center lg:col-span-5">
            <div
              className={`flex aspect-[9/16] w-full max-w-[285px] flex-col items-center justify-between rounded-[36px] border p-7 text-center shadow-[0_28px_64px_-18px_rgba(0,0,0,0.28)] transition-all duration-500 ${themeClasses[theme]}`}
            >
              <span className="rounded-full bg-white/12 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400">
                When Hearts Return
              </span>
              <div className="my-auto px-1">
                <div className="font-serif text-[46px] leading-none text-amber-400">
                  &ldquo;
                </div>
                <p className="mt-1 text-[16.5px] font-semibold leading-snug tracking-[-0.015em]">
                  {card.quote}
                </p>
                <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-amber-400" />
                <p className="mt-3 text-[11.5px] opacity-70">
                  {card.storyTitle}
                </p>
                {customAuthor.trim() && (
                  <p className="mt-1 text-[11px] font-medium opacity-85">
                    — {customAuthor.trim()}
                  </p>
                )}
              </div>
              <div className="text-[10.5px] font-medium opacity-60">
                @when_hearts_return • Fabloryn Studios
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <LevelMap
          section="status"
          worlds={STATUS_WORLDS}
          currentLevel={level}
          isCompleted={isCompleted}
          isUnlocked={isUnlocked}
          parentUnlockAll={parentUnlockAll}
          onSelectLevel={goToLevel}
        />
      </div>

      <CelebrationModal
        open={celebration.open}
        title={card.storyTitle}
        level={level}
        earnedStars={celebration.earnedStars}
        nextLevelUnlocked={celebration.nextLevel}
        newlyUnlockedBadge={celebration.badge}
        soundEnabled={soundEnabled}
        onNextLevel={() => goToLevel(celebration.nextLevel)}
        onReplay={() => setCelebration((c) => ({ ...c, open: false }))}
        onClose={() => setCelebration((c) => ({ ...c, open: false }))}
      />
    </PlaygroundShell>
  );
}

export default function StatusPlaygroundPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading Status Studio...</div>}>
      <StatusPlaygroundInner />
    </Suspense>
  );
}
