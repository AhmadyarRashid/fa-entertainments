"use client";

import { useCallback, useEffect, useState } from "react";

export type PlaygroundSection = "coloring" | "dots" | "stories" | "status";

export interface CompletionRecord {
  activityKey: string; // e.g., "coloring:1"
  section: PlaygroundSection;
  level: number;
  title: string;
  stars: number;
  completedAt: number;
}

export interface LastPlayedRecord {
  section: PlaygroundSection;
  level: number;
  title: string;
  updatedAt: number;
}

export interface RewardBadge {
  id: string;
  name: string;
  emoji: string;
  description: string;
  requiredStars: number;
}

export const REWARD_BADGES: RewardBadge[] = [
  {
    id: "first-spark",
    name: "First Star",
    emoji: "🌟",
    description: "Complete your very first activity",
    requiredStars: 3,
  },
  {
    id: "happy-artist",
    name: "Little Explorer",
    emoji: "🎨",
    description: "Earn 9 stars across activities",
    requiredStars: 9,
  },
  {
    id: "counting-star",
    name: "Counting Champ",
    emoji: "🚀",
    description: "Earn 15 stars by learning & playing",
    requiredStars: 15,
  },
  {
    id: "story-buddy",
    name: "Mini & Bobo Buddy",
    emoji: "🧸",
    description: "Earn 30 stars in the playground",
    requiredStars: 30,
  },
  {
    id: "super-learner",
    name: "Super Learner",
    emoji: "🏆",
    description: "Earn 75 stars across worlds",
    requiredStars: 75,
  },
  {
    id: "golden-crown",
    name: "Fabloryn Champion",
    emoji: "👑",
    description: "Earn 150 stars of joyful learning",
    requiredStars: 150,
  },
];

const DB_NAME = "FablorynPlaygroundDB";
const DB_VERSION = 1;
const STORE_COMPLETIONS = "completions";
const STORE_META = "meta";
const INITIAL_FREE_UNLOCKED_LEVELS = 3; // Levels 1-3 unlocked immediately; each completion unlocks the next level!

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_COMPLETIONS)) {
        const store = db.createObjectStore(STORE_COMPLETIONS, {
          keyPath: "activityKey",
        });
        store.createIndex("by_section", "section", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: "key" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllCompletions(): Promise<CompletionRecord[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_COMPLETIONS, "readonly");
      const req = tx.objectStore(STORE_COMPLETIONS).getAll();
      req.onsuccess = () => resolve((req.result as CompletionRecord[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getLastPlayed(): Promise<LastPlayedRecord | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_META, "readonly");
      const req = tx.objectStore(STORE_META).get("lastPlayed");
      req.onsuccess = () =>
        resolve((req.result?.value as LastPlayedRecord) || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function saveCompletionToDb(
  section: PlaygroundSection,
  level: number,
  title: string,
  stars = 3
): Promise<void> {
  try {
    const db = await openDb();
    const now = Date.now();
    const record: CompletionRecord = {
      activityKey: `${section}:${level}`,
      section,
      level,
      title,
      stars,
      completedAt: now,
    };
    const lastPlayed: LastPlayedRecord = {
      section,
      level,
      title,
      updatedAt: now,
    };

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_COMPLETIONS, STORE_META], "readwrite");
      tx.objectStore(STORE_COMPLETIONS).put(record);
      tx.objectStore(STORE_META).put({ key: "lastPlayed", value: lastPlayed });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful fallback if IndexedDB is blocked in private mode
  }
}

export async function saveLastVisitedToDb(
  section: PlaygroundSection,
  level: number,
  title: string
): Promise<void> {
  try {
    const db = await openDb();
    const lastPlayed: LastPlayedRecord = {
      section,
      level,
      title,
      updatedAt: Date.now(),
    };
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_META, "readwrite");
      tx.objectStore(STORE_META).put({ key: "lastPlayed", value: lastPlayed });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export async function clearAllProgressDb(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_COMPLETIONS, STORE_META], "readwrite");
      tx.objectStore(STORE_COMPLETIONS).clear();
      tx.objectStore(STORE_META).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export function usePlaygroundProgress() {
  const [ready, setReady] = useState(false);
  const [completions, setCompletions] = useState<CompletionRecord[]>([]);
  const [lastPlayed, setLastPlayed] = useState<LastPlayedRecord | null>(null);

  const refresh = useCallback(async () => {
    const [all, last] = await Promise.all([
      getAllCompletions(),
      getLastPlayed(),
    ]);
    setCompletions(all);
    setLastPlayed(last);
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const completedMap = new Map<string, CompletionRecord>();
  const sectionHighestCompleted: Record<PlaygroundSection, number> = {
    coloring: 0,
    dots: 0,
    stories: 0,
    status: 0,
  };
  const sectionCompletedCount: Record<PlaygroundSection, number> = {
    coloring: 0,
    dots: 0,
    stories: 0,
    status: 0,
  };

  let totalStars = 0;

  for (const item of completions) {
    completedMap.set(item.activityKey, item);
    totalStars += item.stars;
    sectionCompletedCount[item.section] =
      (sectionCompletedCount[item.section] || 0) + 1;
    if (item.level > (sectionHighestCompleted[item.section] || 0)) {
      sectionHighestCompleted[item.section] = item.level;
    }
  }

  const isCompleted = (section: PlaygroundSection, level: number) =>
    completedMap.has(`${section}:${level}`);

  const getHighestUnlocked = (section: PlaygroundSection) =>
    Math.max(
      INITIAL_FREE_UNLOCKED_LEVELS,
      (sectionHighestCompleted[section] || 0) + 1
    );

  const isUnlocked = (
    section: PlaygroundSection,
    level: number,
    parentUnlockAll = false
  ) => parentUnlockAll || level <= getHighestUnlocked(section);

  const getContinueLevel = (section: PlaygroundSection, totalLevels = 1020) => {
    const highest = sectionHighestCompleted[section] || 0;
    return Math.min(totalLevels, Math.max(1, highest + 1));
  };

  const unlockedBadges = REWARD_BADGES.filter(
    (b) => totalStars >= b.requiredStars
  );

  const markComplete = useCallback(
    async (section: PlaygroundSection, level: number, title: string) => {
      const prevStars = totalStars;
      const alreadyDone = completedMap.has(`${section}:${level}`);
      await saveCompletionToDb(section, level, title, 3);
      await refresh();

      const nextStars = alreadyDone ? prevStars : prevStars + 3;
      const newlyUnlockedBadge =
        REWARD_BADGES.find(
          (b) => prevStars < b.requiredStars && nextStars >= b.requiredStars
        ) || null;

      return {
        alreadyDone,
        earnedStars: alreadyDone ? 0 : 3,
        nextLevelUnlocked: level + 1,
        newlyUnlockedBadge,
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [totalStars, completions.length, refresh]
  );

  const trackVisit = useCallback(
    async (section: PlaygroundSection, level: number, title: string) => {
      await saveLastVisitedToDb(section, level, title);
    },
    []
  );

  const resetProgress = useCallback(async () => {
    await clearAllProgressDb();
    await refresh();
  }, [refresh]);

  return {
    ready,
    completions,
    lastPlayed,
    totalStars,
    totalCompleted: completions.length,
    sectionCompletedCount,
    unlockedBadges,
    isCompleted,
    isUnlocked,
    getHighestUnlocked,
    getContinueLevel,
    markComplete,
    trackVisit,
    resetProgress,
    refresh,
  };
}
