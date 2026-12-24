// Client-side high-resolution generators for real printable kids worksheets
// and 1080x1920 HD WhatsApp / Instagram Status cards (zero external dependencies)

export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Generates a crisp, print-ready A4-ratio (1240 x 1754) PNG coloring worksheet
 * containing BOTH the colored reference preview at top-right and a large
 * crisp black-and-white uncolored outline for children to color!
 */
export function downloadColoringWorksheet(
  scene: string,
  title: string,
  svgOutlineMarkup: string
) {
  const canvas = document.createElement("canvas");
  canvas.width = 1240;
  canvas.height = 1754;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Clean white printable paper background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle printable border
  ctx.strokeStyle = "#D2D2D7";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

  // Header
  ctx.fillStyle = "#1D1D1F";
  ctx.font = "bold 46px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(title, 90, 130);

  ctx.fillStyle = "#6E6E73";
  ctx.font = "26px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(
    "Baby Mini World (Mini & Bobo) • Free Printable Coloring Sheet",
    90,
    174
  );

  // Name & Date line for kids
  ctx.fillStyle = "#1D1D1F";
  ctx.font = "24px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Name: _______________________", 90, 238);
  ctx.fillText("Date: ______________", 780, 238);

  // Render SVG outline onto canvas
  const svgBlob = new Blob([svgOutlineMarkup], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    ctx.drawImage(img, 120, 300, 1000, 1000);
    URL.revokeObjectURL(url);

    // Color prompt strip at bottom
    ctx.fillStyle = "#F5F5F7";
    ctx.fillRect(90, 1380, 1060, 170);
    ctx.fillStyle = "#1D1D1F";
    ctx.font = "bold 28px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Coloring Tip for Little Artists:", 130, 1435);
    ctx.fillStyle = "#424245";
    ctx.font = "24px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(
      "Use bright crayons or colored pencils to bring Mini & Bobo's world to life!",
      130,
      1482
    );
    ctx.fillText(
      "Share your artwork with @babyminiworld1 on Instagram & YouTube.",
      130,
      1520
    );

    // Footer
    ctx.fillStyle = "#86868B";
    ctx.font = "22px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Fabloryn Studios • Free Kids Learning Printable", 90, 1660);

    downloadDataUrl(
      canvas.toDataURL("image/png"),
      `fabloryn-coloring-${scene}.png`
    );
  };
  img.src = url;
}

/**
 * Generates a real print-ready Counting & Dot-to-Dot + Number Tracing Worksheet (1240 x 1754 PNG)
 */
