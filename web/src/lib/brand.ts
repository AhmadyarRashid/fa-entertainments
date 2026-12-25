export interface StudioWorld {
  id: "when-hearts-return" | "baby-mini-world" | "magical-laugh-world";
  name: string;
  tagline: string;
  category: string;
  description: string;
  image: string;
  badgeColor: string;
  instagramUrl: string;
  instagramHandle: string;
  youtubeUrl?: string;
  youtubeHandle?: string;
  viralHighlight: string;
  featuredTitles: string[];
}

export interface ViralReelPoster {
  id: string;
  title: string;
  hook: string;
  views: string;
  poster: string;
  handle: string;
  instagramUrl: string;
}

export interface VideoCatalogItem {
  id: string;
  platform: "youtube" | "instagram";
  videoId: string;
  worldId: "when-hearts-return" | "baby-mini-world" | "magical-laugh-world";
  worldName: string;
  title: string;
  series: string;
  viewsLabel?: string;
  thumbnail: string;
  summary: string;
  watchUrl: string;
  embedUrl: string;
  isShort?: boolean;
  publishedAt?: string;
  source: "live-rss" | "custom";
}

export interface ServicePackage {
  id: string;
  audience: "b2c" | "b2b";
  badge?: string;
  name: string;
  subtitle: string;
  priceUsd: number;
  pricePkr: number;
  turnaround: string;
  features: string[];
  highlighted?: boolean;
}

export interface DigitalProduct {
  id: string;
  world: string;
  title: string;
  format: string;
  priceUsd: number;
  pricePkr: number;
  isFree?: boolean;
  description: string;
  accent: string;
}

export interface MobileAppSpec {
  id: "miniworld-kids" | "hearts-daily" | "story-creator";
  name: string;
  subtitle: string;
  worldBadge: string;
  accentFrom: string;
  accentTo: string;
  description: string;
  highlights: string[];
  previewTitle: string;
  previewStatus: string;
  previewCards: { title: string; meta: string; pill: string }[];
}

export const BRAND = {
  name: "Fabloryn Studios",
  shortName: "Fabloryn",
  parentCompany: "FA Entertainments",
  tagline: "Stories that stay. Worlds that wonder.",
  subTagline:
    "Home of When Hearts Return, Baby Mini World (Mini & Bobo), and Magical Laugh World (Ali × Sara)—original animated stories, couple comedy, kids learning, and bespoke brand cinema watched by over 860K+ viewers.",
  email: "partnerships@fabloryn.com",
  location: "Streaming Globally",
  paymentNote:
    "Secure Worldwide Cards, Apple Pay & Direct Bank Transfers Accepted",
};

// Real Viral Instagram Reels directly from @when_hearts_return screenshots
export const VIRAL_INSTAGRAM_POSTERS: ViralReelPoster[] = [
  {
    id: "reel-sign",
    title: "SIGN",
    hook: "Nobody wanted to sit next to him...",
    views: "217K Views",
    poster: "/images/reels/sign.jpg",
    handle: "@when_hearts_return",
    instagramUrl: "https://www.instagram.com/reel/DgsO4Vhz8JG/",
  },
  {
    id: "reel-leftovers",
    title: "LEFTOVERS",
    hook: "They called her a thief...",
    views: "169K Views",
    poster: "/images/reels/leftovers.jpg",
    handle: "@when_hearts_return",
    instagramUrl: "https://www.instagram.com/reel/DgnQ9VkTYsB/",
  },
  {
    id: "reel-cleaner",
    title: "THE CLEANER",
    hook: "They didn't know who she was...",
    views: "148K Views",
    poster: "/images/reels/the-cleaner.jpg",
    handle: "@when_hearts_return",
    instagramUrl: "https://www.instagram.com/reel/Dg5QgfTBFuw/",
  },
  {
    id: "reel-second-opinion",
    title: "SECOND OPINION",
    hook: "He refused to let her touch him...",
    views: "138K Views",
    poster: "/images/reels/second-opinion.jpg",
    handle: "@when_hearts_return",
    instagramUrl: "https://www.instagram.com/reel/DgZ-hSnTto1/",
  },
  {
    id: "reel-cashier",
    title: "THE CASHIER",
    hook: "I caught him stealing...",
    views: "43.1K Views",
    poster: "/images/reels/the-cashier.jpg",
    handle: "@when_hearts_return",
    instagramUrl: "https://www.instagram.com/reel/DgSQueaTvbZ/",
  },
  {
    id: "reel-turbulence",
    title: "TURBULENCE",
    hook: "He didn't even flinch...",
    views: "36K Views",
    poster: "/images/reels/turbulence.jpg",
    handle: "@when_hearts_return",
    instagramUrl: "https://www.instagram.com/reel/DgNPts2zeRM/",
  },
];

