"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Home,
  Lock,
  Unlock,
  Volume2,
  VolumeX,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

interface PlaygroundShellProps {
  title: string;
  subtitle?: string;
  totalStars: number;
  completedCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  parentUnlockAll?: boolean;
  onToggleParentUnlock?: () => void;
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
}

export function PlaygroundShell({
  title,
  subtitle,
  totalStars,
  completedCount,
  soundEnabled,
  onToggleSound,
  parentUnlockAll = false,
  onToggleParentUnlock,
  backHref = "/playground",
  backLabel = "All Worlds",
  children,
}: PlaygroundShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFDF7] via-[#FBFBFD] to-[#F0F7FF] text-[#1D1D1F]">
      {/* Sticky Kid-Friendly Floating Apple Header */}
      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="apple-glass flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-black/[0.07] px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.06)] sm:rounded-full sm:px-6">
            <div className="flex items-center gap-3">
              <Link
                href={backHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-[13.5px] font-semibold text-[#1D1D1F] transition hover:bg-[#1D1D1F] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                {backLabel}
              </Link>
              <Link href="/" className="hidden sm:inline-flex">
                <BrandLogo size="sm" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Live Stars Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1.5 text-[13.5px] font-bold text-amber-900">
                <span>⭐</span>
                <span>{totalStars.toLocaleString()} Stars</span>
              </div>

              <div className="hidden items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-[13px] font-bold text-emerald-800 md:inline-flex">
                <span>✓</span>
                <span>{completedCount} Done</span>
              </div>

              {onToggleParentUnlock && (
                <button
                  type="button"
                  onClick={onToggleParentUnlock}
                  title="Parent Mode: Unlock all 1,020 levels for preview"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                    parentUnlockAll
                      ? "bg-purple-600 text-white"
                      : "bg-[#F5F5F7] text-[#424245] hover:bg-[#E5E5EA]"
                  }`}
                >
                  {parentUnlockAll ? (
                    <>
                      <Unlock className="h-3.5 w-3.5" />
                      All Unlocked
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      Parent Unlock
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={onToggleSound}
                aria-label="Toggle Sound"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition cursor-pointer ${
                  soundEnabled
                    ? "bg-[#0071E3] text-white shadow-sm"
                    : "bg-[#F5F5F7] text-[#86868B]"
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="h-4.5 w-4.5" />
                ) : (
                  <VolumeX className="h-4.5 w-4.5" />
                )}
              </button>

              <Link
                href="/"
                aria-label="Home"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]"
              >
                <Home className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pt-8 pb-20 sm:px-8">
        <div className="mb-8">
          <h1 className="text-[32px] font-bold tracking-[-0.03em] text-[#1D1D1F] sm:text-[42px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-[16px] text-[#6E6E73]">{subtitle}</p>
          )}
        </div>
        {children}
      </main>
    </div>
  );
}
