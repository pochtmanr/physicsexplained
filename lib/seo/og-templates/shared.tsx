import { ImageResponse } from "next/og";
import { isRtlLocale } from "@/i18n/config";
import { visualOrder, wrapLines } from "./bidi";

export const OG_SIZE = { width: 1200, height: 630 } as const;

interface CardArgs {
  locale: string;
  eyebrow: string;          // top-right tag, e.g. "§ 16 OSCILLATIONS"
  title: string;            // big centered text
  subtitle?: string;        // small line below
  picture?: string;         // data URL of a 1200×630 picture behind the text
}

const BG = "#0F1115";
const FG_PRIMARY = "#F5F7FA";
const FG_SECONDARY = "#9AA3B2";
const ACCENT = "#7DD3FC";

// The Hebrew face, Heebo Bold (SIL Open Font License, see fonts/OFL.txt). The
// renderer's built-in font has no Hebrew letters; without this it has to fetch
// one from the network on every image.
let hebrewFont: Promise<ArrayBuffer> | null = null;
function loadHebrewFont(): Promise<ArrayBuffer> {
  hebrewFont ??= fetch(new URL("./fonts/heebo-hebrew-700.ttf", import.meta.url)).then((response) => {
    if (!response.ok) throw new Error(`Hebrew font: ${response.status}`);
    return response.arrayBuffer();
  });
  // A failed load is not kept, so the next image tries again.
  hebrewFont.catch(() => {
    hebrewFont = null;
  });
  return hebrewFont;
}

// Characters to a line for a right-to-left card, at the two sizes below. The
// renderer cannot wrap right-to-left text, so the lines are broken here.
const RTL_TITLE_WIDTH = 22;
const RTL_SUBTITLE_WIDTH = 58;

export async function renderCard({ locale, eyebrow, title, subtitle, picture }: CardArgs): Promise<ImageResponse> {
  const rtl = isRtlLocale(locale);
  const dir: "ltr" | "rtl" = rtl ? "rtl" : "ltr";
  // The renderer draws left to right only. Right-to-left text is broken into
  // lines here and each line is put in the order it is seen (./bidi.ts).
  const lines = (text: string, width: number) =>
    rtl ? wrapLines(text, width).map(visualOrder) : [text];
  const titleLines = lines(title, RTL_TITLE_WIDTH);
  const subtitleLines = subtitle ? lines(subtitle, RTL_SUBTITLE_WIDTH) : [];
  const lineStyle = rtl ? ({ display: "flex", justifyContent: "flex-end", whiteSpace: "nowrap" } as const) : undefined;
  let fonts: { name: string; data: ArrayBuffer; weight: 700; style: "normal" }[] | undefined;
  if (rtl) {
    try {
      fonts = [{ name: "Heebo", data: await loadHebrewFont(), weight: 700, style: "normal" }];
    } catch (err) {
      // The card is still drawn, with whatever font the renderer finds.
      console.error("[og] Hebrew font not loaded:", err);
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: BG,
          // The shade keeps the words readable on any part of the picture.
          ...(picture
            ? {
                backgroundImage: `linear-gradient(to bottom, rgba(15,17,21,0.45), rgba(15,17,21,0.8)), url(${picture})`,
                backgroundSize: "1200px 630px",
              }
            : {}),
          padding: "60px 80px",
          fontFamily: rtl ? "Heebo, Inter, system-ui" : "Inter, system-ui",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: FG_SECONDARY,
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: FG_PRIMARY, fontWeight: 700 }}>physics</span>
          <span>{eyebrow}</span>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: dir === "rtl" ? "flex-end" : "flex-start",
          }}
        >
          <div
            style={{
              fontSize: 88,
              lineHeight: 1.05,
              color: FG_PRIMARY,
              fontWeight: 700,
              letterSpacing: -1.5,
              maxWidth: "100%",
              wordBreak: "break-word",
              ...(rtl ? { display: "flex", flexDirection: "column", alignItems: "flex-end" } : {}),
            }}
          >
            {rtl ? titleLines.map((line, i) => <div key={i} style={lineStyle}>{line}</div>) : title}
          </div>
          {subtitle && (
            <div
              style={{
                marginTop: 24,
                fontSize: 32,
                color: FG_SECONDARY,
                lineHeight: 1.3,
                maxWidth: 1000,
                ...(rtl ? { display: "flex", flexDirection: "column", alignItems: "flex-end" } : {}),
              }}
            >
              {rtl ? subtitleLines.map((line, i) => <div key={i} style={lineStyle}>{line}</div>) : subtitle}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: dir === "rtl" ? "flex-start" : "flex-end",
            color: ACCENT,
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          physics.it.com
        </div>
      </div>
    ),
    fonts ? { ...OG_SIZE, fonts } : OG_SIZE,
  );
}
