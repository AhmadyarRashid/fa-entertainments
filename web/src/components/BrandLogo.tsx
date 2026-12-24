import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  dark?: boolean;
  showSubtext?: boolean;
}

export function BrandLogo({
  size = "md",
  dark = false,
  showSubtext = false,
}: BrandLogoProps) {
  const iconSize = size === "sm" ? 32 : size === "lg" ? 46 : 38;
  const titleClass =
    size === "sm"
      ? "text-[15.5px]"
      : size === "lg"
        ? "text-[22px]"
        : "text-[17.5px]";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Apple-style Squircle App Icon Mark for Fabloryn */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_4px_12px_rgba(232,122,62,0.22)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="fabloryn-bg"
            x1="6"
            y1="4"
            x2="58"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1D1D1F" />
            <stop offset="55%" stopColor="#2B2335" />
            <stop offset="100%" stopColor="#141824" />
          </linearGradient>
          <linearGradient
            id="fabloryn-spark"
            x1="16"
            y1="14"
            x2="50"
            y2="50"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="52%" stopColor="#E87A3E" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#fabloryn-bg)" />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="15"
          stroke="white"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
        {/* Story Heart-Frame Aperture */}
        <path
          d="M32 47.5C32 47.5 17 38.4 17 26.8C17 21.8 20.9 18 25.6 18C28.5 18 30.9 19.5 32 21.8C33.1 19.5 35.5 18 38.4 18C43.1 18 47 21.8 47 26.8C47 38.4 32 47.5 32 47.5Z"
          fill="url(#fabloryn-spark)"
          fillOpacity="0.95"
        />
        {/* Cinema Play Spark Inside Heart */}
        <path
          d="M29.2 26.2L37.4 31L29.2 35.8V26.2Z"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
        {/* Miniature Wonder Star */}
        <circle cx="46.5" cy="17.5" r="2.6" fill="#FDE68A" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-[-0.028em] ${titleClass} ${
            dark ? "text-white" : "text-[#1D1D1F]"
          }`}
        >
          Fabloryn{" "}
          <span
            className={`font-normal ${
              dark ? "text-white/60" : "text-[#6E6E73]"
            }`}
          >
            Studios
          </span>
        </span>
        {showSubtext && (
          <span
            className={`mt-0.5 text-[11px] tracking-[0.02em] ${
              dark ? "text-white/45" : "text-[#86868B]"
            }`}
          >
            by FA Entertainments
          </span>
        )}
      </div>
    </div>
  );
}