// Real 3D Couple Comedy Posters extracted from @magicallaughworld (Ali × Sara)
export const MAGICAL_LAUGH_POSTERS: ViralReelPoster[] = [
  {
    id: "mlw-park-walk",
    title: "ICE CREAM DATE",
    hook: "Ali × Sara sunny stroll...",
    views: "18.7K Views",
    poster: "/images/magicallaugh/park-walk.jpg",
    handle: "@magicallaughworld",
    instagramUrl: "https://www.instagram.com/p/DgXRjwlhZBA/",
  },
  {
    id: "mlw-germs-attack",
    title: "GERMS ATTACK!",
    hook: "Kitchen clean-up comedy...",
    views: "7.3K Views",
    poster: "/images/magicallaugh/germs-attack.jpg",
    handle: "@magicallaughworld",
    instagramUrl: "https://www.instagram.com/p/DgNSbIPhjDe/",
  },
  {
    id: "mlw-nothing-to-wear",
    title: "NOTHING TO WEAR?!",
    hook: "Full closet, zero outfits...",
    views: "5.6K Views",
    poster: "/images/magicallaugh/nothing-to-wear.jpg",
    handle: "@magicallaughworld",
    instagramUrl: "https://www.instagram.com/p/DgSFFRqhMbD/",
  },
  {
    id: "mlw-road-trip",
    title: "ROAD TRIP!",
    hook: "Ali & Sara hit the highway...",
    views: "4.3K Views",
    poster: "/images/magicallaugh/road-trip.jpg",
    handle: "@magicallaughworld",
    instagramUrl: "https://www.instagram.com/p/DgKps_zhUZm/",
  },
  {
    id: "mlw-never-eat-first",
    title: "NEVER EAT FIRST!",
    hook: "Relatable couple moment...",
    views: "2.9K Views",
    poster: "/images/magicallaugh/never-eat-first.jpg",
    handle: "@magicallaughworld",
    instagramUrl: "https://www.instagram.com/p/DfoL54FBWWq/",
  },
  {
    id: "mlw-winter-love",
    title: "WINTER LOVE",
    hook: "Cozy flowers & smiles...",
    views: "2.6K Views",
    poster: "/images/magicallaugh/winter-love.jpg",
    handle: "@magicallaughworld",
    instagramUrl: "https://www.instagram.com/p/DfrItq6Bvd-/",
  },
];