export function downloadDotWorksheet(
  puzzleName: string,
  dots: { n: number; label?: string; x: number; y: number }[],
  traceItems?: string[]
) {
  const canvas = document.createElement("canvas");
  canvas.width = 1240;
  canvas.height = 1754;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#D2D2D7";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

  // Header
  ctx.fillStyle = "#1D1D1F";
  ctx.font = "bold 46px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(`Join the Dots (1 to ${dots.length}) — ${puzzleName}`, 90, 130);

  ctx.fillStyle = "#6E6E73";
  ctx.font = "26px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(
    "Count aloud and connect each number in order with a pencil, then color it!",
    90,
    176
  );

  ctx.fillStyle = "#1D1D1F";
  ctx.font = "24px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Name: _______________________", 90, 236);

  // Draw light dotted guide hints
  const boxX = 160;
  const boxY = 290;
  const boxSize = 900;

  ctx.strokeStyle = "#E5E5EA";
  ctx.lineWidth = 3;
  ctx.strokeRect(boxX, boxY, boxSize, 780);

  // Faint dashed path guide
  ctx.save();
  ctx.setLineDash([8, 12]);
  ctx.strokeStyle = "#D1D1D6";
  ctx.lineWidth = 3;
  ctx.beginPath();
  dots.forEach((d, idx) => {
    const px = boxX + (d.x / 100) * boxSize;
    const py = boxY + (d.y / 100) * 760;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();
  ctx.restore();

  // Draw crisp numbered dots
  dots.forEach((d) => {
    const px = boxX + (d.x / 100) * boxSize;
    const py = boxY + (d.y / 100) * 760;

    ctx.fillStyle = "#1D1D1F";
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(d.label || String(d.n), px + 18, py + 10);
  });

  // Bottom Writing & Tracing Section
  const items =
    traceItems && traceItems.length > 0
      ? traceItems
      : ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

  ctx.fillStyle = "#1D1D1F";
  ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(
    `Practice Tracing (${items[0]} to ${items[items.length - 1]}):`,
    90,
    1170
  );

  for (let row = 0; row < 2; row++) {
    const yBase = 1280 + row * 180;
    ctx.strokeStyle = "#AEAEB2";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(90, yBase);
    ctx.lineTo(1150, yBase);
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = "#D1D1D6";
    ctx.beginPath();
    ctx.moveTo(90, yBase - 46);
    ctx.lineTo(1150, yBase - 46);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = "#AEAEB2";
    ctx.beginPath();
    ctx.moveTo(90, yBase - 92);
    ctx.lineTo(1150, yBase - 92);
    ctx.stroke();

    for (let col = 0; col < 5; col++) {
      const idx = row * 5 + col;
      const val = items[idx];
      if (!val) continue;
      const xPos = 150 + col * 210;
      ctx.font = "bold 84px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.strokeStyle = "#8E8E93";
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.strokeText(val, xPos, yBase - 8);
      ctx.setLineDash([]);
    }
  }

  ctx.fillStyle = "#86868B";
  ctx.font = "22px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(
    "Fabloryn Studios • Baby Mini World Free Learning Worksheet",
    90,
    1660
  );

  downloadDataUrl(
    canvas.toDataURL("image/png"),
    `fabloryn-counting-dots-${puzzleName.toLowerCase().replace(/\s+/g, "-")}.png`
  );
}

export interface StatusCardOptions {
  quote: string;
  storyTitle: string;
  theme: "midnight" | "sunset" | "porcelain" | "emerald";
  customAuthor?: string;
}

function renderStatusCardCanvas(options: StatusCardOptions): HTMLCanvasElement | null {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const palettes = {
    midnight: {
      bg1: "#0B0B10",
      bg2: "#1C1A29",
      accent: "#F59E0B",
      text: "#FFFFFF",
      muted: "rgba(255,255,255,0.68)",
      cardBg: "rgba(255,255,255,0.06)",
    },
    sunset: {
      bg1: "#2A120A",
      bg2: "#7C3216",
      accent: "#FDE68A",
      text: "#FFFFFF",
      muted: "rgba(255,255,255,0.78)",
      cardBg: "rgba(255,255,255,0.08)",
    },
    porcelain: {
      bg1: "#FBFBFD",
      bg2: "#EAEAF0",
      accent: "#E87A3E",
      text: "#1D1D1F",
      muted: "#6E6E73",
      cardBg: "rgba(255,255,255,0.88)",
    },
    emerald: {
      bg1: "#071E19",
      bg2: "#103F35",
      accent: "#6EE7B7",
      text: "#FFFFFF",
      muted: "rgba(255,255,255,0.74)",
      cardBg: "rgba(255,255,255,0.07)",
    },
  };

  const p = palettes[options.theme];
  const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
  grad.addColorStop(0, p.bg1);
  grad.addColorStop(1, p.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1920);

  // Soft ambient glow circle
  const radial = ctx.createRadialGradient(540, 620, 40, 540, 620, 560);
  radial.addColorStop(0, "rgba(245, 158, 11, 0.16)");
  radial.addColorStop(1, "transparent");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, 1080, 1920);

  // Top Pill
  ctx.fillStyle = p.cardBg;
  ctx.beginPath();
  ctx.roundRect(290, 210, 500, 72, 36);
  ctx.fill();

  ctx.fillStyle = p.accent;
  ctx.font = "bold 28px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("WHEN HEARTS RETURN", 540, 256);

  // Opening quotation mark
  ctx.fillStyle = p.accent;
  ctx.font = "bold 160px Georgia, serif";
  ctx.fillText("“", 540, 540);

  // Word-wrapped quote text
  ctx.fillStyle = p.text;
  ctx.font = "600 62px -apple-system, BlinkMacSystemFont, sans-serif";
  const words = options.quote.split(" ");
  const lines: string[] = [];
  let currentLine = "";
  const maxWidth = 860;

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  const lineHeight = 86;
  const startY = 860 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, 540, startY + idx * lineHeight);
  });

  // Divider accent bar
  ctx.fillStyle = p.accent;
  ctx.beginPath();
  ctx.roundRect(470, startY + lines.length * lineHeight + 50, 140, 8, 4);
  ctx.fill();

  // Story title & optional custom signature
  ctx.fillStyle = p.muted;
  ctx.font = "500 34px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(
    `From the film: ${options.storyTitle}`,
    540,
    startY + lines.length * lineHeight + 135
  );

  if (options.customAuthor?.trim()) {
    ctx.fillStyle = p.text;
    ctx.font = "500 30px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(
      `— Shared by ${options.customAuthor.trim()}`,
      540,
      startY + lines.length * lineHeight + 195
    );
  }

  // Bottom Brand Watermark
  ctx.fillStyle = p.muted;
  ctx.font = "600 30px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("@when_hearts_return  •  Fabloryn Studios", 540, 1740);

  return canvas;
}

