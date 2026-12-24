// Deterministic 1,020-activity curriculum generator for EVERY preschool section!
// 10 themed worlds x 102 unique progressive activities = 1,020 activities per section (4,080+ total).

export const TOTAL_ACTIVITIES_PER_SECTION = 1020;
export const LEVELS_PER_WORLD = 102;

export interface LearningWorld {
  id: number;
  name: string;
  emoji: string;
  accent: string;
  softBg: string;
  startLevel: number;
  endLevel: number;
}

export const COLORING_WORLDS: LearningWorld[] = [
  { id: 1, name: "Sunny Space", emoji: "🚀", accent: "#0071E3", softBg: "#EFF6FF", startLevel: 1, endLevel: 102 },
  { id: 2, name: "Apple Orchard", emoji: "🌳", accent: "#22C55E", softBg: "#F0FDF4", startLevel: 103, endLevel: 204 },
  { id: 3, name: "Shape Kingdom", emoji: "🏰", accent: "#EC4899", softBg: "#FDF2F8", startLevel: 205, endLevel: 306 },
  { id: 4, name: "Ocean Friends", emoji: "🐠", accent: "#0EA5E9", softBg: "#F0F9FF", startLevel: 307, endLevel: 408 },
  { id: 5, name: "Happy Vehicles", emoji: "🚂", accent: "#F59E0B", softBg: "#FFFBEB", startLevel: 409, endLevel: 510 },
  { id: 6, name: "Garden Butterflies", emoji: "🦋", accent: "#A855F7", softBg: "#FAF5FF", startLevel: 511, endLevel: 612 },
  { id: 7, name: "Cozy Homes", emoji: "🏡", accent: "#E87A3E", softBg: "#FFF7ED", startLevel: 613, endLevel: 714 },
  { id: 8, name: "Robot Workshop", emoji: "🤖", accent: "#6366F1", softBg: "#EEF2FF", startLevel: 715, endLevel: 816 },
  { id: 9, name: "Rainbow Sky", emoji: "🌈", accent: "#14B8A6", softBg: "#F0FDFA", startLevel: 817, endLevel: 918 },
  { id: 10, name: "Party Treats", emoji: "🧁", accent: "#F43F5E", softBg: "#FFF1F2", startLevel: 919, endLevel: 1020 },
];

export type ColoringTemplate =
  | "rocket"
  | "tree"
  | "castle"
  | "fish"
  | "train"
  | "butterfly"
  | "house"
  | "robot"
  | "rainbow"
  | "cupcake"
  | "sailboat"
  | "car"
  | "cat"
  | "flower"
  | "balloon"
  | "icecream"
  | "ladybug"
  | "umbrella"
  | "owl"
  | "sunnyhills"
  | "whale"
  | "crown"
  | "duck"
  | "cake";

// 24 completely different kid-friendly pictures so EVERY single level on a 24-level page is unique!
export const ALL_COLORING_TEMPLATES: ColoringTemplate[] = [
  "rocket",
  "tree",
  "castle",
  "fish",
  "train",
  "butterfly",
  "house",
  "robot",
  "rainbow",
  "cupcake",
  "sailboat",
  "car",
  "cat",
  "flower",
  "balloon",
  "icecream",
  "ladybug",
  "umbrella",
  "owl",
  "sunnyhills",
  "whale",
  "crown",
  "duck",
  "cake",
];

// Exact unique region IDs for each template (ZERO shared keys -> painting 1 spot NEVER auto-fills another!)
const TEMPLATE_REGIONS: Record<
  ColoringTemplate,
  { name: string; regions: string[] }
