"use client";

import React from "react";
import { ColoringActivity } from "@/lib/curriculumEngine";

interface ColoringArtworkSvgProps {
  activity: ColoringActivity;
  mode: "colored" | "interactive";
  fills?: Record<string, string>;
  onPaintRegion?: (regionKey: string) => void;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

export function ColoringArtworkSvg({
  activity,
  mode,
  fills = {},
  onPaintRegion,
  svgRef,
}: ColoringArtworkSvgProps) {
  const getFill = (key: string) =>
    mode === "colored"
      ? activity.coloredDefaults[key] || "#FFFFFF"
      : fills[key] || "#FFFFFF";

  const paintProps = (key: string) =>
    mode === "interactive"
      ? {
          "data-paintable": key,
          onClick: () => onPaintRegion?.(key),
          className:
            "cursor-pointer transition-all duration-200 hover:opacity-85",
        }
      : {};

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full select-none"
    >
      {/* Background Sky (Unique Region: sky) */}
      <rect
        x="10"
        y="10"
        width="380"
        height="380"
        rx="30"
        fill={getFill("sky")}
        stroke="#1D1D1F"
        strokeWidth="4"
        {...paintProps("sky")}
      />

      {/* 1. ROCKET (sky, r1..r5) */}
      {activity.template === "rocket" && (
        <>
          <path d="M150 232 L100 296 L152 284 Z" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4" strokeLinejoin="round" {...paintProps("r2")} />
          <path d="M250 232 L300 296 L248 284 Z" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" strokeLinejoin="round" {...paintProps("r3")} />
          <path d="M170 288 Q200 368 230 288 Z" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <path d="M200 58 C242 106 256 176 250 286 L150 286 C144 176 158 106 200 58 Z" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="200" cy="176" r="36" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r5")} />
        </>
      )}

      {/* 2. APPLE TREE (sky, r1..r6) */}
      {activity.template === "tree" && (
        <>
          <path d="M10 322 Q200 288 390 322 L390 390 L10 390 Z" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
          <rect x="170" y="222" width="60" height="122" rx="12" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <path d="M114 228 C66 222 66 142 122 132 C132 74 220 64 250 108 C310 102 336 186 286 226 Z" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="152" cy="158" r="22" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <circle cx="238" cy="146" r="22" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="198" cy="196" r="22" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 3. SHAPE CASTLE (sky, r1..r6) */}
      {activity.template === "castle" && (
        <>
          <rect x="66" y="176" width="68" height="178" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r1")} />
          <rect x="266" y="176" width="68" height="178" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r2")} />
          <polygon points="58,176 100,108 142,176" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" strokeLinejoin="round" {...paintProps("r3")} />
          <polygon points="258,176 300,108 342,176" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" strokeLinejoin="round" {...paintProps("r4")} />
          <rect x="134" y="200" width="132" height="154" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
          <path d="M170 354 L170 280 A30 30 0 0 1 230 280 L230 354 Z" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
        </>
      )}

      {/* 4. OCEAN FISH (sky, r1..r5) */}
      {activity.template === "fish" && (
        <>
          <polygon points="274,210 358,142 346,278" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r2")} />
          <path d="M158 144 Q210 88 248 150 Z" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <ellipse cx="188" cy="210" rx="108" ry="72" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="132" cy="192" r="18" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="128" cy="190" r="6" fill="#1D1D1F" />
          <circle cx="72" cy="130" r="22" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 5. CHOO-CHOO TRAIN (sky, r1..r6) */}
      {activity.template === "train" && (
        <>
          <rect x="64" y="196" width="160" height="92" rx="18" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <rect x="224" y="146" width="108" height="142" rx="16" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <rect x="246" y="172" width="64" height="54" rx="10" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <rect x="92" y="136" width="38" height="60" rx="8" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="124" cy="304" r="32" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r5")} />
          <circle cx="276" cy="304" r="34" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r6")} />
        </>
      )}

      {/* 6. BUTTERFLY (sky, r1..r5) */}
      {activity.template === "butterfly" && (
        <>
          <ellipse cx="124" cy="166" rx="74" ry="60" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <ellipse cx="276" cy="166" rx="74" ry="60" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <ellipse cx="136" cy="260" rx="56" ry="48" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r3")} />
          <ellipse cx="264" cy="260" rx="56" ry="48" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r4")} />
          <rect x="182" y="116" width="36" height="188" rx="18" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r5")} />
        </>
      )}

      {/* 7. COZY HOUSE (sky, r1..r6) */}
      {activity.template === "house" && (
        <>
          <path d="M10 336 L390 336 L390 390 L10 390 Z" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
          <rect x="96" y="192" width="208" height="148" rx="12" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <polygon points="70,196 200,90 330,196" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r1")} />
          <rect x="170" y="250" width="60" height="90" rx="12" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <rect x="116" y="222" width="42" height="42" rx="8" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <rect x="242" y="222" width="42" height="42" rx="8" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 8. FRIENDLY ROBOT (sky, r1..r6) */}
      {activity.template === "robot" && (
        <>
          <rect x="126" y="84" width="148" height="98" rx="24" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="170" cy="132" r="20" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r2")} />
          <circle cx="230" cy="132" r="20" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <rect x="110" y="194" width="180" height="140" rx="26" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r4")} />
          <rect x="150" y="230" width="100" height="60" rx="14" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
          <circle cx="200" cy="54" r="18" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
        </>
      )}

      {/* 9. RAINBOW SKY (sky, r1..r5) */}
      {activity.template === "rainbow" && (
        <>
          <path d="M52 278 A148 148 0 0 1 348 278 L312 278 A112 112 0 0 0 88 278 Z" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r1")} />
          <path d="M88 278 A112 112 0 0 1 312 278 L276 278 A76 76 0 0 0 124 278 Z" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r2")} />
          <path d="M124 278 A76 76 0 0 1 276 278 L240 278 A40 40 0 0 0 160 278 Z" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <path d="M46 316 C26 316 26 274 52 270 C60 244 108 242 120 268 C144 268 146 316 120 316 Z" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <path d="M276 316 C256 316 256 274 282 270 C290 244 338 242 350 268 C374 268 376 316 350 316 Z" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 10. PARTY CUPCAKE (sky, r1..r5) */}
      {activity.template === "cupcake" && (
        <>
          <polygon points="116,228 284,228 258,350 142,350" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r2")} />
          <path d="M102 228 C82 224 86 168 134 166 C142 120 258 120 266 166 C314 168 318 224 298 228 Z" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="200" cy="100" r="28" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r3")} />
          <circle cx="156" cy="194" r="16" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="3.5" {...paintProps("r4")} />
          <circle cx="244" cy="194" r="16" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="3.5" {...paintProps("r5")} />
        </>
      )}

      {/* 11. LITTLE SAILBOAT (sky, r1..r5) */}
      {activity.template === "sailboat" && (
        <>
          <path d="M10 310 Q100 290 200 310 T390 310 L390 390 L10 390 Z" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
          <polygon points="84,254 316,254 282,318 118,318" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r1")} />
          <polygon points="200,82 200,242 98,242" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r2")} />
          <polygon points="212,110 212,242 296,242" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r3")} />
          <circle cx="322" cy="78" r="32" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
        </>
      )}

      {/* 12. SUNNY CAR (sky, r1..r6) */}
      {activity.template === "car" && (
        <>
          <path d="M10 326 L390 326 L390 390 L10 390 Z" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
          <path d="M114 206 L154 136 L256 136 L296 206 Z" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r2")} />
          <rect x="64" y="204" width="272" height="86" rx="28" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <rect x="158" y="152" width="90" height="46" rx="10" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <circle cx="132" cy="296" r="36" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r4")} />
          <circle cx="272" cy="296" r="36" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r5")} />
        </>
      )}

      {/* 13. CUTE KITTY (sky, r1..r5) */}
      {activity.template === "cat" && (
        <>
          <polygon points="94,174 114,76 184,132" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r2")} />
          <polygon points="306,174 286,76 216,132" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r3")} />
          <circle cx="200" cy="224" r="108" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <ellipse cx="158" cy="206" rx="18" ry="20" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <ellipse cx="242" cy="206" rx="18" ry="20" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
          <polygon points="184,242 216,242 200,264" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" strokeLinejoin="round" {...paintProps("r5")} />
          <path d="M180 278 Q200 296 220 278" fill="none" stroke="#1D1D1F" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )}

      {/* 14. SMILING FLOWER (sky, r1..r6) */}
      {activity.template === "flower" && (
        <>
          <rect x="188" y="236" width="24" height="132" rx="12" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
          <circle cx="200" cy="112" r="44" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r2")} />
          <circle cx="272" cy="168" r="44" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <circle cx="128" cy="168" r="44" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="200" cy="236" r="44" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
          <circle cx="200" cy="174" r="48" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="185" cy="166" r="5" fill="#1D1D1F" />
          <circle cx="215" cy="166" r="5" fill="#1D1D1F" />
          <path d="M184 186 Q200 202 216 186" fill="none" stroke="#1D1D1F" strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {/* 15. HOT AIR BALLOON (sky, r1..r5) */}
      {activity.template === "balloon" && (
        <>
          <line x1="168" y1="262" x2="176" y2="296" stroke="#1D1D1F" strokeWidth="4" />
          <line x1="232" y1="262" x2="224" y2="296" stroke="#1D1D1F" strokeWidth="4" />
          <rect x="166" y="294" width="68" height="54" rx="12" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r4")} />
          <path d="M200 62 C122 62 104 166 154 256 L246 256 C296 166 278 62 200 62 Z" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <ellipse cx="200" cy="158" rx="42" ry="96" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r2")} />
          <rect x="128" y="142" width="144" height="32" rx="14" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <circle cx="76" cy="86" r="28" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 16. SWEET ICE CREAM (sky, r1..r5) */}
      {activity.template === "icecream" && (
        <>
          <polygon points="136,220 264,220 200,362" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r4")} />
          <circle cx="154" cy="190" r="48" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="246" cy="190" r="48" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <circle cx="200" cy="134" r="52" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r3")} />
          <circle cx="200" cy="70" r="22" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 17. HAPPY LADYBUG (sky, r1..r5) */}
      {activity.template === "ladybug" && (
        <>
          <circle cx="200" cy="118" r="52" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <ellipse cx="200" cy="236" rx="102" ry="108" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <line x1="200" y1="130" x2="200" y2="344" stroke="#1D1D1F" strokeWidth="4.5" />
          <circle cx="150" cy="204" r="22" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <circle cx="250" cy="204" r="22" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="156" cy="276" r="22" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 18. COZY UMBRELLA (sky, r1..r5) */}
      {activity.template === "umbrella" && (
        <>
          <path d="M200 220 L200 328 A22 22 0 0 1 156 328" fill="none" stroke="#1D1D1F" strokeWidth="8" strokeLinecap="round" />
          <path d="M62 224 A138 134 0 0 1 154 102 L154 224 Z" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <path d="M154 102 A138 134 0 0 1 246 102 L246 224 L154 224 Z" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <path d="M246 102 A138 134 0 0 1 338 224 L246 224 Z" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r3")} />
          <circle cx="90" cy="76" r="20" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="316" cy="84" r="22" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 19. WISE LITTLE OWL (sky, r1..r6) */}
      {activity.template === "owl" && (
        <>
          <ellipse cx="110" cy="236" rx="34" ry="74" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <ellipse cx="290" cy="236" rx="34" ry="74" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r3")} />
          <ellipse cx="200" cy="216" rx="88" ry="118" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <ellipse cx="200" cy="264" rx="54" ry="56" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="164" cy="166" r="28" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
          <circle cx="236" cy="166" r="28" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r6")} />
          <circle cx="164" cy="166" r="8" fill="#1D1D1F" />
          <circle cx="236" cy="166" r="8" fill="#1D1D1F" />
        </>
      )}

      {/* 20. SUNNY MEADOW (sky, r1..r5) */}
      {activity.template === "sunnyhills" && (
        <>
          <circle cx="200" cy="116" r="56" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <path d="M56 124 C40 124 40 94 62 90 C68 72 104 70 112 90 C130 90 132 124 112 124 Z" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r2")} />
          <path d="M276 134 C260 134 260 104 282 100 C288 82 324 80 332 100 C350 100 352 134 332 134 Z" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <path d="M10 294 Q120 198 250 294 L250 390 L10 390 Z" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r4")} />
          <path d="M160 306 Q280 202 390 298 L390 390 L160 390 Z" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r5")} />
        </>
      )}

      {/* 21. HAPPY WHALE (sky, r1..r5) */}
      {activity.template === "whale" && (
        <>
          <path d="M10 310 Q100 288 200 310 T390 310 L390 390 L10 390 Z" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
          <path d="M294 244 L362 184 L350 264 Z" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r2")} />
          <path d="M74 266 C74 166 184 146 254 198 C286 222 304 252 316 286 L92 286 C78 286 74 276 74 266 Z" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <path d="M96 286 L230 286 Q196 244 108 248 Z" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <circle cx="176" cy="112" r="28" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="122" cy="222" r="7" fill="#1D1D1F" />
        </>
      )}

      {/* 22. MAGIC CROWN (sky, r1..r5) */}
      {activity.template === "crown" && (
        <>
          <polygon points="66,284 54,132 138,200 200,96 262,200 346,132 334,284" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" strokeLinejoin="round" {...paintProps("r1")} />
          <rect x="64" y="282" width="272" height="46" rx="14" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <circle cx="200" cy="216" r="26" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <circle cx="122" cy="236" r="20" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="278" cy="236" r="20" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
        </>
      )}

      {/* 23. LITTLE DUCKLING (sky, r1..r5) */}
      {activity.template === "duck" && (
        <>
          <path d="M10 316 Q200 294 390 316 L390 390 L10 390 Z" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r5")} />
          <ellipse cx="218" cy="260" rx="102" ry="68" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <circle cx="146" cy="162" r="56" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <ellipse cx="90" cy="176" rx="28" ry="14" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <ellipse cx="232" cy="256" rx="46" ry="28" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="132" cy="148" r="7" fill="#1D1D1F" />
        </>
      )}

      {/* 24. BIRTHDAY CAKE (sky, r1..r6) */}
      {activity.template === "cake" && (
        <>
          <rect x="76" y="248" width="248" height="96" rx="18" fill={getFill("r1")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r1")} />
          <rect x="116" y="164" width="168" height="84" rx="16" fill={getFill("r2")} stroke="#1D1D1F" strokeWidth="4.5" {...paintProps("r2")} />
          <rect x="150" y="102" width="22" height="62" rx="6" fill={getFill("r3")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r3")} />
          <rect x="228" y="102" width="22" height="62" rx="6" fill={getFill("r4")} stroke="#1D1D1F" strokeWidth="4" {...paintProps("r4")} />
          <circle cx="161" cy="82" r="16" fill={getFill("r5")} stroke="#1D1D1F" strokeWidth="3.5" {...paintProps("r5")} />
          <circle cx="239" cy="82" r="16" fill={getFill("r6")} stroke="#1D1D1F" strokeWidth="3.5" {...paintProps("r6")} />
        </>
      )}
    </svg>
  );
}
