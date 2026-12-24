"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import {
  getAudioStoryActivity,
  STORY_WORLDS,
  TOTAL_ACTIVITIES_PER_SECTION,
} from "@/lib/curriculumEngine";
import { RewardBadge, usePlaygroundProgress } from "@/lib/progressDb";
import {
  playGentleError,
  playTapPop,
  speakChildFriendly,
  stopSpeaking,
} from "@/lib/soundEffects";
import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { LevelMap } from "@/components/playground/LevelMapDrawer";
import { CelebrationModal } from "@/components/playground/CelebrationModal";

function StoriesPlaygroundInner() {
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
  const [pageIdx, setPageIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [parentUnlockAll, setParentUnlockAll] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState("");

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
      isUnlocked("stories", paramLvl, parentUnlockAll)
    ) {
      setLevel(paramLvl);
    } else {
      setLevel(getContinueLevel("stories"));
    }
    setInitializedFromDb(true);
  }, [ready, initializedFromDb, searchParams, isUnlocked, getContinueLevel, parentUnlockAll]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const story = getAudioStoryActivity(level);
  const currentPage = story.pages[pageIdx];
  const alreadyDone = isCompleted("stories", level);

  useEffect(() => {
    if (ready) {
      trackVisit("stories", level, story.title);
    }
  }, [ready, level, story.title, trackVisit]);

  const toggleAudio = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakChildFriendly(`${currentPage.heading}. ${currentPage.text}`, () =>
        setIsSpeaking(false)
      );
    }
  };

  const changePage = (nextIdx: number) => {
    stopSpeaking();
    setIsSpeaking(false);
    setPageIdx(nextIdx);
    setQuizFeedback("");
    if (soundEnabled) playTapPop(560);
  };

  const handleQuizAnswer = async (optIdx: number) => {
    if (optIdx !== story.correctOptionIndex) {
      setQuizFeedback("Good try! Listen to the story again and pick the right friend.");
      if (soundEnabled) playGentleError();
      return;
    }

    stopSpeaking();
    setIsSpeaking(false);
    setQuizFeedback("");
    const res = await markComplete("stories", level, story.title);
    setCelebration({
      open: true,
      earnedStars: res.earnedStars,
      nextLevel: Math.min(TOTAL_ACTIVITIES_PER_SECTION, res.nextLevelUnlocked),
      badge: res.newlyUnlockedBadge,
    });
  };

  const goToLevel = (nextLvl: number) => {
    stopSpeaking();
    setIsSpeaking(false);
    setLevel(nextLvl);
    setPageIdx(0);
    setQuizFeedback("");
    setCelebration((c) => ({ ...c, open: false }));
    if (soundEnabled) playTapPop(660);
  };

  return (
    <PlaygroundShell
      title={`📖 Audio Storybooks — Story #${level}`}
      subtitle={`${story.world.emoji} ${story.world.name} • 1,020 Free Interactive Stories with Audio Narration`}
      totalStars={totalStars}
      completedCount={totalCompleted}
      soundEnabled={soundEnabled}
      onToggleSound={() => {
        if (soundEnabled) {
          stopSpeaking();
          setIsSpeaking(false);
        }
        setSoundEnabled(!soundEnabled);
      }}
      parentUnlockAll={parentUnlockAll}
      onToggleParentUnlock={() => setParentUnlockAll(!parentUnlockAll)}
    >
      {/* Storybook Stage */}
      <div className="overflow-hidden rounded-[36px] border-2 border-amber-100 bg-white shadow-[0_18px_50px_-18px_rgba(0,0,0,0.08)]">
        <div className="grid lg:grid-cols-12">
          {/* Illustrated Audio Stage */}
          <div
            className={`flex flex-col items-center justify-center bg-gradient-to-br p-10 text-center lg:col-span-5 ${currentPage.gradient}`}
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/90 px-4 py-1 text-[12.5px] font-bold text-[#1D1D1F] shadow-xs">
                Page {currentPage.page} of {story.pages.length}
              </span>
              {alreadyDone && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[12px] font-bold text-white">
                  <Check className="h-3.5 w-3.5" />
                  Done
                </span>
              )}
            </div>

            <div className="animate-float-slow my-10 text-[92px] leading-none select-none">
              {currentPage.emoji}
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-[13px] font-bold text-[#0071E3] shadow-xs">
              <BookOpen className="h-4 w-4" />
              {story.world.name} • Story #{level}
            </div>
          </div>

          {/* Narration & Interactive End Quiz */}
          <div className="flex flex-col justify-between p-7 sm:p-11 lg:col-span-7">
            <div>
              <div className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#E87A3E]">
                {story.title}
              </div>
              <h2 className="mt-1.5 text-[28px] font-bold tracking-[-0.025em] text-[#1D1D1F] sm:text-[32px]">
                {currentPage.heading}
              </h2>
              <p className="mt-5 text-[19px] leading-[1.75] text-[#424245]">
                {currentPage.text}
              </p>

              {/* Big Listen Button */}
              <div className="mt-7">
                <button
                  type="button"
                  onClick={toggleAudio}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#1D1D1F] px-7 py-4 text-[15px] font-bold text-white shadow-md transition hover:bg-[#0071E3] active:scale-[0.98] cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <Pause className="h-4.5 w-4.5 fill-current" />
                      Pause Story Audio
                    </>
                  ) : (
                    <>
                      <Play className="h-4.5 w-4.5 fill-current" />
                      Listen to This Page 🔊
                    </>
                  )}
                </button>
              </div>

              {/* Fun Completion Quiz on Final Page (Page 3) */}
              {pageIdx === story.pages.length - 1 && (
                <div className="mt-8 rounded-[26px] border-2 border-amber-200 bg-amber-50/70 p-6">
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-amber-800">
                    <Sparkles className="h-3.5 w-3.5" />
                    Earn 3 Stars &amp; Unlock Story #{level + 1}
                  </div>
                  <p className="mt-2 text-[16.5px] font-bold text-[#1D1D1F]">
                    {story.quizQuestion}
                  </p>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    {story.quizOptions.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleQuizAnswer(idx)}
                        className="rounded-2xl border-2 border-black/10 bg-white px-4 py-3 text-[14px] font-bold text-[#1D1D1F] shadow-xs transition hover:border-[#0071E3] hover:bg-sky-50 cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {quizFeedback && (
                    <p className="mt-3 text-[13.5px] font-semibold text-amber-900">
                      {quizFeedback}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Page Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-6">
              <button
                type="button"
                disabled={pageIdx === 0}
                onClick={() => changePage(pageIdx - 1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-5 py-3 text-[14px] font-bold text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              <div className="flex gap-2">
                {story.pages.map((p, idx) => (
                  <button
                    key={p.page}
                    type="button"
                    onClick={() => changePage(idx)}
                    className={`h-3 w-3 rounded-full transition-all cursor-pointer ${
                      pageIdx === idx ? "w-8 bg-[#0071E3]" : "bg-black/15"
                    }`}
                    aria-label={`Page ${p.page}`}
                  />
                ))}
              </div>

              <button
                type="button"
                disabled={pageIdx >= story.pages.length - 1}
                onClick={() => changePage(pageIdx + 1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-5 py-3 text-[14px] font-bold text-white disabled:opacity-40 cursor-pointer"
              >
                Next Page
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <LevelMap
          section="stories"
          worlds={STORY_WORLDS}
          currentLevel={level}
          isCompleted={isCompleted}
          isUnlocked={isUnlocked}
          parentUnlockAll={parentUnlockAll}
          onSelectLevel={goToLevel}
        />
      </div>

      <CelebrationModal
        open={celebration.open}
        title={story.title}
        level={level}
        earnedStars={celebration.earnedStars}
        nextLevelUnlocked={celebration.nextLevel}
        newlyUnlockedBadge={celebration.badge}
        soundEnabled={soundEnabled}
        onNextLevel={() => goToLevel(celebration.nextLevel)}
        onReplay={() => {
          setPageIdx(0);
          setCelebration((c) => ({ ...c, open: false }));
        }}
        onClose={() => setCelebration((c) => ({ ...c, open: false }))}
      />
    </PlaygroundShell>
  );
}

export default function StoriesPlaygroundPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading Audio Storybooks...</div>}>
      <StoriesPlaygroundInner />
    </Suspense>
  );
}