> = {
  rocket: { name: "Star Rocket", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  tree: { name: "Apple Tree", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  castle: { name: "Shape Castle", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  fish: { name: "Ocean Fish", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  train: { name: "Choo-Choo Train", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  butterfly: { name: "Garden Butterfly", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  house: { name: "Cozy Home", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  robot: { name: "Friendly Robot", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  rainbow: { name: "Rainbow Sky", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  cupcake: { name: "Party Cupcake", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  sailboat: { name: "Little Sailboat", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  car: { name: "Sunny Car", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  cat: { name: "Cute Kitty", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  flower: { name: "Smiling Flower", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  balloon: { name: "Hot Air Balloon", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  icecream: { name: "Sweet Ice Cream", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  ladybug: { name: "Happy Ladybug", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  umbrella: { name: "Cozy Umbrella", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  owl: { name: "Wise Little Owl", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
  sunnyhills: { name: "Sunny Meadow", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  whale: { name: "Happy Whale", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  crown: { name: "Magic Crown", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  duck: { name: "Little Duckling", regions: ["sky", "r1", "r2", "r3", "r4", "r5"] },
  cake: { name: "Birthday Cake", regions: ["sky", "r1", "r2", "r3", "r4", "r5", "r6"] },
};

const COLOR_PALETTES = [
  { name: "Sunny Joy", sky: "#E0F2FE", colors: ["#F87171", "#FBBF24", "#38BDF8", "#4ADE80", "#FB923C", "#A78BFA"] },
  { name: "Berry Sweet", sky: "#FCE7F3", colors: ["#F472B6", "#A78BFA", "#FBBF24", "#34D399", "#38BDF8", "#FB7185"] },
  { name: "Ocean Breeze", sky: "#DBEAFE", colors: ["#38BDF8", "#34D399", "#FBBF24", "#FB923C", "#818CF8", "#F472B6"] },
  { name: "Golden Meadow", sky: "#FEF9C3", colors: ["#FB923C", "#4ADE80", "#60A5FA", "#F87171", "#A78BFA", "#2DD4BF"] },
  { name: "Dreamy Lavender", sky: "#EDE9FE", colors: ["#A78BFA", "#F472B6", "#38BDF8", "#FBBF24", "#4ADE80", "#FB923C"] },
  { name: "Mint Sorbet", sky: "#ECFDF5", colors: ["#2DD4BF", "#FBBF24", "#FB7185", "#60A5FA", "#A78BFA", "#FB923C"] },
];

const COLORING_ADJECTIVES = [
  "Happy", "Sunny", "Magical", "Sparkly", "Cozy", "Friendly", "Rainbow", "Bouncy",
  "Cheerful", "Little", "Bright", "Playful", "Starry", "Smiling", "Wonder", "Jolly",
];

const COLORING_HEROES = ["Mini's", "Bobo's", "Mini & Bobo's"];

export interface ColoringActivity {
  level: number;
  world: LearningWorld;
  template: ColoringTemplate;
  title: string;
  paletteName: string;
  challengeTip: string;
  regionKeys: string[];
  coloredDefaults: Record<string, string>;
}

export function getColoringActivity(level: number): ColoringActivity {
  const safeLevel = Math.max(1, Math.min(TOTAL_ACTIVITIES_PER_SECTION, level));
  const worldIdx = Math.floor((safeLevel - 1) / LEVELS_PER_WORLD);
  const world = COLORING_WORLDS[worldIdx] || COLORING_WORLDS[0];

  // Rotate through all 24 COMPLETELY DIFFERENT templates sequentially!
  const template =
    ALL_COLORING_TEMPLATES[(safeLevel - 1) % ALL_COLORING_TEMPLATES.length];
  const meta = TEMPLATE_REGIONS[template];
  const palette =
    COLOR_PALETTES[
      (Math.floor((safeLevel - 1) / ALL_COLORING_TEMPLATES.length) +
        safeLevel) %
        COLOR_PALETTES.length
    ];

  const adj = COLORING_ADJECTIVES[(safeLevel * 3) % COLORING_ADJECTIVES.length];
  const hero = COLORING_HEROES[safeLevel % COLORING_HEROES.length];

  const coloredDefaults: Record<string, string> = {};
  meta.regions.forEach((key, idx) => {
    if (key === "sky") {
      coloredDefaults[key] = palette.sky;
    } else {
      coloredDefaults[key] =
        palette.colors[(idx - 1 + safeLevel) % palette.colors.length];
    }
  });

  return {
    level: safeLevel,
    world,
    template,
    title: `${hero} ${adj} ${meta.name}`,
    paletteName: palette.name,
    challengeTip: `Match every part to the Colored Guide to finish Level ${safeLevel} and unlock Level ${safeLevel + 1}!`,
    regionKeys: meta.regions,
    coloredDefaults,
  };
}

// ================= SECTION 2: 1,020 COUNTING, DOT-TO-DOT & WRITING ACTIVITIES =================

export const DOT_WORLDS: LearningWorld[] = [
  { id: 1, name: "Count 1 to 5", emoji: "1️⃣", accent: "#0071E3", softBg: "#EFF6FF", startLevel: 1, endLevel: 102 },
  { id: 2, name: "Count 1 to 8", emoji: "🔢", accent: "#22C55E", softBg: "#F0FDF4", startLevel: 103, endLevel: 204 },
  { id: 3, name: "Count 1 to 10", emoji: "⭐", accent: "#F59E0B", softBg: "#FFFBEB", startLevel: 205, endLevel: 306 },
  { id: 4, name: "Count 1 to 12", emoji: "🏡", accent: "#E87A3E", softBg: "#FFF7ED", startLevel: 307, endLevel: 408 },
  { id: 5, name: "Count 1 to 15", emoji: "⛵", accent: "#0EA5E9", softBg: "#F0F9FF", startLevel: 409, endLevel: 510 },
  { id: 6, name: "Count by 2s", emoji: "🦋", accent: "#A855F7", softBg: "#FAF5FF", startLevel: 511, endLevel: 612 },
  { id: 7, name: "Letters A–J", emoji: "🔤", accent: "#EC4899", softBg: "#FDF2F8", startLevel: 613, endLevel: 714 },
  { id: 8, name: "Letters K–T", emoji: "✏️", accent: "#6366F1", softBg: "#EEF2FF", startLevel: 715, endLevel: 816 },
  { id: 9, name: "Letters U–Z", emoji: "🎓", accent: "#14B8A6", softBg: "#F0FDFA", startLevel: 817, endLevel: 918 },
  { id: 10, name: "Master Count 1–20", emoji: "👑", accent: "#F43F5E", softBg: "#FFF1F2", startLevel: 919, endLevel: 1020 },
];

interface DotShapeBase {
  name: string;
  emoji: string;
  points: [number, number][];
}

const DOT_SHAPE_LIBRARY: DotShapeBase[] = [
  {
    name: "Shining Star",
    emoji: "⭐",
    points: [[50, 12], [61, 36], [88, 39], [68, 57], [74, 84], [50, 70], [26, 84], [32, 57], [12, 39], [39, 36]],
  },
  {
    name: "Cozy House",
    emoji: "🏡",
    points: [[22, 82], [22, 46], [14, 46], [50, 15], [86, 46], [78, 46], [78, 82], [58, 82], [58, 58], [42, 58]],
  },
  {
    name: "Little Sailboat",
    emoji: "⛵",
    points: [[16, 66], [84, 66], [72, 84], [28, 84], [16, 66], [48, 66], [48, 16], [78, 56], [48, 56], [24, 56]],
  },
  {
    name: "Happy Heart",
    emoji: "❤️",
    points: [[50, 84], [24, 62], [14, 40], [24, 22], [40, 22], [50, 34], [60, 22], [76, 22], [86, 40], [76, 62]],
  },
  {
    name: "Magic Crown",
    emoji: "👑",
    points: [[18, 76], [14, 34], [34, 52], [50, 22], [66, 52], [86, 34], [82, 76], [64, 76], [50, 76], [34, 76]],
  },
  {
    name: "Space Rocket",
    emoji: "🚀",
    points: [[50, 12], [66, 32], [68, 68], [82, 80], [62, 78], [50, 88], [38, 78], [18, 80], [32, 68], [34, 32]],
  },
  {
    name: "Friendly Fish",
    emoji: "🐠",
    points: [[16, 50], [32, 30], [56, 26], [74, 40], [88, 26], [84, 50], [88, 74], [74, 60], [56, 74], [32, 70]],
  },
  {
    name: "Pine Tree",
    emoji: "🌲",
    points: [[50, 12], [72, 38], [60, 38], [78, 62], [62, 62], [62, 86], [38, 86], [38, 62], [22, 62], [40, 38]],
  },
  {
    name: "Sparkling Diamond",
    emoji: "💎",
    points: [[30, 20], [70, 20], [88, 42], [70, 64], [50, 86], [30, 64], [12, 42], [30, 42], [50, 42], [70, 42]],
  },
  {
    name: "Cute Kite",
    emoji: "🪁",
    points: [[50, 14], [76, 42], [50, 72], [24, 42], [50, 14], [50, 42], [56, 80], [44, 86], [56, 92], [50, 72]],
  },
];

export interface DotActivity {
  level: number;
  world: LearningWorld;
  name: string;
  emoji: string;
  modeLabel: string;
  dots: { n: number; label: string; x: number; y: number }[];
  traceItems: string[];
}

function interpolatePoints(
  base: [number, number][],
  targetCount: number
): [number, number][] {
  if (targetCount <= base.length) {
    // Pick evenly spaced points around the silhouette
    const out: [number, number][] = [];
    for (let i = 0; i < targetCount; i++) {
      const idx = Math.floor((i * base.length) / targetCount);
      out.push(base[idx]);
    }
    return out;
  }
  // Subdivide segments to reach 12, 15, or 20 points cleanly
  const out: [number, number][] = [];
  const total = base.length;
  for (let i = 0; i < targetCount; i++) {
    const t = (i / targetCount) * total;
    const i0 = Math.floor(t) % total;
    const i1 = (i0 + 1) % total;
    const frac = t - Math.floor(t);
    const x = Math.round(base[i0][0] + (base[i1][0] - base[i0][0]) * frac);
    const y = Math.round(base[i0][1] + (base[i1][1] - base[i0][1]) * frac);
    out.push([x, y]);
  }
  return out;
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function getDotActivity(level: number): DotActivity {
  const safeLevel = Math.max(1, Math.min(TOTAL_ACTIVITIES_PER_SECTION, level));
  const worldIdx = Math.floor((safeLevel - 1) / LEVELS_PER_WORLD);
  const world = DOT_WORLDS[worldIdx] || DOT_WORLDS[0];
  const shape = DOT_SHAPE_LIBRARY[(safeLevel - 1) % DOT_SHAPE_LIBRARY.length];

  let dotCount = 10;
  let labels: string[] = [];
  let modeLabel = "Count 1 to 10";
  let traceItems: string[] = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

  if (worldIdx === 0) {
    dotCount = 5;
    labels = ["1", "2", "3", "4", "5"];
    modeLabel = "Toddler Count 1 to 5";
    traceItems = ["1", "2", "3", "4", "5"];
  } else if (worldIdx === 1) {
    dotCount = 8;
    labels = Array.from({ length: 8 }, (_, i) => String(i + 1));
    modeLabel = "Count 1 to 8";
    traceItems = labels;
  } else if (worldIdx === 2) {
    dotCount = 10;
    labels = Array.from({ length: 10 }, (_, i) => String(i + 1));
    modeLabel = "Count 1 to 10";
    traceItems = labels;
  } else if (worldIdx === 3) {
    dotCount = 12;
    labels = Array.from({ length: 12 }, (_, i) => String(i + 1));
    modeLabel = "Count 1 to 12";
    traceItems = labels.slice(0, 10);
  } else if (worldIdx === 4) {
    dotCount = 15;
    labels = Array.from({ length: 15 }, (_, i) => String(i + 1));
    modeLabel = "Count 1 to 15";
    traceItems = labels.slice(0, 10);
  } else if (worldIdx === 5) {
    dotCount = 10;
    labels = Array.from({ length: 10 }, (_, i) => String((i + 1) * 2));
    modeLabel = "Skip Count by 2s (2–20)";
    traceItems = labels;
  } else if (worldIdx === 6) {
    dotCount = 10;
    labels = ALPHABET.slice(0, 10);
    modeLabel = "Connect Letters A to J";
    traceItems = labels;
  } else if (worldIdx === 7) {
    dotCount = 10;
    labels = ALPHABET.slice(10, 20);
    modeLabel = "Connect Letters K to T";
    traceItems = labels;
  } else if (worldIdx === 8) {
    dotCount = 6;
    labels = ALPHABET.slice(20, 26);
    modeLabel = "Connect Letters U to Z";
    traceItems = labels;
  } else {
    dotCount = 20;
    labels = Array.from({ length: 20 }, (_, i) => String(i + 1));
    modeLabel = "Master Count 1 to 20";
    traceItems = Array.from({ length: 10 }, (_, i) => String(i + 11));
  }

  const pts = interpolatePoints(shape.points, dotCount);
  // Subtle deterministic micro-shift so every level feels fresh while staying crisp inside canvas
  const shiftX = ((safeLevel % 5) - 2) * 1.2;
  const shiftY = (((safeLevel * 3) % 5) - 2) * 1.2;

  const dots = pts.map(([px, py], i) => ({
    n: i + 1,
    label: labels[i] || String(i + 1),
    x: Math.max(10, Math.min(88, Math.round(px + shiftX))),
    y: Math.max(10, Math.min(88, Math.round(py + shiftY))),
  }));

  return {
    level: safeLevel,
    world,
    name: `${shape.name} #${safeLevel}`,
    emoji: shape.emoji,
    modeLabel,
    dots,
    traceItems,
  };
}

// ================= SECTION 3: 1,020 INTERACTIVE AUDIO STORYBOOKS =================

export const STORY_WORLDS: LearningWorld[] = [
  { id: 1, name: "Good Habits", emoji: "🪥", accent: "#0071E3", softBg: "#EFF6FF", startLevel: 1, endLevel: 102 },
  { id: 2, name: "Kindness & Sharing", emoji: "🤝", accent: "#E87A3E", softBg: "#FFF7ED", startLevel: 103, endLevel: 204 },
  { id: 3, name: "ABC Animals", emoji: "🦁", accent: "#22C55E", softBg: "#F0FDF4", startLevel: 205, endLevel: 306 },
  { id: 4, name: "Color Adventures", emoji: "🎨", accent: "#EC4899", softBg: "#FDF2F8", startLevel: 307, endLevel: 408 },
  { id: 5, name: "Shapes Everywhere", emoji: "🔺", accent: "#F59E0B", softBg: "#FFFBEB", startLevel: 409, endLevel: 510 },
  { id: 6, name: "Bedtime Calm", emoji: "🌙", accent: "#6366F1", softBg: "#EEF2FF", startLevel: 511, endLevel: 612 },
  { id: 7, name: "Helping Family", emoji: "❤️", accent: "#F43F5E", softBg: "#FFF1F2", startLevel: 613, endLevel: 714 },
  { id: 8, name: "Healthy Foods", emoji: "🍎", accent: "#16A34A", softBg: "#F0FDF4", startLevel: 715, endLevel: 816 },
  { id: 9, name: "Weather & Sky", emoji: "🌈", accent: "#0EA5E9", softBg: "#F0F9FF", startLevel: 817, endLevel: 918 },
  { id: 10, name: "Counting Fun", emoji: "🔢", accent: "#A855F7", softBg: "#FAF5FF", startLevel: 919, endLevel: 1020 },
];

const STORY_COMPANIONS = [
  { name: "Sunny Bunny", emoji: "🐰" },
  { name: "Gentle Bear", emoji: "🐻" },
  { name: "Happy Owl", emoji: "🦉" },
  { name: "Little Fox", emoji: "🦊" },
  { name: "Friendly Duck", emoji: "🦆" },
  { name: "Tiny Turtle", emoji: "🐢" },
  { name: "Playful Panda", emoji: "🐼" },
  { name: "Cheerful Bee", emoji: "🐝" },
];

const STORY_PLACES = [
  "the sunny garden",
  "the cozy playroom",
  "the rainbow meadow",
  "the sparkling pond",
  "the little treehouse",
  "the happy kitchen",
  "the starry hilltop",
  "the berry orchard",
];

const STORY_OBJECTS = [
  { item: "golden star", emoji: "⭐", color: "yellow" },
  { item: "red apple", emoji: "🍎", color: "red" },
  { item: "blue boat", emoji: "⛵", color: "blue" },
  { item: "green leaf", emoji: "🍃", color: "green" },
  { item: "warm umbrella", emoji: "☂️", color: "purple" },
  { item: "wooden block", emoji: "🧱", color: "orange" },
  { item: "story book", emoji: "📖", color: "sky blue" },
  { item: "shiny toothbrush", emoji: "🪥", color: "mint" },
];

export interface AudioStoryActivity {
  level: number;
  world: LearningWorld;
  title: string;
  pages: {
    page: number;
    heading: string;
    emoji: string;
    gradient: string;
    text: string;
  }[];
  lesson: string;
  quizQuestion: string;
  quizOptions: string[];
  correctOptionIndex: number;
}

export function getAudioStoryActivity(level: number): AudioStoryActivity {
  const safeLevel = Math.max(1, Math.min(TOTAL_ACTIVITIES_PER_SECTION, level));
  const worldIdx = Math.floor((safeLevel - 1) / LEVELS_PER_WORLD);
  const world = STORY_WORLDS[worldIdx] || STORY_WORLDS[0];

  const friend = STORY_COMPANIONS[safeLevel % STORY_COMPANIONS.length];
  const place = STORY_PLACES[(safeLevel * 3) % STORY_PLACES.length];
  const obj = STORY_OBJECTS[(safeLevel * 5) % STORY_OBJECTS.length];
  const countNum = (safeLevel % 5) + 2;

  const title = `Mini, Bobo & ${friend.name}'s ${world.name} Adventure`;

  return {
    level: safeLevel,
    world,
    title,
    pages: [
      {
        page: 1,
        heading: "A Cheerful Beginning",
        emoji: `☀️ ${friend.emoji}`,
        gradient: "from-[#FFF7ED] via-[#FEF3C7] to-[#E0F2FE]",
        text: `One bright morning in ${place}, Mini and Bobo met their friend ${friend.name}. Together they spotted ${countNum} tiny wonders shining right in front of them!`,
      },
      {
        page: 2,
        heading: `Learning About ${world.name}`,
        emoji: `${world.emoji} ${obj.emoji}`,
        gradient: "from-[#EFF6FF] via-[#E0F2FE] to-[#ECFDF5]",
        text: `Mini held up a bright ${obj.color} ${obj.item} and smiled. "When we practice ${world.name.toLowerCase()} with patience and kindness, everyone feels happy!" Bobo clapped and cheered.`,
      },
      {
        page: 3,
        heading: "A Happy Heart",
        emoji: `🌟 🧸`,
        gradient: "from-[#EEF2FF] via-[#F3E8FF] to-[#FFF1F2]",
        text: `Before heading home from ${place}, Mini, Bobo, and ${friend.name} said "Thank you!" and tidied up together. Every small good habit makes our world brighter.`,
      },
    ],
    lesson: `Today's Lesson: Practice ${world.name} with a kind smile just like Mini & Bobo!`,
    quizQuestion: `Who went on today's ${world.name} adventure with Mini & Bobo?`,
    quizOptions: [
      `${friend.emoji} ${friend.name}`,
      "🦕 Sleepy Dinosaur",
      "🐙 Silly Octopus",
    ],
    correctOptionIndex: 0,
  };
}

// ================= SECTION 4: 1,020 WHEN HEARTS RETURN STATUS CARDS =================

export const STATUS_WORLDS: LearningWorld[] = [
  { id: 1, name: "Viral Hits", emoji: "🔥", accent: "#E87A3E", softBg: "#FFF7ED", startLevel: 1, endLevel: 102 },
  { id: 2, name: "Parents & Sacrifice", emoji: "🤍", accent: "#D97706", softBg: "#FFFBEB", startLevel: 103, endLevel: 204 },
  { id: 3, name: "Quiet Kindness", emoji: "✨", accent: "#0071E3", softBg: "#EFF6FF", startLevel: 205, endLevel: 306 },
  { id: 4, name: "Gratitude Daily", emoji: "🌿", accent: "#16A34A", softBg: "#F0FDF4", startLevel: 307, endLevel: 408 },
  { id: 5, name: "Mercy & Humility", emoji: "🕊️", accent: "#0EA5E9", softBg: "#F0F9FF", startLevel: 409, endLevel: 510 },
  { id: 6, name: "Hope in Hardship", emoji: "🌅", accent: "#F59E0B", softBg: "#FFFBEB", startLevel: 511, endLevel: 612 },
  { id: 7, name: "Empathy & Care", emoji: "💛", accent: "#EC4899", softBg: "#FDF2F8", startLevel: 613, endLevel: 714 },
  { id: 8, name: "Character & Truth", emoji: "🧭", accent: "#6366F1", softBg: "#EEF2FF", startLevel: 715, endLevel: 816 },
  { id: 9, name: "Family Warmth", emoji: "🏡", accent: "#E11D48", softBg: "#FFF1F2", startLevel: 817, endLevel: 918 },
  { id: 10, name: "Peaceful Reflections", emoji: "🌙", accent: "#14B8A6", softBg: "#F0FDFA", startLevel: 919, endLevel: 1020 },
];

const CORE_FILMS = [
  { title: "SIGN (217K Views)", quote: "Nobody wanted to sit next to him—until one kind heart proved that love needs no words." },
  { title: "LEFTOVERS (169K Views)", quote: "Before you judge someone's hands, ask whose hunger they are quietly carrying home." },
  { title: "THE CLEANER (148K Views)", quote: "Never measure a person's worth by their uniform. The humblest hands often hold the greatest mercy." },
  { title: "SECOND OPINION (138K Views)", quote: "Never turn away the very hand sent to heal you—humility opens doors pride keeps shut." },
  { title: "THE CASHIER (43.1K Views)", quote: "Sometimes a moment of mercy saves far more than a moment of judgment ever could." },
  { title: "TURBULENCE (36K Views)", quote: "True peace doesn't mean the storm stops—it means your heart remembers who holds the sky." },
  { title: "THE BURNT EGG", quote: "Never complain about an imperfect meal before seeing the unseen sacrifice that cooked it for you." },
  { title: "BE THE ONE WHO NOTICES", quote: "Be the one who notices the quiet person sitting alone. One gentle word can save someone's day." },
  { title: "LUNCHBOX", quote: "The loudest love in the world is often packed inside the quietest daily habits of our parents." },
  { title: "THE INTERVIEW", quote: "Real character is how you treat the person who can do nothing for you." },
  { title: "BACKGROUND CHECK", quote: "Kindness spoken in private is louder than a thousand rumors spoken in public." },
  { title: "RIJAL UL FAJR", quote: "The quiet prayers before sunrise build the strongest hearts for the day ahead." },
];

const REFLECTION_OPENERS = [
  "A gentle reminder:",
  "Pause and remember:",
  "Carry this in your heart today:",
  "When the world feels rushed,",
  "Never forget:",
  "A quiet truth:",
  "For every grateful heart:",
  "Remember this always:",
];

const REFLECTION_MESSAGES = [
  "the smallest act of mercy you show today may be the miracle someone prayed for all week.",
  "a parent's quiet sacrifice rarely asks for applause, yet it builds our entire world.",
  "being kind when nobody is watching is the truest measure of a noble heart.",
  "gratitude turns what we already have into more than enough.",
  "listening with patience heals wounds that advice alone can never reach.",
  "humility lifts a person higher than pride ever could.",
  "every gentle word spoken at home becomes a memory a child carries for life.",
  "never underestimate how deeply one warm smile can brighten a heavy morning.",
  "mercy softens hearts that anger only hardens.",
  "hope stays alive whenever two hearts refuse to give up on each other.",
];

export interface StatusCardActivity {
  level: number;
  world: LearningWorld;
  storyTitle: string;
  quote: string;
  defaultTheme: "midnight" | "sunset" | "porcelain" | "emerald";
}

export function getStatusCardActivity(level: number): StatusCardActivity {
  const safeLevel = Math.max(1, Math.min(TOTAL_ACTIVITIES_PER_SECTION, level));
  const worldIdx = Math.floor((safeLevel - 1) / LEVELS_PER_WORLD);
  const world = STATUS_WORLDS[worldIdx] || STATUS_WORLDS[0];
  const themes: ("midnight" | "sunset" | "porcelain" | "emerald")[] = [
    "midnight",
    "sunset",
    "porcelain",
    "emerald",
  ];

  // First 12 cards are the exact iconic film reflections
  if (safeLevel <= CORE_FILMS.length) {
    const core = CORE_FILMS[safeLevel - 1];
    return {
      level: safeLevel,
      world,
      storyTitle: core.title,
      quote: core.quote,
      defaultTheme: themes[(safeLevel - 1) % themes.length],
    };
  }

  const opener = REFLECTION_OPENERS[(safeLevel * 3) % REFLECTION_OPENERS.length];
  const msg = REFLECTION_MESSAGES[(safeLevel * 7 + worldIdx) % REFLECTION_MESSAGES.length];
  const filmRef = CORE_FILMS[safeLevel % CORE_FILMS.length];

  return {
    level: safeLevel,
    world,
    storyTitle: `${world.name} • Card #${safeLevel} (${filmRef.title.split(" (")[0]})`,
    quote: `${opener} ${msg}`,
    defaultTheme: themes[safeLevel % themes.length],
  };
}
