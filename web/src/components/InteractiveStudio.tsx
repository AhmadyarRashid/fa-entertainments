"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Heart,
  Palette,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
  Pencil,
} from "lucide-react";
import {
  downloadColoringWorksheet,
  downloadDotWorksheet,
  downloadStatusCardPng,
  shareStatusCardImage,
} from "@/lib/printableGenerator";
import { Reveal } from "./Motion";

type PlaygroundTab = "coloring" | "dots" | "audio-story" | "status";

// ================= COLORING SCENES DATA =================
const COLOR_SWATCHES = [
  { name: "Sky Blue", hex: "#38BDF8" },
  { name: "Sunshine", hex: "#FBBF24" },
  { name: "Coral Red", hex: "#F87171" },
  { name: "Leaf Green", hex: "#4ADE80" },
  { name: "Lavender", hex: "#A78BFA" },
  { name: "Warm Peach", hex: "#FB923C" },
  { name: "Soft Pink", hex: "#F472B6" },
  { name: "White", hex: "#FFFFFF" },
];

const COLORING_SCENES: {
  id: "rocket" | "tree" | "castle";
  title: string;
  subtitle: string;
  coloredDefaults: Record<string, string>;
}[] = [
  {
    id: "rocket",
    title: "Mini's Star Rocket",
    subtitle: "Colors & Space Adventure",
    coloredDefaults: {
      sky: "#E0F2FE",
      body: "#F87171",
      window: "#38BDF8",
      finLeft: "#FBBF24",
      finRight: "#FBBF24",
      flame: "#FB923C",
      star1: "#FBBF24",
      star2: "#A78BFA",
    },
  },
  {
    id: "tree",
    title: "Bobo's Apple Tree",
    subtitle: "Nature & Counting Apples",
    coloredDefaults: {
      sky: "#E0F2FE",
      canopy: "#4ADE80",
      trunk: "#FB923C",
      apple1: "#F87171",
      apple2: "#F87171",
      apple3: "#F87171",
      sun: "#FBBF24",
      grass: "#86EFAC",
    },
  },
  {
    id: "castle",
    title: "Mini & Bobo Shape Castle",
    subtitle: "Learn Triangles, Squares & Circles",
    coloredDefaults: {
      sky: "#EDE9FE",
      wall: "#FDE68A",
      roofMain: "#F472B6",
      towerLeft: "#38BDF8",
      towerRight: "#38BDF8",
      door: "#FB923C",
      sun: "#FBBF24",
    },
  },
];

// ================= DOT-TO-DOT COUNTING PUZZLES =================
const DOT_PUZZLES = [
  {
    id: "star",
    name: "Shining Star",
    emoji: "⭐",
    dots: [
      { n: 1, x: 50, y: 12 },
      { n: 2, x: 61, y: 36 },
      { n: 3, x: 88, y: 39 },
      { n: 4, x: 68, y: 57 },
      { n: 5, x: 74, y: 84 },
      { n: 6, x: 50, y: 70 },
      { n: 7, x: 26, y: 84 },
      { n: 8, x: 32, y: 57 },
      { n: 9, x: 12, y: 39 },
      { n: 10, x: 39, y: 36 },
    ],
  },
  {
    id: "house",
    name: "Cozy Home",
    emoji: "🏡",
    dots: [
      { n: 1, x: 22, y: 82 },
      { n: 2, x: 22, y: 45 },
      { n: 3, x: 14, y: 45 },
      { n: 4, x: 50, y: 14 },
      { n: 5, x: 86, y: 45 },
      { n: 6, x: 78, y: 45 },
      { n: 7, x: 78, y: 82 },
      { n: 8, x: 58, y: 82 },
      { n: 9, x: 58, y: 58 },
      { n: 10, x: 42, y: 58 },
    ],
  },
  {
    id: "boat",
    name: "Little Sailboat",
    emoji: "⛵",
    dots: [
      { n: 1, x: 18, y: 66 },
      { n: 2, x: 82, y: 66 },
      { n: 3, x: 72, y: 84 },
      { n: 4, x: 28, y: 84 },
      { n: 5, x: 18, y: 66 },
      { n: 6, x: 48, y: 66 },
      { n: 7, x: 48, y: 16 },
      { n: 8, x: 78, y: 58 },
      { n: 9, x: 48, y: 58 },
      { n: 10, x: 26, y: 58 },
    ],
  },
];

