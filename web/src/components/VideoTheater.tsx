"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  Film,
  Instagram,
  Play,
  Plus,
  RefreshCw,
  ExternalLink,
  X,
  Youtube,
  Check,
  Trash2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { VideoCatalogItem } from "@/lib/brand";
import { parseVideoUrl } from "@/lib/videoParser";
import { AdBanner } from "./AdBanner";
import { Reveal } from "./Motion";

export interface ChannelBrandingMap {
  [worldId: string]: {
    avatarUrl: string | null;
    bannerUrl: string | null;
    latestThumbnail: string | null;
  };
}

interface VideoTheaterProps {
  onOpenOrder: (packageName?: string) => void;
  onChannelsLoaded?: (channels: ChannelBrandingMap) => void;
}

const STORAGE_KEY = "fabloryn_playable_videos_v2";
const INITIAL_VISIBLE_COUNT = 6;

export function VideoTheater({
  onOpenOrder,
  onChannelsLoaded,
}: VideoTheaterProps) {
  const [liveVideos, setLiveVideos] = useState<VideoCatalogItem[]>([]);
  const [customVideos, setCustomVideos] = useState<VideoCatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const [filter, setFilter] = useState<
    "all" | "when-hearts-return" | "baby-mini-world"
  >("all");
  const [activeVideo, setActiveVideo] = useState<VideoCatalogItem | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [addForm, setAddForm] = useState({
    url: "",
    title: "",
    worldId: "when-hearts-return" as
      | "when-hearts-return"
      | "baby-mini-world"
      | "magical-laugh-world",
    viewsLabel: "",
  });
  const [addError, setAddError] = useState("");
  const [addSuccess, setAddSuccess] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Only keep items with a real playable embedUrl
          setCustomVideos(parsed.filter((v) => Boolean(v?.embedUrl)));
        }
      }
    } catch {
      // ignore storage issues
    }
  }, [onChannelsLoaded]);

  const syncLiveYoutube = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/videos");
      if (!res.ok) return;
      const data = await res.json();
      if (data.channels && onChannelsLoaded) {
        onChannelsLoaded(data.channels);
      }
      if (Array.isArray(data.videos)) {
        const seenIds = new Set<string>();
        const seenTitles = new Set<string>();
        const cleanList: VideoCatalogItem[] = [];

        for (const v of data.videos) {
          if (!v?.videoId || !v?.embedUrl || !v?.thumbnail) continue;
          const normTitle = String(v.title || "")
            .trim()
            .toLowerCase();
          if (seenIds.has(v.videoId) || (normTitle && seenTitles.has(normTitle)))
            continue;

          seenIds.add(v.videoId);
          if (normTitle) seenTitles.add(normTitle);

          cleanList.push({
            id: `yt-${v.videoId}`,
            platform: "youtube",
            videoId: v.videoId,
            worldId: v.worldId,
            worldName: v.worldName,
            title: v.title,
            series:
              v.worldId === "when-hearts-return"
                ? "When Hearts Return"
                : "Baby Mini World",
            thumbnail: v.thumbnail,
            summary:
              v.description ||
              (v.worldId === "when-hearts-return"
                ? "Watch the full emotional story from When Hearts Return."
                : "Watch Mini & Bobo's latest learning adventure."),
            watchUrl: v.watchUrl,
            embedUrl: v.embedUrl,
            isShort: Boolean(v.isShort),
            publishedAt: v.publishedAt,
            source: "live-rss",
          });
        }
        setLiveVideos(cleanList);
      }
    } catch {
      // keep existing liveVideos
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  }, [onChannelsLoaded]);

  useEffect(() => {
    syncLiveYoutube();
  }, [syncLiveYoutube]);

  // Strict deduplication across custom + live playable videos (ZERO unplayable placeholders)
  const playableVideos: VideoCatalogItem[] = (() => {
    const result: VideoCatalogItem[] = [];
    const seenKeys = new Set<string>();
    const seenTitles = new Set<string>();

    for (const v of [...customVideos, ...liveVideos]) {
      if (!v.embedUrl) continue;
      const key = `${v.platform}:${v.videoId}`;
      const normTitle = v.title.trim().toLowerCase();
      if (seenKeys.has(key) || seenTitles.has(normTitle)) continue;
      seenKeys.add(key);
      seenTitles.add(normTitle);
      result.push(v);
    }
    return result;
  })();

  const filteredVideos = playableVideos.filter((v) =>
    filter === "all" ? true : v.worldId === filter
  );

  const displayedVideos = showAll
    ? filteredVideos
    : filteredVideos.slice(0, INITIAL_VISIBLE_COUNT);

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError("");
    setAddSuccess("");

    const parsed = parseVideoUrl(addForm.url);
    if (!parsed) {
      setAddError(
        "Please paste a valid YouTube video, YouTube Short, or Instagram Reel link."
      );
      return;
    }

    const worldName =
      addForm.worldId === "when-hearts-return"
        ? "When Hearts Return"
        : addForm.worldId === "magical-laugh-world"
          ? "Magical Laugh World"
          : "Baby Mini World";

    const fallbackThumb =
      parsed.platform === "instagram"
        ? addForm.worldId === "when-hearts-return"
          ? "/images/reels/sign.jpg"
          : addForm.worldId === "magical-laugh-world"
            ? "/images/magicallaugh/park-walk.jpg"
            : "/images/baby-mini-world.jpg"
        : parsed.thumbnail;

    const newVideo: VideoCatalogItem = {
      id: `custom-${parsed.platform}-${parsed.mediaId}-${Date.now()}`,
      platform: parsed.platform,
      videoId: parsed.mediaId,
      worldId: addForm.worldId,
      worldName,
      title:
        addForm.title.trim() ||
        (parsed.platform === "instagram"
          ? `${worldName} — Reel`
          : `${worldName} — Featured Video`),
      series: worldName,
      viewsLabel: addForm.viewsLabel.trim() || undefined,
      thumbnail: fallbackThumb,
      summary: `Official ${parsed.platform === "instagram" ? "Instagram Reel" : "YouTube video"} from ${worldName}.`,
      watchUrl: parsed.watchUrl,
      embedUrl: parsed.embedUrl,
      isShort: parsed.isShort,
      source: "custom",
    };

    const updated = [newVideo, ...customVideos];
    setCustomVideos(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setAddForm({
      url: "",
      title: "",
      worldId: addForm.worldId,
      viewsLabel: "",
    });
    setAddSuccess("Added! Opening player...");
    setTimeout(() => {
      setAddModalOpen(false);
      setAddSuccess("");
      setActiveVideo(newVideo);
    }, 350);
  };

  const removeCustomVideo = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customVideos.filter((v) => v.id !== id);
    setCustomVideos(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  return (
    <section id="cinema" className="bg-[#09090D] py-28 text-white sm:py-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-amber-400">
                <Film className="h-4 w-4" />
                Live Screening Room
              </div>

              <h2 className="mt-3 text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
                Press play. Watch right here.
              </h2>

              <p className="mt-4 text-[17px] leading-relaxed text-white/65">
                {playableVideos.length > 0 ? (
                  <>
                    <strong className="text-white">
                      {playableVideos.length} live videos
                    </strong>{" "}
                    streaming directly from When Hearts Return &amp; Baby Mini
                    World—zero redirects needed.
                  </>
                ) : (
                  <>
                    Streaming the latest original stories from When Hearts
                    Return &amp; Baby Mini World directly inside Fabloryn.
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={syncLiveYoutube}
                disabled={syncing}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4.5 py-2.5 text-[13px] font-medium text-white transition hover:bg-white/15 disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`}
                />
                {syncing ? "Refreshing..." : "Refresh"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAddError("");
                  setAddSuccess("");
                  setAddModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#09090D] transition hover:bg-amber-50 active:scale-[0.98] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add Reel / Video
              </button>
            </div>
          </div>

          {/* Clean 3-Option Segmented Filter */}
          {playableVideos.length > 0 && (
            <div className="mt-10 inline-flex flex-wrap rounded-full border border-white/10 bg-white/[0.05] p-1.5 backdrop-blur-md">
              {[
                { id: "all", label: `All (${playableVideos.length})` },
                { id: "when-hearts-return", label: "When Hearts Return" },
                { id: "baby-mini-world", label: "Mini & Bobo" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(
                      tab.id as "all" | "when-hearts-return" | "baby-mini-world"
                    );
                    setShowAll(false);
                  }}
                  className={`rounded-full px-5 py-2 text-[13.5px] font-medium transition-all cursor-pointer ${
                    filter === tab.id
                      ? "bg-white text-[#09090D] shadow-sm"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        {/* Loading Shimmer State */}
        {loading ? (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-[30px] border border-white/10 bg-[#14141C]"
              >
                <div className="aspect-[16/10] animate-pulse bg-white/[0.06]" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-28 animate-pulse rounded-full bg-white/10" />
                  <div className="h-5 w-4/5 animate-pulse rounded-full bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredVideos.length === 0 ? (
          /* Clean Minimal Empty State (Never shows fake unplayable cards) */
          <div className="mt-12 rounded-[32px] border border-white/10 bg-[#13131A] p-12 text-center">
            <Film className="mx-auto h-10 w-10 text-amber-400/80" />
            <h3 className="mt-4 text-[22px] font-semibold">
              Connect online to stream live releases
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[15px] text-white/60">
              Your latest YouTube uploads load automatically when online, or
              paste any YouTube or Instagram Reel link to play it here right
              now.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={syncLiveYoutube}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#09090D] cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                Try Sync Again
              </button>
              <a
                href="https://www.youtube.com/@when_hearts_return"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-[14px] font-medium text-white"
              >
                <Youtube className="h-4 w-4 text-red-400" />
                Open YouTube
              </a>
            </div>
          </div>
        ) : (
          /* 100% Real, Deduplicated, Inline-Playable Apple TV+ Grid */
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayedVideos.map((video, index) => (
              <React.Fragment key={video.id}>
                {index === 4 && (
                  <Reveal delay={100}>
                    <AdBanner
                      slotId="fabloryn-cinema-infeed-01"
                      variant="in-feed"
                      dark
                      onSponsorClick={() =>
                        onOpenOrder("Screening Room Brand Spotlight")
                      }
                    />
                  </Reveal>
                )}

                <Reveal delay={(index % 3) * 80}>
                  <div
                    onClick={() => setActiveVideo(video)}
                    className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[30px] border border-white/10 bg-[#14141B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_28px_64px_-20px_rgba(0,0,0,0.8)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-black">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14141B] via-black/15 to-transparent" />

                      {/* Minimal Platform Pill */}
                      <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        {video.platform === "instagram" ? (
                          <Instagram className="h-3 w-3 text-pink-400" />
                        ) : (
                          <Youtube className="h-3 w-3 text-red-400" />
                        )}
                        {video.series}
                      </div>

                      {video.viewsLabel && (
                        <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-[#E87A3E] to-[#F59E0B] px-3 py-1 text-[11px] font-semibold text-white shadow-md">
                          {video.viewsLabel}
                        </div>
                      )}

                      {video.source === "custom" && !video.viewsLabel && (
                        <button
                          type="button"
                          onClick={(e) => removeCustomVideo(video.id, e)}
                          title="Remove"
                          className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white/75 hover:bg-red-500 hover:text-white cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {/* Crisp Glass Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#09090D] shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="line-clamp-2 text-[18.5px] font-semibold leading-snug tracking-[-0.02em] text-white">
                        {video.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-white/55">
                        {video.summary}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </React.Fragment>
            ))}
          </div>
        )}

        {filteredVideos.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 py-3.5 text-[14px] font-medium text-white transition hover:bg-white/15 cursor-pointer"
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Watch All {filteredVideos.length} Live Videos
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* ================= INLINE CINEMA PLAYER MODAL ================= */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-lg"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[32px] border border-white/15 bg-[#14141A] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <div className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-amber-400">
                  {activeVideo.worldName}
                </div>
                <h3 className="mt-0.5 text-[19px] font-semibold tracking-[-0.02em]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close Player"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-black">
              {activeVideo.platform === "instagram" ? (
                <div className="flex justify-center py-5">
                  <iframe
                    src={activeVideo.embedUrl}
                    title={activeVideo.title}
                    className="h-[520px] w-full max-w-[380px] rounded-2xl border-0 bg-white"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div
                  className={`mx-auto w-full ${
                    activeVideo.isShort
                      ? "aspect-[9/16] max-h-[540px] max-w-[360px]"
                      : "aspect-video"
                  }`}
                >
                  <iframe
                    src={activeVideo.embedUrl}
                    title={activeVideo.title}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            <div className="space-y-5 p-6">
              <AdBanner
                slotId="fabloryn-player-companion-01"
                variant="player-companion"
                dark
                onSponsorClick={() => {
                  setActiveVideo(null);
                  onOpenOrder("Screening Room Sponsor Placement");
                }}
              />

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeVideo.watchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#09090D] hover:bg-amber-50"
                >
                  <ExternalLink className="h-4 w-4" />
                  Watch on{" "}
                  {activeVideo.platform === "instagram"
                    ? "Instagram"
                    : "YouTube"}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeVideo.title;
                    setActiveVideo(null);
                    onOpenOrder(`Similar Story to: ${title}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-white/15 cursor-pointer"
                >
                  Commission Similar Film
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= ADD REEL / VIDEO MODAL ================= */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[32px] bg-white p-7 text-[#1D1D1F] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0071E3]">
                  Fabloryn Screening Room
                </p>
                <h3 className="mt-1 text-[23px] font-semibold tracking-[-0.025em]">
                  Add Any Instagram Reel or YouTube Video
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddVideo} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                  Instagram Reel or YouTube Link *
                </label>
                <input
                  type="url"
                  required
                  value={addForm.url}
                  onChange={(e) =>
                    setAddForm({ ...addForm, url: e.target.value })
                  }
                  placeholder="https://www.instagram.com/reel/... or https://www.youtube.com/shorts/..."
                  className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#0071E3]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                    Channel
                  </label>
                  <select
                    value={addForm.worldId}
                    onChange={(e) =>
                      setAddForm({
                        ...addForm,
                        worldId: e.target.value as
                          | "when-hearts-return"
                          | "baby-mini-world"
                          | "magical-laugh-world",
                      })
                    }
                    className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none"
                  >
                    <option value="when-hearts-return">
                      When Hearts Return
                    </option>
                    <option value="baby-mini-world">
                      Baby Mini World (Mini &amp; Bobo)
                    </option>
                    <option value="magical-laugh-world">
                      Magical Laugh World (Ali × Sara)
                    </option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                    Views Highlight (Optional)
                  </label>
                  <input
                    type="text"
                    value={addForm.viewsLabel}
                    onChange={(e) =>
                      setAddForm({ ...addForm, viewsLabel: e.target.value })
                    }
                    placeholder="e.g. 217K Views"
                    className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#0071E3]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12.5px] font-medium text-[#424245]">
                  Title
                </label>
                <input
                  type="text"
                  value={addForm.title}
                  onChange={(e) =>
                    setAddForm({ ...addForm, title: e.target.value })
                  }
                  placeholder="e.g. SIGN — Nobody wanted to sit next to him"
                  className="w-full rounded-2xl border border-black/10 bg-[#FBFBFD] px-4 py-3 text-[14px] outline-none focus:border-[#0071E3]"
                />
              </div>

              {addError && (
                <p className="text-[13px] font-medium text-red-600">
                  {addError}
                </p>
              )}
              {addSuccess && (
                <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700">
                  <Check className="h-4 w-4" />
                  {addSuccess}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#0071E3] py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-[#0077ED] cursor-pointer"
              >
                Add &amp; Play Now
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