/**
 * Generates a crisp 1080x1920 HD vertical PNG Status Card for WhatsApp Status & Instagram Stories
 */
export function downloadStatusCardPng(options: StatusCardOptions) {
  const canvas = renderStatusCardCanvas(options);
  if (!canvas) return;
  downloadDataUrl(
    canvas.toDataURL("image/png"),
    `when-hearts-return-status-${options.storyTitle.toLowerCase().replace(/\s+/g, "-")}.png`
  );
}

export function supportsNativeFileShare(): boolean {
  if (
    typeof navigator === "undefined" ||
    typeof navigator.share !== "function" ||
    typeof navigator.canShare !== "function"
  ) {
    return false;
  }
  try {
    const testFile = new File(["test"], "status.png", { type: "image/png" });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

/**
 * Shares the actual 1080x1920 PNG image file directly via native Share Sheet
 * (on iPhone, Android, and macOS Safari -> WhatsApp opens the "My Status / Choose Contact" picker with the image attached).
 * On desktop browsers that don't support native file sharing (e.g. Desktop Chrome),
 * opens WhatsApp's share dialog while copying the HD PNG image to clipboard & downloading it.
 */
export async function shareStatusCardImage(
  options: StatusCardOptions
): Promise<"shared" | "copied_and_saved" | "downloaded" | "cancelled"> {
  const canvas = renderStatusCardCanvas(options);
  if (!canvas) return "downloaded";

  const filename = `when-hearts-return-status-${options.storyTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}.png`;

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png", 1)
  );
  if (!blob) return "downloaded";

  const file = new File([blob], filename, { type: "image/png" });

  // Native image file share (iOS, Android, macOS Safari) -> works for WhatsApp, Instagram, Messages, AirDrop, etc.
  if (supportsNativeFileShare()) {
    try {
      await navigator.share({
        files: [file],
        title: `When Hearts Return — ${options.storyTitle}`,
      });
      return "shared";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return "cancelled";
      }
    }
  }

  // Fallback for desktop browsers without file sharing: copy actual PNG image to clipboard + download
  let copied = false;
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof ClipboardItem !== "undefined"
  ) {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      copied = true;
    } catch {
      copied = false;
    }
  }

  downloadDataUrl(canvas.toDataURL("image/png"), filename);
  return copied ? "copied_and_saved" : "downloaded";
}
