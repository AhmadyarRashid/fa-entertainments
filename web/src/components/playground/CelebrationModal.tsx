"use client";

import React, { useEffect } from "react";
import { ArrowRight, RotateCcw, Sparkles, Unlock } from "lucide-react";
import { RewardBadge } from "@/lib/progressDb";
import { playCelebrationFanfare, speakChildFriendly } from "@/lib/soundEffects";

interface CelebrationModalProps {
  open: boolean;
  title: string;
  level: number;
  earnedStars: number;
  nextLevelUnlocked: number;
  newlyUnlockedBadge: RewardBadge | null;
  soundEnabled?: boolean;
  onNextLevel: () => void;
  onReplay: () => void;
  onClose: () => void;
}

const CONFETTI_PIECES = [
  { left: "8%", color: "#FBBF24", delay: "0s" },
  { left: "16%", color: "#38BDF8", delay: "0.2s" },
  { left: "26%", color: "#F472B6", delay: "0.4s" },
  { left: "36%", color: "#4ADE80", delay: "0.1s" },
  { left: "48%", color: "#A78BFA", delay: "0.35s" },
  { left: "58%", color: "#FB923C", delay: "0.15s" },
  { left: "68%", color: "#38BDF8", delay: "0.45s" },
  { left: "78%", color: "#FBBF24", delay: "0.25s" },
  { left: "88%", color: "#F87171", delay: "0.05s" },
  { left: "94%", color: "#4ADE80", delay: "0.3s" },
];

export function CelebrationModal({
  open,
  title,
  level,
  earnedStars,
  nextLevelUnlocked,
  newlyUnlockedBadge,
  soundEnabled = true,
  onNextLevel,
  onReplay,
  onClose,
}: CelebrationModalProps) {
  useEffect(() => {
    if (!open || !soundEnabled) return;
    playCelebrationFanfare();
    speakChildFriendly(
      newlyUnlockedBadge
        ? `Woohoo! Amazing job! You unlocked the ${newlyUnlockedBadge.name} trophy and Level ${nextLevelUnlocked}!`
        : `Yay! Amazing job! You finished Level ${level} and unlocked Level ${nextLevelUnlocked}!`
    );
  }, [open, soundEnabled, level, nextLevelUnlocked, newlyUnlockedBadge]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-pop-in relative w-full max-w-md overflow-hidden rounded-[36px] border-4 border-amber-300 bg-gradient-to-b from-[#FFFDF5] via-white to-[#F0F9FF] p-8 text-center shadow-[0_32px_90px_rgba(0,0,0,0.32)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated Confetti Shower */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden"
        >
          {CONFETTI_PIECES.map((c, idx) => (
            <span
              key={idx}
              style={{
                left: c.left,
                backgroundColor: c.color,
                animationDelay: c.delay,
              }}
              className="animate-confetti absolute -top-3 h-3.5 w-2.5 rounded-sm"
            />
          ))}
        </div>

        {/* 3 Big Golden Stars */}
        <div className="relative flex items-center justify-center gap-3 text-[48px] leading-none">
          <span className="animate-bounce" style={{ animationDelay: "0ms" }}>
            ⭐
          </span>
          <span
            className="animate-bounce text-[60px]"
            style={{ animationDelay: "120ms" }}
          >
            🌟
          </span>
          <span className="animate-bounce" style={{ animationDelay: "240ms" }}>
            ⭐
          </span>
        </div>

        <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-4 py-1 text-[12.5px] font-bold uppercase tracking-[0.08em] text-amber-800">
          <Sparkles className="h-3.5 w-3.5" />
          Level {level} Complete!
        </div>

        <h3 className="relative mt-3 text-[32px] font-bold tracking-[-0.03em] text-[#1D1D1F]">
          Woohoo! Great Job! 🎉
        </h3>
        <p className="relative mt-1.5 text-[15px] font-medium text-[#6E6E73]">
          You completed <strong>{title}</strong>
        </p>

        {/* Stars + Next Level Unlocked Pills */}
        <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <span className="rounded-full bg-amber-100 px-4 py-2 text-[14px] font-bold text-amber-800">
            {earnedStars > 0 ? `+${earnedStars} Stars Earned ⭐` : "Completed ⭐"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-2 text-[14px] font-bold text-emerald-800">
            <Unlock className="h-3.5 w-3.5" />
            Level {nextLevelUnlocked} Unlocked!
          </span>
        </div>

        {/* Newly Unlocked Trophy Banner */}
        {newlyUnlockedBadge && (
          <div className="relative mt-5 rounded-[24px] border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 p-4">
            <div className="text-[36px] leading-none">
              {newlyUnlockedBadge.emoji}
            </div>
            <div className="mt-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-purple-700">
              New Trophy Unlocked!
            </div>
            <div className="text-[18px] font-bold text-[#1D1D1F]">
              {newlyUnlockedBadge.name}
            </div>
          </div>
        )}

        {/* Giant Child-Friendly Action Buttons */}
        <div className="relative mt-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={onNextLevel}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-4 text-[16.5px] font-bold text-white shadow-[0_12px_28px_rgba(0,113,227,0.32)] transition hover:bg-[#0077ED] active:scale-[0.97] cursor-pointer"
          >
            Play Level {nextLevelUnlocked}
            <ArrowRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-[14px] font-semibold text-[#424245] hover:bg-[#F5F5F7] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
