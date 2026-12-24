"use client";

import React, { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onOpenOrder: (packageName?: string) => void;
  onOpenStoryModal: () => void;
}

const NAV_LINKS = [
  { label: "Viral Reels", href: "#viral-reels" },
  { label: "Watch Live", href: "#cinema" },
  { label: "Kids Playground", href: "/playground" },
  { label: "Channels", href: "#worlds" },
  { label: "Custom Studio", href: "#custom-studio" },
  { label: "Apps", href: "#apps" },
];

export function Navbar({ onOpenOrder, onOpenStoryModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav className="apple-glass flex items-center justify-between rounded-full border border-black/[0.07] px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] sm:px-6">
          <a href="#" className="focus:outline-none">
            <BrandLogo size="sm" />
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-[#1D1D1F]/70 transition-colors hover:text-[#1D1D1F]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2.5 sm:flex">
            <button
              type="button"
              onClick={onOpenStoryModal}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-[#1D1D1F]/75 transition-colors hover:bg-black/[0.05] hover:text-[#1D1D1F] cursor-pointer"
            >
              Submit Story
            </button>
            <button
              type="button"
              onClick={() => onOpenOrder("Brand Partnership or Custom Film")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4.5 py-2 text-[13px] font-medium text-white shadow-sm transition-all hover:bg-[#0071E3] active:scale-[0.98] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Work With Us
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.05] text-[#1D1D1F] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </nav>

        {mobileOpen && (
          <div className="apple-glass mt-2 rounded-[28px] border border-black/[0.08] p-5 shadow-xl lg:hidden">
            <div className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-black/[0.04]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-black/[0.06] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenStoryModal();
                  }}
                  className="rounded-full border border-black/10 bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#1D1D1F]"
                >
                  Submit Story
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenOrder("Brand Partnership or Custom Film");
                  }}
                  className="rounded-full bg-[#0071E3] px-4 py-2.5 text-[13.5px] font-medium text-white"
                >
                  Work With Us
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
