"use client";

import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Lock, Sparkles } from "lucide-react";
import { LearningWorld } from "@/lib/curriculumEngine";
import { PlaygroundSection } from "@/lib/progressDb";

interface LevelMapProps {
  section: PlaygroundSection;
  worlds: LearningWorld[];
  currentLevel: number;
  isCompleted: (section: PlaygroundSection, level: number) => boolean;
  isUnlocked: (
    section: PlaygroundSection,
    level: number,
    parentUnlockAll?: boolean
  ) => boolean;
  parentUnlockAll: boolean;
  onSelectLevel: (level: number) => void;
}

const LEVELS_PER_PAGE = 24;

export function LevelMap({
  section,
  worlds,
  currentLevel,
  isCompleted,
  isUnlocked,
  parentUnlockAll,
  onSelectLevel,
}: LevelMapProps) {
  const activeWorld =
    worlds.find(
      (w) => currentLevel >= w.startLevel && currentLevel <= w.endLevel
    ) || worlds[0];

  const [selectedWorldId, setSelectedWorldId] = useState(activeWorld.id);
  const [page, setPage] = useState(
    Math.floor((currentLevel - activeWorld.startLevel) / LEVELS_PER_PAGE)
  );

  const world =
    worlds.find((w) => w.id === selectedWorldId) || activeWorld;
  const totalWorldLevels = world.endLevel - world.startLevel + 1;
  const totalPages = Math.ceil(totalWorldLevels / LEVELS_PER_PAGE);

  const startNum = world.startLevel + page * LEVELS_PER_PAGE;
  const endNum = Math.min(world.endLevel, startNum + LEVELS_PER_PAGE - 1);
  const levels = Array.from(
    { length: endNum - startNum + 1 },
    (_, i) => startNum + i
  );

  return (
    <div className="rounded-[32px] border border-black/[0.06] bg-white p-6 shadow-[0_10px_36px_-14px_rgba(0,0,0,0.06)] sm:p-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0071E3]">
            <Sparkles className="h-3.5 w-3.5" />
            1,020 Activities • 10 Learning Worlds
          </div>
          <h2 className="mt-0.5 text-[22px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
            Choose a World &amp; Level
          </h2>
        </div>

        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#6E6E73]">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">
            ✓ Done
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-sky-800">
            ● Playing
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[#86868B]">
            🔒 Unlock next
          </span>
        </div>
      </div>

      {/* 10 World Pills */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {worlds.map((w) => {
          const isSelected = w.id === selectedWorldId;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                setSelectedWorldId(w.id);
                setPage(0);
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition cursor-pointer ${
                isSelected
                  ? "bg-[#1D1D1F] text-white shadow-sm"
                  : "bg-[#F5F5F7] text-[#424245] hover:bg-[#EAEAEF]"
              }`}
            >
              <span>{w.emoji}</span>
              <span>{w.name}</span>
              <span className="text-[11px] opacity-65">
                ({w.startLevel}–{w.endLevel})
              </span>
            </button>
          );
        })}
      </div>

      {/* Level Number Tiles */}
      <div className="mt-5 grid grid-cols-4 gap-2.5 sm:grid-cols-6 md:grid-cols-8">
        {levels.map((lvl) => {
          const done = isCompleted(section, lvl);
          const unlocked = isUnlocked(section, lvl, parentUnlockAll);
          const active = lvl === currentLevel;

          return (
            <button
              key={lvl}
              type="button"
              disabled={!unlocked}
              onClick={() => onSelectLevel(lvl)}
              className={`relative flex h-14 flex-col items-center justify-center rounded-[18px] border-2 text-[15px] font-bold transition-all ${
                active
                  ? "scale-[1.04] border-[#0071E3] bg-[#0071E3] text-white shadow-md cursor-pointer"
                  : done
                    ? "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                    : unlocked
                      ? "border-black/[0.08] bg-[#FBFBFD] text-[#1D1D1F] hover:border-[#0071E3] hover:bg-sky-50 cursor-pointer"
                      : "border-transparent bg-[#F5F5F7] text-[#AEAEB2] cursor-not-allowed"
              }`}
            >
              <span>{lvl}</span>
              {done ? (
                <span className="text-[10px] leading-none">
                  {active ? "⭐" : <Check className="h-3 w-3 text-emerald-600" />}
                </span>
              ) : !unlocked ? (
                <Lock className="mt-0.5 h-3 w-3 opacity-60" />
              ) : (
                <span className="text-[10px] opacity-60">Play</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Pagination inside selected world */}
      <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-4 text-[13px] font-semibold text-[#6E6E73]">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-4 py-2 text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </button>
        <span>
          {world.emoji} {world.name} • Levels {startNum}–{endNum} (Page{" "}
          {page + 1} of {totalPages})
        </span>
        <button
          type="button"
          disabled={page >= totalPages - 1}
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-4 py-2 text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