// ================= INTERACTIVE AUDIO STORYBOOK =================
const AUDIO_STORY_PAGES = [
  {
    page: 1,
    chapter: "Good Habits with Mini & Bobo",
    title: "The Bright Morning Smile",
    sceneEmoji: "☀️🪥",
    bgGradient: "from-[#FFF7ED] via-[#FEF3C7] to-[#E0F2FE]",
    narration:
      "Good morning! Mini woke up as the golden sun peeked through the window. First, Mini smiled, said thank you for a brand new day, and brushed every shiny tooth!",
    lesson: "Habit #1: Start every morning with gratitude and clean teeth.",
  },
  {
    page: 2,
    chapter: "Good Habits with Mini & Bobo",
    title: "Sharing Makes Toys Twice as Fun",
    sceneEmoji: "🧸🤝",
    bgGradient: "from-[#EFF6FF] via-[#E0F2FE] to-[#ECFDF5]",
    narration:
      "In the sunny playroom, Bobo built a tall tower of colorful blocks. When Mini asked to play too, Bobo handed over the bright yellow star block. Together, they built a castle twice as tall!",
    lesson: "Habit #2: Kindness and sharing turn playtime into friendship.",
  },
  {
    page: 3,
    chapter: "Good Habits with Mini & Bobo",
    title: "Counting Stars Before Bedtime",
    sceneEmoji: "🌙⭐",
    bgGradient: "from-[#EEF2FF] via-[#F3E8FF] to-[#FFF1F2]",
    narration:
      "When the soft moon rose in the sky, Mini and Bobo put all their toys neatly back in the basket. One, two, three, four, five twinkling stars wished them peaceful, happy dreams.",
    lesson: "Habit #3: Tidy up your toys and rest peacefully at bedtime.",
  },
];

// ================= WHEN HEARTS RETURN STATUS QUOTES =================
const STATUS_QUOTES = [
  {
    id: "q-sign",
    storyTitle: "SIGN (217K Views)",
    quote:
      "Nobody wanted to sit next to him—until one kind heart proved that love needs no words.",
  },
  {
    id: "q-leftovers",
    storyTitle: "LEFTOVERS (169K Views)",
    quote:
      "Before you judge someone's hands, ask whose hunger they are quietly carrying home.",
  },
  {
    id: "q-cleaner",
    storyTitle: "THE CLEANER (148K Views)",
    quote:
      "Never measure a person's worth by their uniform. The humblest hands often hold the greatest mercy.",
  },
  {
    id: "q-burnt-egg",
    storyTitle: "THE BURNT EGG",
    quote:
      "Never complain about an imperfect meal before seeing the unseen sacrifice that cooked it for you.",
  },
  {
    id: "q-notices",
    storyTitle: "BE THE ONE WHO NOTICES",
    quote:
      "Be the one who notices the quiet person sitting alone. One gentle word can save someone's day.",
  },
  {
    id: "q-lunchbox",
    storyTitle: "LUNCHBOX",
    quote:
      "The loudest love in the world is often packed inside the quietest daily habits of our parents.",
  },
];

// Soft Web Audio chime helper for kids feedback
function playChime(freq = 523.25) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // ignore audio block
  }
}

function speakText(text: string, onEnd?: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.92;
  utter.pitch = 1.06;
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
}

