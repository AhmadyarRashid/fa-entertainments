"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Download, Printer, RotateCcw } from "lucide-react";
import {
  DOT_WORLDS,
  getDotActivity,
  TOTAL_ACTIVITIES_PER_SECTION,
} from "@/lib/curriculumEngine";
import { RewardBadge, usePlaygroundProgress } from "@/lib/progressDb";
import {
  playGentleError,
  playTapPop,
  speakChildFriendly,
} from "@/lib/soundEffects";
import { downloadDotWorksheet } from "@/lib/printableGenerator";
import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { LevelMap } from "@/components/playground/LevelMapDrawer";
import { CelebrationModal } from "@/components/playground/CelebrationModal";

function DotsPlaygroundInner() {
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
  const [connectedCount, setConnectedCount] = useState(0);
  const [hintText, setHintText] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [parentUnlockAll, setParentUnlockAll] = useState(false);

  const [celebration, setCelebration] = useState<{
    open: boolean;
    earnedStars: number;
    nextLevel: number;
    badge: RewardBadge | null;
  }>({ open: false, earnedStars: 3, nextLevel: 2, badge: null });

  useEffect(() => {
    if (!ready || initializedFromDb) return;
    const paramLvl = Number(searchParams.get("level"));
    if (
      paramLvl >= 1 &&
      paramLvl <= TOTAL_ACTIVITIES_PER_SECTION &&
      isUnlocked("dots", paramLvl, parentUnlockAll)
    ) {
      setLevel(paramLvl);
    } else {
      setLevel(getContinueLevel("dots"));
    }
    setInitializedFromDb(true);
  }, [ready, initializedFromDb, searchParams, isUnlocked, getContinueLevel, parentUnlockAll]);

  const activity = getDotActivity(level);
  const alreadyDone = isCompleted("dots", level);

  useEffect(() => {
    if (ready) {
      trackVisit("dots", level, activity.name);
    }
  }, [ready, level, activity.name, trackVisit]);

  const handleDotTap = async (dotIndex1Based: number, label: string) => {
    if (dotIndex1Based !== connectedCount + 1) {
      const expected = activity.dots[connectedCount]?.label;
      setHintText(`Oops! Tap the glowing blue dot "${expected}" next!`);
      if (soundEnabled) playGentleError();
      return;
    }

    setHintText("");
    const next = connectedCount + 1;
    setConnectedCount(next);

    if (soundEnabled) {
      playTapPop(420 + next * 32);
      speakChildFriendly(label);
    }

    if (next === activity.dots.length) {
      const res = await markComplete("dots", level, activity.name);
      setTimeout(() => {
        setCelebration({
          open: true,
          earnedStars: res.earnedStars,
          nextLevel: Math.min(
            TOTAL_ACTIVITIES_PER_SECTION,
            res.nextLevelUnlocked
          ),
          badge: res.newlyUnlockedBadge,
        });
      }, 450);
    }
  };

  const goToLevel = (nextLvl: number) => {
    setLevel(nextLvl);
    setConnectedCount(0);
    setHintText("");
    setCelebration((c) => ({ ...c, open: false }));
    if (soundEnabled) playTapPop(640);
  };

  const nextTargetDot = activity.dots[connectedCount];

  return (
    <PlaygroundShell
      title={`✏️ Count, Dots & Writing — Level ${level}`}
      subtitle={`${activity.world.emoji} ${activity.modeLabel} • ${activity.name} (1,020 Free Counting & ABC Puzzles)`}
      totalStars={totalStars}
      completedCount={totalCompleted}
      soundEnabled={soundEnabled}
      onToggleSound={() => setSoundEnabled(!soundEnabled)}
      parentUnlockAll={parentUnlockAll}
      onToggleParentUnlock={() => setParentUnlockAll(!parentUnlockAll)}
    >
      <div className="rounded-[36px] border-2 border-emerald-100 bg-white p-6 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.08)] sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="rounded-full px-4 py-1.5 text-[13px] font-bold"
              style={{
                backgroundColor: activity.world.softBg,
                color: activity.world.accent,
              }}
            >
              {activity.world.emoji} {activity.modeLabel}
            </span>
            <span className="rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-bold text-[#1D1D1F]">
              Level {level} / {TOTAL_ACTIVITIES_PER_SECTION}
            </span>
            {alreadyDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3.5 py-1.5 text-[12.5px] font-bold text-emerald-800">
                <Check className="h-3.5 w-3.5" />
                Completed ⭐
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setConnectedCount(0);
              setHintText("");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-[13px] font-semibold text-[#424245] hover:bg-[#EAEAEF] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
        </div>

        <div className="mt-8 grid items-center gap-9 lg:grid-cols-12">
          {/* Interactive Dot-to-Dot SVG Board */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto aspect-square max-w-[460px] rounded-[32px] border-2 border-sky-100 bg-gradient-to-br from-[#FBFBFD] via-[#F0F9FF] to-[#ECFDF5] p-5 shadow-inner">
              <svg viewBox="0 0 100 100" className="h-full w-full select-none">
                {/* Light dashed preview path */}
                <polyline
                  points={activity.dots.map((d) => `${d.x},${d.y}`).join(" ")}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />

                {/* Connected glowing line */}
                {connectedCount > 1 && (
                  <polyline
                    points={activity.dots
                      .slice(0, connectedCount)
                      .map((d) => `${d.x},${d.y}`)
                      .join(" ")}
                    fill={
                      connectedCount === activity.dots.length
                        ? "rgba(52, 199, 89, 0.22)"
                        : "none"
                    }
                    stroke="#0071E3"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {connectedCount === activity.dots.length && (
                  <line
                    x1={activity.dots[activity.dots.length - 1].x}
                    y1={activity.dots[activity.dots.length - 1].y}
                    x2={activity.dots[0].x}
                    y2={activity.dots[0].y}
                    stroke="#0071E3"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                )}

                {/* Clickable Dots */}
                {activity.dots.map((d) => {
                  const isDone = d.n <= connectedCount;
                  const isNext = d.n === connectedCount + 1;
                  return (
                    <g
                      key={d.n}
                      onClick={() => handleDotTap(d.n, d.label)}
                      className="cursor-pointer"
                    >
                      {isNext && (
                        <circle
                          cx={d.x}
                          cy={d.y}
                          r="6.5"
                          fill="rgba(0, 113, 227, 0.2)"
                          className="animate-ping"
                        />
                      )}
                      <circle
                        cx={d.x}
                        cy={d.y}
                        r={isNext ? "4.6" : "3.8"}
                        fill={
                          isDone
                            ? "#22C55E"
                            : isNext
                              ? "#0071E3"
                              : "#1D1D1F"
                        }
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                      <text
                        x={d.x + 5.2}
                        y={d.y + 1.8}
                        fontSize="4.8"
                        fontWeight="800"
                        fill={isNext ? "#0071E3" : "#1D1D1F"}
                      >
                        {d.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right Helper & Printable Tracing Worksheet */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-[28px] bg-[#F5F5F7] p-6">
              <div className="text-[44px] leading-none">{activity.emoji}</div>
              <div className="mt-3 text-[28px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
                {connectedCount} / {activity.dots.length} Connected
              </div>

              {nextTargetDot ? (
                <p className="mt-2 text-[16px] font-semibold text-[#0071E3]">
                  👉 Tap the glowing dot &ldquo;{nextTargetDot.label}&rdquo;
                  next!
                </p>
              ) : (
                <p className="mt-2 text-[16px] font-bold text-emerald-700">
                  🎉 Amazing! Picture Complete!
                </p>
              )}

              {hintText && (
                <p className="mt-3 rounded-2xl bg-amber-100 px-4 py-2 text-[13.5px] font-semibold text-amber-900">
                  {hintText}
                </p>
              )}

              {/* Tracing preview strip */}
              <div className="mt-5 rounded-2xl bg-white p-4">
                <div className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#86868B]">
                  Writing Practice Included on Worksheet
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activity.traceItems.map((item) => (
                    <span
                      key={item}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-dashed border-black/25 text-[15px] font-bold text-[#6E6E73]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                downloadDotWorksheet(
                  activity.name,
                  activity.dots,
                  activity.traceItems
                )
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-4 text-[15px] font-bold text-white shadow-sm transition hover:bg-[#0077ED] cursor-pointer"
            >
              <Download className="h-4.5 w-4.5" />
              Download Printable Tracing Sheet (Free)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3.5 text-[14px] font-bold text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Print Activity
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <LevelMap
          section="dots"
          worlds={DOT_WORLDS}
          currentLevel={level}
          isCompleted={isCompleted}
          isUnlocked={isUnlocked}
          parentUnlockAll={parentUnlockAll}
          onSelectLevel={goToLevel}
        />
      </div>

      <CelebrationModal
        open={celebration.open}
        title={activity.name}
        level={level}
        earnedStars={celebration.earnedStars}
        nextLevelUnlocked={celebration.nextLevel}
        newlyUnlockedBadge={celebration.badge}
        soundEnabled={soundEnabled}
        onNextLevel={() => goToLevel(celebration.nextLevel)}
        onReplay={() => {
          setConnectedCount(0);
          setCelebration((c) => ({ ...c, open: false }));
        }}
        onClose={() => setCelebration((c) => ({ ...c, open: false }))}
      />
    </PlaygroundShell>
  );
}

export default function DotsPlaygroundPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading Counting &amp; Dots...</div>}>
      <DotsPlaygroundInner />
    </Suspense>
  );
}