export const STUDIO_WORLDS: StudioWorld[] = [
  {
    id: "when-hearts-return",
    name: "When Hearts Return",
    tagline: "Values-driven emotional cinema in 60 seconds.",
    category: "Emotional Short Films",
    description:
      "Heart-touching 3D stories about family, kindness, unseen sacrifice, and empathy—with viral hits like SIGN (217K), LEFTOVERS (169K), and THE CLEANER (148K).",
    image: "/images/reels/sign.jpg",
    badgeColor: "bg-amber-500/12 text-amber-800 border-amber-500/20",
    instagramUrl: "https://www.instagram.com/when_hearts_return/",
    instagramHandle: "@when_hearts_return",
    youtubeUrl: "https://www.youtube.com/@when_hearts_return",
    youtubeHandle: "@when_hearts_return",
    viralHighlight: "810K+ Viral Reel Views",
    featuredTitles: ["SIGN • 217K", "LEFTOVERS • 169K", "THE CLEANER • 148K"],
  },
  {
    id: "baby-mini-world",
    name: "Baby Mini World",
    tagline: "Joyful early learning with Mini & Bobo.",
    category: "Kids 3D Learning & Animation",
    description:
      "Bright, gentle 3D adventures starring Mini and Bobo—teaching toddlers good daily habits, ABC phonics, colors, shapes, and animals on YouTube and Instagram.",
    image: "/images/baby-mini-world.jpg",
    badgeColor: "bg-sky-500/12 text-sky-800 border-sky-500/20",
    instagramUrl: "https://www.instagram.com/babyminiworld1/",
    instagramHandle: "@babyminiworld1",
    youtubeUrl: "https://www.youtube.com/@MiniWorld-journey",
    youtubeHandle: "@MiniWorld-journey",
    viralHighlight: "Mini & Bobo Series",
    featuredTitles: ["Good Habits", "Alphabet A–Z", "Shapes & Colors"],
  },
  {
    id: "magical-laugh-world",
    name: "Magical Laugh World",
    tagline: "Ali × Sara — Relatable 3D couple comedy.",
    category: "3D Animated Couple Comedy",
    description:
      "Playful, warm 3D couple comedy starring Ali & Sara—everyday relationship humor, road trips, cozy winter romance, and viral relatable moments across 42+ Reels.",
    image: "/images/magicallaugh/logo.jpg",
    badgeColor: "bg-pink-500/12 text-pink-800 border-pink-500/20",
    instagramUrl: "https://www.instagram.com/magicallaughworld/",
    instagramHandle: "@magicallaughworld",
    viralHighlight: "18.7K Top Reel • 42+ Reels",
    featuredTitles: ["Ice Cream Date • 18.7K", "GERMS ATTACK!", "ROAD TRIP!"],
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "b2c-tribute",
    audience: "b2c",
    badge: "Most Gifted",
    name: "Family Tribute Short",
    subtitle: "Turn a cherished memory into a 60s animated gift film",
    priceUsd: 49,
    pricePkr: 13500,
    turnaround: "3–4 Days",
    highlighted: true,
    features: [
      "Custom 45–60s animated story in our signature cinema style",
      "Heartfelt script crafted from your personal family moments",
      "Warm narration + original ambient sound design",
      "Vertical & Widescreen HD downloads ready for WhatsApp & TV",
    ],
  },
  {
    id: "b2c-storybook",
    audience: "b2c",
    name: "Mini & Bobo Custom Book",
    subtitle: "Your child joins Mini & Bobo in a custom learning book",
    priceUsd: 29,
    pricePkr: 7900,
    turnaround: "48 Hours",
    features: [
      "12-page illustrated digital storybook (print-ready)",
      "Your child's name woven into a Good Habits or ABC adventure",
      "Bonus 5 matching Mini & Bobo printable coloring sheets",
      "Personal dedication page for birthdays, Eid, or bedtime",
    ],
  },
  {
    id: "b2c-family-cinema",
    audience: "b2c",
    name: "Heirloom Mini Film",
    subtitle: "Extended 2–3 minute cinematic family story",
    priceUsd: 99,
    pricePkr: 27500,
    turnaround: "5–7 Days",
    features: [
      "Full 2–3 minute multi-scene narrative film",
      "Consistent custom characters across every scene",
      "English, Urdu, or Arabic subtitles included",
      "Original cinema score + priority delivery",
    ],
  },
  {
    id: "b2b-mini-ad",
    audience: "b2b",
    badge: "Viral Ad Format",
    name: "Miniature Product Reel",
    subtitle: "Scroll-stopping 3D miniature commercial for your product",
    priceUsd: 350,
    pricePkr: 95000,
    turnaround: "4–5 Days",
    highlighted: true,
    features: [
      "30–45s custom 3D miniature scene built around your product",
      "Crafted for Instagram Reels, YouTube Shorts & TikTok",
      "3 opening hook variations to maximize conversions",
      "Full commercial rights + optional Fabloryn channel feature",
    ],
  },
  {
    id: "b2b-story-campaign",
    audience: "b2b",
    name: "Emotional Brand / NGO Film",
    subtitle: "Values-driven storytelling for charities & lifestyle brands",
    priceUsd: 650,
    pricePkr: 180000,
    turnaround: "6–8 Days",
    features: [
      "60–90s emotional film crafted in When Hearts Return style",
      "Full storyboard preview before production begins",
      "Bilingual captions (English + Urdu / Arabic)",
      "Campaign spotlight across @when_hearts_return",
    ],
  },
  {
    id: "b2b-retainer",
    audience: "b2b",
    name: "Monthly Studio Partner",
    subtitle: "4 bespoke reels/month + ongoing brand placement",
    priceUsd: 1200,
    pricePkr: 330000,
    turnaround: "Weekly Drops",
    features: [
      "4 custom brand reels or sponsored story features per month",
      "Featured spotlight inside Fabloryn's Screening Room",
      "Audience reach report after every release",
      "Early partner access inside our upcoming mobile apps",
    ],
  },
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: "prod-free-coloring",
    world: "Baby Mini World",
    title: "Mini & Bobo Coloring Sheets (Colored + Outline)",
    format: "Free Printable",
    priceUsd: 0,
    pricePkr: 0,
    isFree: true,
    description:
      "Download crisp black-and-white coloring pages with colored guides so children can learn and color at home.",
    accent: "from-sky-500/15 to-emerald-500/15",
  },
  {
    id: "prod-coloring-book",
    world: "Baby Mini World",
    title: "Counting 1–10 Dot-to-Dot & Tracing Pack",
    format: "Free Printable",
    priceUsd: 0,
    pricePkr: 0,
    isFree: true,
    description:
      "Join-the-dots counting puzzles paired with dotted 1–10 number writing sheets for preschoolers.",
    accent: "from-blue-500/15 to-cyan-500/15",
  },
  {
    id: "prod-reflection-ebook",
    world: "When Hearts Return",
    title: "Daily Status Cards & Story Reflections",
    format: "Free HD Status",
    priceUsd: 0,
    pricePkr: 0,
    isFree: true,
    description:
      "Save high-resolution vertical quote cards from SIGN, LEFTOVERS & THE CLEANER to share on WhatsApp & Instagram.",
    accent: "from-amber-500/15 to-orange-500/15",
  },
];

