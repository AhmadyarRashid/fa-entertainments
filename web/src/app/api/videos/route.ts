import { NextResponse } from "next/server";

export interface LiveChannelVideo {
  id: string;
  platform: "youtube" | "instagram";
  videoId: string;
  worldId: "when-hearts-return" | "baby-mini-world";
  worldName: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  watchUrl: string;
  embedUrl: string;
  isShort: boolean;
  source: "live-rss" | "curated";
}

export interface LiveChannelBranding {
  worldId: "when-hearts-return" | "baby-mini-world";
  channelId: string | null;
  avatarUrl: string | null;
  bannerUrl: string | null;
  latestThumbnail: string | null;
}

const CHANNELS: {
  worldId: "when-hearts-return" | "baby-mini-world";
  worldName: string;
  handleUrl: string;
}[] = [
  {
    worldId: "when-hearts-return",
    worldName: "When Hearts Return",
    handleUrl: "https://www.youtube.com/@when_hearts_return",
  },
  {
    worldId: "baby-mini-world",
    worldName: "Baby Mini World",
    handleUrl: "https://www.youtube.com/@MiniWorld-journey",
  },
];

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function normalizeYoutubeImageUrl(url: string | null): string | null {
  if (!url) return null;
  const clean = url.replace(/\\u0026/g, "&").trim();
  if (clean.startsWith("//")) return `https:${clean}`;
  return clean;
}

async function resolveChannelMetadata(handleUrl: string): Promise<{
  channelId: string | null;
  avatarUrl: string | null;
  bannerUrl: string | null;
}> {
  try {
    const res = await fetch(handleUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return { channelId: null, avatarUrl: null, bannerUrl: null };
    const html = await res.text();

    // 1. Channel ID
    let channelId: string | null = null;
    const idPatterns = [
      /"channelId":"(UC[\w-]{22})"/,
      /"externalId":"(UC[\w-]{22})"/,
      /youtube\.com\/channel\/(UC[\w-]{22})/,
      /<meta itemprop="identifier" content="(UC[\w-]{22})"/,
    ];
    for (const pattern of idPatterns) {
      const match = html.match(pattern);
      if (match?.[1]) {
        channelId = match[1];
        break;
      }
    }

    // 2. Official YouTube Channel Logo / Avatar (900x900 via og:image or avatar JSON)
    let avatarUrl: string | null = null;
    const avatarPatterns = [
      /<meta property="og:image" content="([^"]+)"/,
      /<link rel="image_src" href="([^"]+)"/,
      /"avatar":\{"thumbnails":\[\{"url":"([^"]+)"/,
      /"avatarViewModel":\{[\s\S]*?"sources":\[\{"url":"([^"]+)"/,
    ];
    for (const pattern of avatarPatterns) {
      const match = html.match(pattern);
      if (match?.[1] && match[1].includes("googleusercontent.com")) {
        avatarUrl = normalizeYoutubeImageUrl(match[1]);
        break;
      }
    }

    // 3. Official YouTube Channel Banner
    let bannerUrl: string | null = null;
    const bannerBlock =
      html.match(/"imageBannerViewModel":\{"image":\{"sources":\[([\s\S]*?)\]\}/)?.[1] ||
      html.match(/"banner":\{"thumbnails":\[([\s\S]*?)\]\}/)?.[1];
    if (bannerBlock) {
      const urls = [...bannerBlock.matchAll(/"url":"([^"]+)"/g)].map(
        (m) => m[1]
      );
      if (urls.length > 0) {
        // Pick the highest-resolution source (last entry)
        bannerUrl = normalizeYoutubeImageUrl(urls[urls.length - 1]);
      }
    }

    return { channelId, avatarUrl, bannerUrl };
  } catch {
    return { channelId: null, avatarUrl: null, bannerUrl: null };
  }
}

async function fetchChannelRssVideos(
  channelId: string,
  worldId: "when-hearts-return" | "baby-mini-world",
  worldName: string
): Promise<LiveChannelVideo[]> {
  try {
    const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    const res = await fetch(rssUrl, { next: { revalidate: 1800 } });
    if (!res.ok) return [];
    const xml = await res.text();

    const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
    const videos: LiveChannelVideo[] = [];
    let match: RegExpExecArray | null;

    while ((match = entryRegex.exec(xml)) !== null) {
      const entry = match[1];
      const videoId = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const titleRaw = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "";
      const publishedAt =
        entry.match(/<published>([^<]+)<\/published>/)?.[1] || "";
      const descRaw =
        entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ||
        "";
      const linkHref =
        entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1] || "";

      if (!videoId) continue;

      const isShort =
        linkHref.includes("/shorts/") ||
        titleRaw.toLowerCase().includes("#shorts");

      videos.push({
        id: `yt-${videoId}`,
        platform: "youtube",
        videoId,
        worldId,
        worldName,
        title: decodeXmlEntities(titleRaw.trim()),
        description: decodeXmlEntities(descRaw.trim()).slice(0, 240),
        publishedAt,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        watchUrl: linkHref || `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`,
        isShort,
        source: "live-rss",
      });
    }

    return videos;
  } catch {
    return [];
  }
}

export async function GET() {
  const channelResults = await Promise.all(
    CHANNELS.map(async (channel) => {
      const meta = await resolveChannelMetadata(channel.handleUrl);
      const videos = meta.channelId
        ? await fetchChannelRssVideos(
            meta.channelId,
            channel.worldId,
            channel.worldName
          )
        : [];

      const branding: LiveChannelBranding = {
        worldId: channel.worldId,
        channelId: meta.channelId,
        avatarUrl: meta.avatarUrl,
        bannerUrl: meta.bannerUrl,
        latestThumbnail: videos[0]?.thumbnail || null,
      };

      return { branding, videos };
    })
  );

  const videos = channelResults
    .flatMap((r) => r.videos)
    .sort(
      (a, b) =>
        new Date(b.publishedAt || 0).getTime() -
        new Date(a.publishedAt || 0).getTime()
    );

  const channels: Record<string, LiveChannelBranding> = {};
  for (const r of channelResults) {
    channels[r.branding.worldId] = r.branding;
  }

  return NextResponse.json({
    ok: true,
    liveSynced: videos.length > 0,
    count: videos.length,
    channels,
    videos,
  });
}
