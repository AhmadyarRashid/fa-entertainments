"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Download, Printer, RotateCcw } from "lucide-react";
import {
  COLORING_WORLDS,
  getColoringActivity,
  TOTAL_ACTIVITIES_PER_SECTION,
} from "@/lib/curriculumEngine";
import { RewardBadge, usePlaygroundProgress } from "@/lib/progressDb";
import {
  playColorSuccessNote,
  playGentleError,
  playTapPop,
  speakChildFriendly,
} from "@/lib/soundEffects";
import { downloadColoringWorksheet } from "@/lib/printableGenerator";
import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { LevelMap } from "@/components/playground/LevelMapDrawer";
import { ColoringArtworkSvg } from "@/components/playground/ColoringArtworkSvg";
import { CelebrationModal } from "@/components/playground/CelebrationModal";

const BASE_CRAYON_COLORS = [
  { name: "Soft Sky", hex: "#E0F2FE" },
  { name: "Sky Blue", hex: "#38BDF8" },
  { name: "Sunshine", hex: "#FBBF24" },
  { name: "Coral Red", hex: "#F87171" },
  { name: "Leaf Green", hex: "#4ADE80" },
  { name: "Lavender", hex: "#A78BFA" },
  { name: "Warm Orange", hex: "#FB923C" },
  { name: "Candy Pink", hex: "#F472B6" },
  { name: "Mint", hex: "#2DD4BF" },
];

const HEX_LABELS: Record<string, string> = {
  "#E0F2FE": "Soft Sky",
  "#FCE7F3": "Blush Sky",
  "#FEF9C3": "Cream Sky",
  "#EDE9FE": "Lavender Sky",
  "#ECFDF5": "Mint Sky",
  "#DBEAFE": "Baby Blue",
  "#F87171": "Coral Red",
  "#FBBF24": "Sunshine Yellow",
  "#38BDF8": "Sky Blue",
  "#4ADE80": "Leaf Green",
  "#FB923C": "Warm Orange",
  "#A78BFA": "Lavender",
  "#F472B6": "Candy Pink",
  "#34D399": "Emerald Mint",
  "#FB7185": "Rose Pink",
  "#818CF8": "Periwinkle",
  "#60A5FA": "Bright Blue",
  "#2DD4BF": "Aqua Mint",
};