export function InteractiveStudio() {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>("coloring");

  // Coloring state
  const [sceneId, setSceneId] = useState<"rocket" | "tree" | "castle">(
    "rocket"
  );
  const [selectedColor, setSelectedColor] = useState("#38BDF8");
  const [fills, setFills] = useState<Record<string, string>>({});
  const [showColoredGuide, setShowColoredGuide] = useState(true);
  const outlineSvgRef = useRef<SVGSVGElement | null>(null);

  // Dot-to-dot state
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [connectedCount, setConnectedCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Audio Story state
  const [storyPageIdx, setStoryPageIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Status Card Maker state
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [statusTheme, setStatusTheme] = useState<
    "midnight" | "sunset" | "porcelain" | "emerald"
  >("midnight");
  const [customAuthor, setCustomAuthor] = useState("");
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [sharingImage, setSharingImage] = useState(false);
  const [shareNotice, setShareNotice] = useState("");

  const currentScene =
    COLORING_SCENES.find((s) => s.id === sceneId) || COLORING_SCENES[0];
  const currentPuzzle = DOT_PUZZLES[puzzleIdx];
  const currentStoryPage = AUDIO_STORY_PAGES[storyPageIdx];
  const currentQuote = STATUS_QUOTES[quoteIdx];

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleRegionPaint = (regionKey: string) => {
    setFills((prev) => ({ ...prev, [regionKey]: selectedColor }));
    if (soundEnabled) playChime(587.33);
  };

  const handleDownloadColoring = () => {
    const svgEl = outlineSvgRef.current;
    if (!svgEl) return;
    // Clone clean uncolored B&W version for printing
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.querySelectorAll("[data-paintable]").forEach((el) => {
      el.setAttribute("fill", "#FFFFFF");
      el.setAttribute("stroke", "#1D1D1F");
      el.setAttribute("stroke-width", "4");
    });
    const markup = new XMLSerializer().serializeToString(clone);
    downloadColoringWorksheet(sceneId, currentScene.title, markup);
  };

  const handleDotClick = (dotNumber: number) => {
    if (dotNumber !== connectedCount + 1) return;
    const next = connectedCount + 1;
    setConnectedCount(next);
    if (soundEnabled) {
      playChime(440 + next * 38);
      speakText(String(next));
    }
    if (next === currentPuzzle.dots.length && soundEnabled) {
      setTimeout(() => {
        playChime(880);
        speakText(`Amazing! You made a ${currentPuzzle.name}!`);
      }, 450);
    }
  };

  const toggleStoryAudio = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakText(
        `${currentStoryPage.title}. ${currentStoryPage.narration}`,
        () => setIsSpeaking(false)
      );
    }
  };

  const goToStoryPage = (idx: number) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setStoryPageIdx(idx);
  };

  const renderSceneSvg = (mode: "colored" | "interactive") => {
    const getFill = (key: string) =>
      mode === "colored"
        ? currentScene.coloredDefaults[key] || "#FFFFFF"
        : fills[key] || "#FFFFFF";

    const paintProps = (key: string) =>
      mode === "interactive"
        ? {
            "data-paintable": key,
            onClick: () => handleRegionPaint(key),
            className: "cursor-pointer transition-opacity hover:opacity-85",
          }
        : {};

    return (
      <svg
        ref={mode === "interactive" ? outlineSvgRef : undefined}
        viewBox="0 0 400 400"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {sceneId === "rocket" && (
          <>
            <rect
              x="12"
              y="12"
              width="376"
              height="376"
              rx="28"
              fill={getFill("sky")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("sky")}
            />
            {/* Stars */}
            <polygon
              points="75,65 82,84 102,84 86,96 92,115 75,103 58,115 64,96 48,84 68,84"
              fill={getFill("star1")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("star1")}
            />
            <polygon
              points="322,92 329,110 348,110 333,121 339,140 322,128 305,140 311,121 296,110 315,110"
              fill={getFill("star2")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("star2")}
            />
            {/* Fins */}
            <path
              d="M150 230 L102 292 L152 282 Z"
              fill={getFill("finLeft")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("finLeft")}
            />
            <path
              d="M250 230 L298 292 L248 282 Z"
              fill={getFill("finRight")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("finRight")}
            />
            {/* Flame */}
            <path
              d="M172 288 Q200 365 228 288 Z"
              fill={getFill("flame")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("flame")}
            />
            {/* Rocket Body */}
            <path
              d="M200 58 C242 105 256 175 250 286 L150 286 C144 175 158 105 200 58 Z"
              fill={getFill("body")}
              stroke="#1D1D1F"
              strokeWidth="4.5"
              strokeLinejoin="round"
              {...paintProps("body")}
            />
            {/* Window */}
            <circle
              cx="200"
              cy="176"
              r="34"
              fill={getFill("window")}
              stroke="#1D1D1F"
              strokeWidth="4.5"
              {...paintProps("window")}
            />
          </>
        )}

        {sceneId === "tree" && (
          <>
            <rect
              x="12"
              y="12"
              width="376"
              height="376"
              rx="28"
              fill={getFill("sky")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("sky")}
            />
            {/* Sun */}
            <circle
              cx="320"
              cy="78"
              r="36"
              fill={getFill("sun")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("sun")}
            />
            {/* Grass */}
            <path
              d="M12 318 Q200 286 388 318 L388 388 L12 388 Z"
              fill={getFill("grass")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("grass")}
            />
            {/* Trunk */}
            <rect
              x="170"
              y="220"
              width="60"
              height="120"
              rx="10"
              fill={getFill("trunk")}
              stroke="#1D1D1F"
              strokeWidth="4.5"
              {...paintProps("trunk")}
            />
            {/* Canopy */}
            <path
              d="M120 226 C72 222 70 144 124 134 C132 78 214 66 244 108 C306 102 332 184 282 224 Z"
              fill={getFill("canopy")}
              stroke="#1D1D1F"
              strokeWidth="4.5"
              strokeLinejoin="round"
              {...paintProps("canopy")}
            />
            {/* Apples */}
            <circle
              cx="155"
              cy="155"
              r="20"
              fill={getFill("apple1")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("apple1")}
            />
            <circle
              cx="235"
              cy="145"
              r="20"
              fill={getFill("apple2")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("apple2")}
            />
            <circle
              cx="198"
              cy="195"
              r="20"
              fill={getFill("apple3")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("apple3")}
            />
          </>
        )}

        {sceneId === "castle" && (
          <>
            <rect
              x="12"
              y="12"
              width="376"
              height="376"
              rx="28"
              fill={getFill("sky")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("sky")}
            />
            <circle
              cx="76"
              cy="76"
              r="30"
              fill={getFill("sun")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("sun")}
            />
            {/* Left & Right Towers */}
            <rect
              x="68"
              y="170"
              width="66"
              height="182"
              fill={getFill("towerLeft")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("towerLeft")}
            />
            <rect
              x="266"
              y="170"
              width="66"
              height="182"
              fill={getFill("towerRight")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("towerRight")}
            />
            <polygon
              points="60,170 101,106 142,170"
              fill={getFill("roofMain")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("roofMain")}
            />
            <polygon
              points="258,170 299,106 340,170"
              fill={getFill("roofMain")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("roofMain")}
            />
            {/* Center Wall */}
            <rect
              x="134"
              y="196"
              width="132"
              height="156"
              fill={getFill("wall")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("wall")}
            />
            <polygon
              points="126,196 200,120 274,196"
              fill={getFill("roofMain")}
              stroke="#1D1D1F"
              strokeWidth="4"
              strokeLinejoin="round"
              {...paintProps("roofMain")}
            />
            {/* Arched Door */}
            <path
              d="M172 352 L172 280 A28 28 0 0 1 228 280 L228 352 Z"
              fill={getFill("door")}
              stroke="#1D1D1F"
              strokeWidth="4"
              {...paintProps("door")}
            />
          </>
        )}
      </svg>
    );
  };

  const statusThemeClasses = {
    midnight:
      "bg-gradient-to-br from-[#0B0B10] to-[#1C1A29] text-white border-white/15",
    sunset:
      "bg-gradient-to-br from-[#2A120A] to-[#7C3216] text-white border-amber-300/20",
    porcelain:
      "bg-gradient-to-br from-[#FBFBFD] to-[#E8E8EE] text-[#1D1D1F] border-black/10",
    emerald:
      "bg-gradient-to-br from-[#071E19] to-[#103F35] text-white border-emerald-300/20",
  };

  return (
    <section id="playground" className="bg-[#F5F5F7] py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-4 py-1.5 text-[12.5px] font-semibold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              100% Free Interactive Studio • Download, Print &amp; Share
            </div>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F] sm:text-[52px]">
              Learn, play &amp; share every day.
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#6E6E73]">
              Printable coloring sheets, join-the-dots counting, audio
              storybooks for kids—plus daily{" "}
              <strong>When Hearts Return</strong> status cards ready for
              WhatsApp &amp; Instagram.
            </p>

            {/* Clean 4-Tab Apple Segmented Switcher */}
            <div className="mt-9 inline-flex flex-wrap justify-center gap-1.5 rounded-[28px] bg-[#E5E5EA] p-1.5 sm:rounded-full">
              {[
                { id: "coloring", label: "Coloring Studio", icon: Palette },
                { id: "dots", label: "Count & Dots", icon: Pencil },
                { id: "audio-story", label: "Audio Stories", icon: Volume2 },
                { id: "status", label: "Status Cards", icon: Heart },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as PlaygroundTab)}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-white text-[#1D1D1F] shadow-sm"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* ================= TAB 1: COLORING STUDIO (COLORED + UNCOLORED PRINTABLE) ================= */}
        {activeTab === "coloring" && (
          <Reveal>
            <div className="mt-12 rounded-[36px] border border-black/[0.06] bg-white p-6 shadow-[0_14px_48px_-18px_rgba(0,0,0,0.06)] sm:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-black/[0.06] pb-6 md:flex-row md:items-center">
                <div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0071E3]">
                    Baby Mini World • Free Printable Activity
                  </span>
                  <h3 className="mt-1 text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                    {currentScene.title}
                  </h3>
                  <p className="text-[14.5px] text-[#6E6E73]">
                    Tap any color and tap the picture to color online—or
                    download the uncolored black-and-white sheet to print at
                    home!
                  </p>
                </div>

                {/* Scene Picker */}
                <div className="flex flex-wrap gap-2">
                  {COLORING_SCENES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSceneId(s.id);
                        setFills({});
                      }}
                      className={`rounded-full px-4 py-2 text-[13px] font-semibold transition cursor-pointer ${
                        sceneId === s.id
                          ? "bg-[#1D1D1F] text-white"
                          : "bg-[#F5F5F7] text-[#424245] hover:bg-[#EAEAEF]"
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
                {/* Interactive Coloring Canvas (Uncolored Outline -> Kids Color It) */}
                <div className="lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[#1D1D1F]">
                      Tap Areas to Color (Uncolored Outline)
                    </span>
                    <button
                      type="button"
                      onClick={() => setFills({})}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[12px] font-medium text-[#424245] hover:bg-[#EAEAEF] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset to Uncolored
                    </button>
                  </div>

                  <div className="mt-3 mx-auto aspect-square max-w-[440px] overflow-hidden rounded-[28px] border border-black/[0.08] bg-[#FBFBFD] p-4 shadow-inner">
                    {renderSceneSvg("interactive")}
                  </div>

                  {/* Color Swatch Bar */}
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    {COLOR_SWATCHES.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setSelectedColor(c.hex)}
                        title={c.name}
                        className={`h-10 w-10 rounded-full border-2 transition-transform cursor-pointer ${
                          selectedColor === c.hex
                            ? "scale-115 border-[#1D1D1F] shadow-md"
                            : "border-black/15 hover:scale-105"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Right Side: Colored Guide Preview + Download & Print Buttons */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  <div className="rounded-[28px] bg-[#F5F5F7] p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-[#1D1D1F]">
                        Colored Example Guide
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowColoredGuide(!showColoredGuide)}
                        className="text-[12px] font-semibold text-[#0071E3] cursor-pointer"
                      >
                        {showColoredGuide ? "Hide Guide" : "Show Guide"}
                      </button>
                    </div>
                    {showColoredGuide && (
                      <div className="mt-4 mx-auto aspect-square max-w-[240px] overflow-hidden rounded-[22px] bg-white p-3 shadow-xs">
                        {renderSceneSvg("colored")}
                      </div>
                    )}
                    <p className="mt-4 text-[13.5px] leading-relaxed text-[#6E6E73]">
                      Children can follow the colored example or invent their
                      own colors. Download the crisp uncolored sheet below to
                      print on A4 or Letter paper.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={handleDownloadColoring}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-4 text-[14.5px] font-semibold text-white shadow-sm transition hover:bg-[#0077ED] active:scale-[0.98] cursor-pointer"
                    >
                      <Download className="h-4.5 w-4.5" />
                      Download Uncolored Sheet (Free PNG)
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3.5 text-[14px] font-semibold text-[#1D1D1F] transition hover:bg-[#F5F5F7] cursor-pointer"
                    >
                      <Printer className="h-4 w-4" />
                      Print Activity Page
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ================= TAB 2: JOIN THE DOTS & NUMBER TRACING ================= */}
        {activeTab === "dots" && (
          <Reveal>
            <div className="mt-12 rounded-[36px] border border-black/[0.06] bg-white p-6 shadow-[0_14px_48px_-18px_rgba(0,0,0,0.06)] sm:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-black/[0.06] pb-6 md:flex-row md:items-center">
                <div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0071E3]">
                    Counting 1–10 &amp; Early Writing
                  </span>
                  <h3 className="mt-1 text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                    Join the Dots — {currentPuzzle.name} {currentPuzzle.emoji}
                  </h3>
                  <p className="text-[14.5px] text-[#6E6E73]">
                    Tap numbers <strong>1 to 10</strong> in order to reveal the
                    picture with voice counting, or print the tracing worksheet!
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {DOT_PUZZLES.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPuzzleIdx(idx);
                        setConnectedCount(0);
                      }}
                      className={`rounded-full px-4 py-2 text-[13px] font-semibold transition cursor-pointer ${
                        puzzleIdx === idx
                          ? "bg-[#1D1D1F] text-white"
                          : "bg-[#F5F5F7] text-[#424245] hover:bg-[#EAEAEF]"
                      }`}
                    >
                      {p.emoji} {p.name}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer"
                    title="Toggle voice counting"
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-4 w-4 text-[#0071E3]" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-[#86868B]" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
                {/* Interactive Dot-to-Dot Canvas */}
                <div className="lg:col-span-7">
                  <div className="relative mx-auto aspect-square max-w-[440px] rounded-[28px] border border-black/[0.07] bg-gradient-to-br from-[#FBFBFD] to-[#F0F7FF] p-4 shadow-inner">
                    <svg viewBox="0 0 100 100" className="h-full w-full">
                      {/* Faint dashed guide */}
                      <polyline
                        points={currentPuzzle.dots
                          .map((d) => `${d.x},${d.y}`)
                          .join(" ")}
                        fill="none"
                        stroke="#CBD5E1"
                        strokeWidth="0.7"
                        strokeDasharray="2 2"
                      />

                      {/* Connected solid glowing path */}
                      {connectedCount > 1 && (
                        <polyline
                          points={currentPuzzle.dots
                            .slice(0, connectedCount)
                            .map((d) => `${d.x},${d.y}`)
                            .join(" ")}
                          fill={
                            connectedCount === currentPuzzle.dots.length
                              ? "rgba(56, 189, 248, 0.22)"
                              : "none"
                          }
                          stroke="#0071E3"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}

                      {/* Close polygon when complete */}
                      {connectedCount === currentPuzzle.dots.length && (
                        <line
                          x1={
                            currentPuzzle.dots[currentPuzzle.dots.length - 1].x
                          }
                          y1={
                            currentPuzzle.dots[currentPuzzle.dots.length - 1].y
                          }
                          x2={currentPuzzle.dots[0].x}
                          y2={currentPuzzle.dots[0].y}
                          stroke="#0071E3"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      )}

                      {/* Numbered Clickable Dots */}
                      {currentPuzzle.dots.map((d) => {
                        const isDone = d.n <= connectedCount;
                        const isNext = d.n === connectedCount + 1;
                        return (
                          <g
                            key={d.n}
                            onClick={() => handleDotClick(d.n)}
                            className="cursor-pointer"
                          >
                            {isNext && (
                              <circle
                                cx={d.x}
                                cy={d.y}
                                r="5.8"
                                fill="rgba(0, 113, 227, 0.18)"
                                className="animate-ping"
                              />
                            )}
                            <circle
                              cx={d.x}
                              cy={d.y}
                              r="3.8"
                              fill={
                                isDone
                                  ? "#34C759"
                                  : isNext
                                    ? "#0071E3"
                                    : "#1D1D1F"
                              }
                              stroke="#FFFFFF"
                              strokeWidth="1"
                            />
                            <text
                              x={d.x + 5.2}
                              y={d.y + 1.8}
                              fontSize="4.6"
                              fontWeight="700"
                              fill={isNext ? "#0071E3" : "#1D1D1F"}
                            >
                              {d.n}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    {connectedCount === currentPuzzle.dots.length && (
                      <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-emerald-500 px-4 py-2.5 text-center text-[13.5px] font-semibold text-white shadow-lg">
                        🎉 Great job! You counted 1 to 10 and made a{" "}
                        {currentPuzzle.name}!
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side Controls & Printable Tracing Sheet */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-[26px] bg-[#F5F5F7] p-6">
                    <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                      Progress
                    </div>
                    <div className="mt-2 text-[32px] font-semibold tracking-[-0.03em] text-[#1D1D1F]">
                      {connectedCount} / {currentPuzzle.dots.length} Dots
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">
                      {connectedCount < currentPuzzle.dots.length
                        ? `Tap the glowing blue dot #${connectedCount + 1} next!`
                        : "Puzzle complete! Reset to play again or print the paper tracing worksheet."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setConnectedCount(0)}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#1D1D1F] shadow-xs hover:bg-[#EAEAEF] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Restart Puzzle
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      downloadDotWorksheet(
                        currentPuzzle.name,
                        currentPuzzle.dots
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-4 text-[14.5px] font-semibold text-white shadow-sm transition hover:bg-[#0077ED] cursor-pointer"
                  >
                    <Download className="h-4.5 w-4.5" />
                    Download Dot &amp; Writing Worksheet (Free)
                  </button>
                  <p className="text-center text-[12.5px] text-[#86868B]">
                    Includes the numbered dot-to-dot puzzle + 1–10 dotted number
                    writing practice rows!
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ================= TAB 3: INTERACTIVE AUDIO STORYBOOK ================= */}
        {activeTab === "audio-story" && (
          <Reveal>
            <div className="mt-12 overflow-hidden rounded-[36px] border border-black/[0.06] bg-white shadow-[0_14px_48px_-18px_rgba(0,0,0,0.06)]">
              <div className="grid lg:grid-cols-12">
                {/* Illustrated Story Stage */}
                <div
                  className={`flex flex-col items-center justify-center bg-gradient-to-br p-10 text-center lg:col-span-5 ${currentStoryPage.bgGradient}`}
                >
                  <span className="rounded-full bg-white/85 px-3.5 py-1 text-[12px] font-semibold text-[#1D1D1F] shadow-xs">
                    Page {currentStoryPage.page} of {AUDIO_STORY_PAGES.length}
                  </span>
                  <div className="animate-float-slow my-8 text-[88px] leading-none select-none">
                    {currentStoryPage.sceneEmoji}
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-1.5 text-[12.5px] font-semibold text-[#0071E3]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {currentStoryPage.chapter}
                  </div>
                </div>

                {/* Story Text & Real Audio Narration Controls */}
                <div className="flex flex-col justify-between p-8 sm:p-11 lg:col-span-7">
                  <div>
                    <h3 className="text-[28px] font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-[32px]">
                      {currentStoryPage.title}
                    </h3>
                    <p className="mt-5 text-[18px] leading-[1.75] text-[#424245]">
                      {currentStoryPage.narration}
                    </p>

                    <div className="mt-6 rounded-[20px] bg-[#F5F5F7] px-5 py-4 text-[14px] font-medium text-[#1D1D1F]">
                      💡 {currentStoryPage.lesson}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-6">
                    <button
                      type="button"
                      onClick={toggleStoryAudio}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#1D1D1F] px-7 py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-[#0071E3] cursor-pointer"
                    >
                      {isSpeaking ? (
                        <>
                          <Pause className="h-4 w-4 fill-current" />
                          Pause Audio Story
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 fill-current" />
                          Listen to Story Audio
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      {AUDIO_STORY_PAGES.map((p, idx) => (
                        <button
                          key={p.page}
                          type="button"
                          onClick={() => goToStoryPage(idx)}
                          className={`h-10 w-10 rounded-full text-[13.5px] font-semibold transition cursor-pointer ${
                            storyPageIdx === idx
                              ? "bg-[#0071E3] text-white"
                              : "bg-[#F5F5F7] text-[#424245] hover:bg-[#EAEAEF]"
                          }`}
                        >
                          {p.page}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ================= TAB 4: WHEN HEARTS RETURN STATUS CARD MAKER ================= */}
        {activeTab === "status" && (
          <Reveal>
            <div className="mt-12 rounded-[36px] border border-black/[0.06] bg-white p-6 shadow-[0_14px_48px_-18px_rgba(0,0,0,0.06)] sm:p-10">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                {/* Left: Picker & Download Controls */}
                <div className="lg:col-span-7">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#E87A3E]">
                    When Hearts Return • Free Status Studio
                  </span>
                  <h3 className="mt-1.5 text-[28px] font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-[32px]">
                    Download HD WhatsApp &amp; Instagram Status Cards
                  </h3>
                  <p className="mt-2 text-[15px] text-[#6E6E73]">
                    Choose a line from our most-loved films, pick a luxury
                    theme, and save a crisp HD vertical status image in one tap.
                  </p>

                  {/* Story Quote Picker */}
                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {STATUS_QUOTES.map((q, idx) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setQuoteIdx(idx)}
                        className={`rounded-[18px] border p-3.5 text-left transition cursor-pointer ${
                          quoteIdx === idx
                            ? "border-[#E87A3E] bg-amber-50/70 shadow-xs"
                            : "border-black/[0.07] bg-[#FBFBFD] hover:border-black/20"
                        }`}
                      >
                        <div className="text-[11.5px] font-semibold text-[#E87A3E]">
                          {q.storyTitle}
                        </div>
                        <div className="mt-1 line-clamp-2 text-[13px] font-medium text-[#1D1D1F]">
                          &ldquo;{q.quote}&rdquo;
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Theme & Optional Name */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span className="text-[12.5px] font-semibold text-[#424245]">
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
                        onClick={() => setStatusTheme(t.id)}
                        className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                          statusTheme === t.id
                            ? "bg-[#1D1D1F] text-white"
                            : "bg-[#F5F5F7] text-[#424245]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4">
                    <input
                      type="text"
                      value={customAuthor}
                      onChange={(e) => setCustomAuthor(e.target.value)}
                      placeholder="Optional: Add your name to the bottom of the card..."
                      className="w-full rounded-full border border-black/10 bg-[#FBFBFD] px-5 py-3 text-[13.5px] outline-none focus:border-[#E87A3E]"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        downloadStatusCardPng({
                          quote: currentQuote.quote,
                          storyTitle: currentQuote.storyTitle,
                          theme: statusTheme,
                          customAuthor,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#E87A3E] cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      Download HD Status (Free)
                    </button>

                    <button
                      type="button"
                      disabled={sharingImage}
                      onClick={async () => {
                        setSharingImage(true);
                        setShareNotice("");
                        const result = await shareStatusCardImage({
                          quote: currentQuote.quote,
                          storyTitle: currentQuote.storyTitle,
                          theme: statusTheme,
                          customAuthor,
                        });
                        setSharingImage(false);
                        if (result === "shared") {
                          setShareNotice(
                            "HD Status image shared! Pick WhatsApp, Instagram, or any app."
                          );
                        } else if (result === "copied_and_saved") {
                          setShareNotice(
                            "HD Status image copied & saved! Paste (Cmd+V / Ctrl+V) or attach it in any app."
                          );
                        } else if (result === "downloaded") {
                          setShareNotice(
                            "HD Status image saved! Ready to post on your status or story."
                          );
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#0077ED] disabled:opacity-60 cursor-pointer"
                    >
                      <Share2 className="h-4 w-4" />
                      {sharingImage ? "Preparing Image..." : "Share"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(
                          `"${currentQuote.quote}" — ${currentQuote.storyTitle} (@when_hearts_return)`
                        );
                        setCopiedQuote(true);
                        setTimeout(() => setCopiedQuote(false), 1800);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-3.5 text-[13.5px] font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
                    >
                      {copiedQuote ? (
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

                  {shareNotice && (
                    <p className="mt-3 text-[13px] font-medium text-emerald-700">
                      {shareNotice}
                    </p>
                  )}
                </div>

                {/* Right: Live 9:16 Status Preview */}
                <div className="flex justify-center lg:col-span-5">
                  <div
                    className={`flex aspect-[9/16] w-full max-w-[275px] flex-col items-center justify-between rounded-[34px] border p-7 text-center shadow-[0_28px_64px_-18px_rgba(0,0,0,0.28)] transition-all duration-500 ${statusThemeClasses[statusTheme]}`}
                  >
                    <span className="rounded-full bg-white/12 px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-amber-400">
                      When Hearts Return
                    </span>

                    <div className="my-auto px-1">
                      <div className="font-serif text-[46px] leading-none text-amber-400">
                        &ldquo;
                      </div>
                      <p className="mt-1 text-[16.5px] font-semibold leading-snug tracking-[-0.015em]">
                        {currentQuote.quote}
                      </p>
                      <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-amber-400" />
                      <p className="mt-3 text-[11.5px] opacity-70">
                        {currentQuote.storyTitle}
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
          </Reveal>
        )}
      </div>
    </section>
  );
}
