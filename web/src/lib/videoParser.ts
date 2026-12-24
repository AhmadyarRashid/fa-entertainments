export interface ParsedMediaUrl {
  platform: "youtube" | "instagram";
  mediaId: string;
  embedUrl: string;
  thumbnail: string;
  watchUrl: string;
  isShort: boolean;
}

/**
 * Parses YouTube watch, youtu.be, YouTube Shorts, and Instagram Reel/Post URLs
 * into clean embeddable player URLs for instant preview on Fabloryn Studios.
 */
export function parseVideoUrl(rawUrl: string): ParsedMediaUrl | null {
  const url = rawUrl.trim();
  if (!url) return null;

  // YouTube Shorts: youtube.com/shorts/<ID>
  const ytShorts = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (ytShorts?.[1]) {
    const id = ytShorts[1];
    return {
      platform: "youtube",
      mediaId: id,
      embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      watchUrl: `https://www.youtube.com/shorts/${id}`,
      isShort: true,
    };
  }

  // Standard YouTube: youtube.com/watch?v=<ID> or youtu.be/<ID> or embed/<ID>
  const ytStandard = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytStandard?.[1]) {
    const id = ytStandard[1];
    return {
      platform: "youtube",
      mediaId: id,
      embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      watchUrl: `https://www.youtube.com/watch?v=${id}`,
      isShort: false,
    };
  }

  // Instagram Reels or Posts: instagram.com/reel/<CODE>/ or instagram.com/p/<CODE>/
  const igMatch = url.match(/instagram\.com\/(reel|reels|p)\/([a-zA-Z0-9_-]+)/);
  if (igMatch?.[2]) {
    const kind = igMatch[1] === "p" ? "p" : "reel";
    const code = igMatch[2];
    return {
      platform: "instagram",
      mediaId: code,
      embedUrl: `https://www.instagram.com/${kind}/${code}/embed/`,
      thumbnail: "/images/when-hearts-return.jpg",
      watchUrl: `https://www.instagram.com/${kind}/${code}/`,
      isShort: true,
    };
  }

  return null;
}