function ColoringPlaygroundInner() {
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
  const [selectedColor, setSelectedColor] = useState("#E0F2FE");
  const [fills, setFills] = useState<Record<string, string>>({});
  const [shaking, setShaking] = useState(false);
  const [wrongColorHint, setWrongColorHint] = useState<{
    expectedHex: string;
    expectedName: string;
  } | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [parentUnlockAll, setParentUnlockAll] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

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
      isUnlocked("coloring", paramLvl, parentUnlockAll)
    ) {
      setLevel(paramLvl);
    } else {
      setLevel(getContinueLevel("coloring"));
    }
    setInitializedFromDb(true);
  }, [
    ready,
    initializedFromDb,
    searchParams,
    isUnlocked,
    getContinueLevel,
    parentUnlockAll,
  ]);

  const activity = getColoringActivity(level);
  const totalRegions = activity.regionKeys.length;
  const filledCount = activity.regionKeys.filter(
    (k) =>
      fills[k] &&
      fills[k].toUpperCase() === activity.coloredDefaults[k]?.toUpperCase()
  ).length;
  const alreadyDone = isCompleted("coloring", level);

  // Build crayon palette containing EVERY exact color from this level's Colored Guide first
  const crayonColors = (() => {
    const seen = new Set<string>();
    const list: { name: string; hex: string; inGuide?: boolean }[] = [];

    for (const key of activity.regionKeys) {
      const hex = (activity.coloredDefaults[key] || "#FFFFFF").toUpperCase();
      if (seen.has(hex)) continue;
      seen.add(hex);
      list.push({
        name: HEX_LABELS[hex] || "Guide Color",
        hex,
        inGuide: true,
      });
    }

    for (const c of BASE_CRAYON_COLORS) {
      const hex = c.hex.toUpperCase();
      if (seen.has(hex)) continue;
      seen.add(hex);
      list.push({ name: c.name, hex });
    }

    return list;
  })();

  // Auto-select the first guide color whenever level changes
  useEffect(() => {
    const firstHex = (activity.coloredDefaults.sky || "#E0F2FE").toUpperCase();
    setSelectedColor(firstHex);
    setWrongColorHint(null);
    if (ready) {
      trackVisit("coloring", level, activity.title);
    }
  }, [ready, level, activity.coloredDefaults.sky, activity.title, trackVisit]);

  const handlePaint = async (regionKey: string) => {
    const expectedHex = (activity.coloredDefaults[regionKey] || "").toUpperCase();
    const chosenHex = selectedColor.toUpperCase();

    // Already correctly painted -> gentle pop, no repeat trigger
    if (fills[regionKey]?.toUpperCase() === expectedHex) {
      if (soundEnabled) playTapPop(660);
      return;
    }

    // STRICT COLOR MATCH: Block wrong color, play gentle cartoon beep, shake & show exact crayon hint!
    if (chosenHex !== expectedHex) {
      if (soundEnabled) playGentleError();
      setWrongColorHint({
        expectedHex,
        expectedName: HEX_LABELS[expectedHex] || "this color",
      });
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      setTimeout(() => setShaking(false), 400);
      return;
    }

    // CORRECT COLOR MATCH! Fill ONLY this single region
    setWrongColorHint(null);
    const updatedFills = { ...fills, [regionKey]: expectedHex };
    setFills(updatedFills);

    const nextDoneCount = activity.regionKeys.filter(
      (k) =>
        updatedFills[k]?.toUpperCase() ===
        activity.coloredDefaults[k]?.toUpperCase()
    ).length;

    if (soundEnabled) {
      playColorSuccessNote(nextDoneCount - 1);
    }

    // AUTOMATIC CELEBRATION POPUP as soon as ALL parts are colored!
    if (nextDoneCount === totalRegions) {
      const res = await markComplete("coloring", level, activity.title);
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
      }, 420);
    }
  };

  const handleDownloadPrintable = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.querySelectorAll("[data-paintable]").forEach((el) => {
      el.setAttribute("fill", "#FFFFFF");
      el.setAttribute("stroke", "#1D1D1F");
      el.setAttribute("stroke-width", "4");
    });
    const markup = new XMLSerializer().serializeToString(clone);
    downloadColoringWorksheet(
      `level-${level}-${activity.template}`,
      `Level ${level}: ${activity.title}`,
      markup
    );
  };

  const goToLevel = (nextLvl: number) => {
    setLevel(nextLvl);
    setFills({});
    setWrongColorHint(null);
    setCelebration((c) => ({ ...c, open: false }));
    if (soundEnabled) {
      playTapPop(660);
      speakChildFriendly(`Level ${nextLvl}! Let's color!`);
    }
  };

  const progressPct = Math.round((filledCount / totalRegions) * 100);

  return (
    <PlaygroundShell
      title={`🎨 Level ${level} — ${activity.title}`}
      subtitle="Match each color from the guide! Fill every part to unlock the next picture."
      totalStars={totalStars}
      completedCount={totalCompleted}
      soundEnabled={soundEnabled}
      onToggleSound={() => setSoundEnabled(!soundEnabled)}
      parentUnlockAll={parentUnlockAll}
      onToggleParentUnlock={() => setParentUnlockAll(!parentUnlockAll)}
    >
      <div className="rounded-[36px] border-2 border-sky-100 bg-white p-6 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.08)] sm:p-9">
        {/* Top Clean Progress Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="rounded-full px-4 py-1.5 text-[13px] font-bold"
              style={{
                backgroundColor: activity.world.softBg,
                color: activity.world.accent,
              }}
            >
              {activity.world.emoji} Level {level} /{" "}
              {TOTAL_ACTIVITIES_PER_SECTION}
            </span>
            <span className="rounded-full bg-sky-50 px-4 py-1.5 text-[13px] font-bold text-[#0071E3]">
              {filledCount} / {totalRegions} Colored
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
              setFills({});
              setWrongColorHint(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-[13px] font-semibold text-[#424245] hover:bg-[#EAEAEF] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        {/* Rainbow Progress Bar */}
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#F0F2F5]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#4ADE80] to-[#FBBF24] transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-7 grid items-start gap-9 lg:grid-cols-12">
          {/* Interactive Canvas */}
          <div className="lg:col-span-7">
            <div
              className={`mx-auto aspect-square max-w-[460px] overflow-hidden rounded-[32px] border-2 bg-[#FFFDF9] p-4 shadow-inner transition-colors ${
                shaking
                  ? "animate-shake border-red-400"
                  : "border-black/[0.07]"
              }`}
            >
              <ColoringArtworkSvg
                activity={activity}
                mode="interactive"
                fills={fills}
                onPaintRegion={handlePaint}
                svgRef={svgRef}
              />
            </div>

            {/* Friendly Visual Hint When Wrong Color Is Tapped */}
            {wrongColorHint && (
              <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-3 text-[14px] font-bold text-amber-950">
                <span>Oops! Pick</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedColor(wrongColorHint.expectedHex);
                    setWrongColorHint(null);
                    if (soundEnabled) playTapPop(520);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 shadow-xs border border-amber-300 cursor-pointer hover:scale-105 transition"
                >
                  <span
                    className="h-5 w-5 rounded-full border border-black/15"
                    style={{ backgroundColor: wrongColorHint.expectedHex }}
                  />
                  <span>{wrongColorHint.expectedName}</span>
                </button>
                <span>for that part!</span>
              </div>
            )}

            {/* Simple, Big Kid Crayon Picker */}
            <div className="mt-6">
              <div className="mb-3 text-center text-[13.5px] font-bold text-[#6E6E73]">
                Pick a Crayon (Blue dots are in today&apos;s picture)
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {crayonColors.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => {
                      setSelectedColor(c.hex);
                      setWrongColorHint(null);
                      if (soundEnabled) playTapPop(440);
                    }}
                    title={c.name}
                    className={`relative h-12 w-12 rounded-full border-3 transition-transform cursor-pointer ${
                      selectedColor.toUpperCase() === c.hex
                        ? "scale-120 border-[#1D1D1F] shadow-lg"
                        : "border-black/15 hover:scale-110"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {c.inGuide && (
                      <span
                        title="Used in Colored Guide"
                        className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border border-white bg-[#0071E3]"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Colored Reference Guide + Print/Download */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-[28px] bg-[#F5F5F7] p-6 text-center">
              <div className="text-[14px] font-bold text-[#1D1D1F]">
                Match This Picture ✨
              </div>
              <div className="mx-auto mt-4 aspect-square max-w-[250px] overflow-hidden rounded-[24px] bg-white p-3.5 shadow-sm">
                <ColoringArtworkSvg activity={activity} mode="colored" />
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[#6E6E73]">
                Color all <strong>{totalRegions} parts</strong> to match the
                guide—your surprise celebration pops up automatically when done!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleDownloadPrintable}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-3.5 text-[13.5px] font-bold text-white hover:bg-[#0077ED] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download B&amp;W
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-3.5 text-[13.5px] font-bold text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                Print Sheet
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 1,020-Level World & Progress Map */}
      <div className="mt-10">
        <LevelMap
          section="coloring"
          worlds={COLORING_WORLDS}
          currentLevel={level}
          isCompleted={isCompleted}
          isUnlocked={isUnlocked}
          parentUnlockAll={parentUnlockAll}
          onSelectLevel={goToLevel}
        />
      </div>

      <CelebrationModal
        open={celebration.open}
        title={activity.title}
        level={level}
        earnedStars={celebration.earnedStars}
        nextLevelUnlocked={celebration.nextLevel}
        newlyUnlockedBadge={celebration.badge}
        soundEnabled={soundEnabled}
        onNextLevel={() => goToLevel(celebration.nextLevel)}
        onReplay={() => {
          setFills({});
          setCelebration((c) => ({ ...c, open: false }));
        }}
        onClose={() => setCelebration((c) => ({ ...c, open: false }))}
      />
    </PlaygroundShell>
  );
}

export default function ColoringPlaygroundPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center">Loading Coloring Studio...</div>
      }
    >
      <ColoringPlaygroundInner />
    </Suspense>
  );
}