export const MOBILE_APPS: MobileAppSpec[] = [
  {
    id: "miniworld-kids",
    name: "Mini & Bobo Kids",
    subtitle: "Kid-Safe Preschool Learning & Bedtime App",
    worldBadge: "Baby Mini World • Coming Soon",
    accentFrom: "#0071E3",
    accentTo: "#30B0C7",
    description:
      "Calm, 100% ad-free early learning starring Mini & Bobo—Good Habits, Alphabet A–Z, Shapes, Colors, offline travel downloads, and interactive coloring.",
    highlights: [
      "Zero YouTube distractions or random ads",
      "Good Habits, ABC Phonics, Shapes & Colors",
      "Offline episode downloads for travel",
      "Coloring studio + bedtime sleep timer",
    ],
    previewTitle: "Learn with Mini & Bobo",
    previewStatus: "Kid-Safe • Ad-Free Mode",
    previewCards: [
      { title: "Good Habits Episode", meta: "Daily Routines • 4 min", pill: "Play" },
      { title: "ABC Animal Phonics", meta: "A to Z Interactive", pill: "Learn" },
      { title: "Shapes & Colors Draw", meta: "Coloring Studio", pill: "Draw" },
    ],
  },
  {
    id: "hearts-daily",
    name: "Hearts Daily",
    subtitle: "60-Second Stories & Gratitude Journal",
    worldBadge: "When Hearts Return • Coming Soon",
    accentFrom: "#E87A3E",
    accentTo: "#F59E0B",
    description:
      "One curated 60-second emotional story every day—like SIGN, LEFTOVERS, or THE CLEANER—paired with a quiet gratitude journal and 1-tap shareable quote cards.",
    highlights: [
      "One hand-crafted 60-second story each day",
      "Private 1-minute family gratitude journal",
      "1-tap quote cards for WhatsApp & Instagram",
      "Submit your story & vote on next episodes",
    ],
    previewTitle: "Today's Reflection",
    previewStatus: "Day 14 Streak • When Hearts Return",
    previewCards: [
      { title: "SIGN • 217K Views", meta: "Featured Short Film", pill: "Watch" },
      { title: "LEFTOVERS • 169K", meta: "Empathy Reflection", pill: "Read" },
      { title: "Share Quote Card", meta: "WhatsApp & IG Ready", pill: "Export" },
    ],
  },
  {
    id: "story-creator",
    name: "Fabloryn StoryMaker",
    subtitle: "Star in Your Own Story & Greeting Reel",
    worldBadge: "Fabloryn Originals • Coming Soon",
    accentFrom: "#6366F1",
    accentTo: "#EC4899",
    description:
      "Enter your child's name or a cherished family memory to create a personalized Mini & Bobo storybook or an animated Eid and birthday greeting card.",
    highlights: [
      "Personalized 5-page kids books in minutes",
      "Animated Eid, birthday & anniversary cards",
      "Signature Fabloryn 3D visual styles",
      "Instant HD download & easy family sharing",
    ],
    previewTitle: "Create a Story",
    previewStatus: "Personal Story Studio",
    previewCards: [
      { title: "Ayaan Meets Mini & Bobo", meta: "5-Page Custom Book", pill: "Open" },
      { title: "Eid Family Card", meta: "Animated 15s Reel", pill: "Create" },
      { title: "Print-Ready Book", meta: "Gift Quality Export", pill: "Save" },
    ],
  },
];
