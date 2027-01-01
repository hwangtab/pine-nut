import { ImageResponse } from "next/og";
import type { SongcampLocale } from "@/lib/songcamp";
import { SITE_HOST } from "@/lib/site-config";

const CARPOOL_OG_CONTENT: Record<
  SongcampLocale,
  {
    eyebrow: string;
    titleLines: [string, string];
    tagline: string;
    badges: string[];
    footer: string;
    panelTop: string;
    panelDate: string;
    panelTime: string;
    routes: [string, string];
    panelBottom: string;
  }
> = {
  ko: {
    eyebrow: "2027.1.9 SAT · 서울 · 풍천리",
    titleLines: ["송캠프", "카풀"],
    tagline: "1월 9일(토) 오전 10시, 같이 타고 가요",
    badges: ["연신내역", "광화문 향린교회 앞", "좌석 무료"],
    footer: `송캠프 참가자 좌석 신청 · ${SITE_HOST}`,
    panelTop: "SEOUL · PUNGCHEON-RI",
    panelDate: "1월 9일(토)",
    panelTime: "오전 10시",
    routes: ["연신내역 출발", "광화문 향린교회 앞 출발"],
    panelBottom: "좌석 신청 · pungcheonri.vercel.app",
  },
  en: {
    eyebrow: "SAT, JAN 9, 2027 · FROM SEOUL",
    titleLines: ["Song Camp", "Carpool"],
    tagline: "Departing 10:00 AM · Ride together to Pungcheon-ri",
    badges: ["Yeonsinnae Station", "Hyangrin Church, Gwanghwamun", "Free seats"],
    footer: `For Song Camp participants · ${SITE_HOST}`,
    panelTop: "SEOUL · PUNGCHEON-RI",
    panelDate: "Sat, Jan 9",
    panelTime: "10:00 AM",
    routes: ["From Yeonsinnae Station", "From Hyangrin Church, Gwanghwamun"],
    panelBottom: "Book a seat · pungcheonri.vercel.app",
  },
};

const OG_TEXT_BASE =
  Object.values(CARPOOL_OG_CONTENT)
    .flatMap((content) => [
      content.eyebrow,
      ...content.titleLines,
      content.tagline,
      ...content.badges,
      content.footer,
      content.panelTop,
      content.panelDate,
      content.panelTime,
      ...content.routes,
      content.panelBottom,
    ])
    .join("") + SITE_HOST + "★";
const OG_TEXT = OG_TEXT_BASE + OG_TEXT_BASE.toUpperCase();

async function fetchFontWithRetry(url: string): Promise<ArrayBuffer> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const cssRes = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      if (!cssRes.ok) throw new Error(`font css status ${cssRes.status}`);
      const css = await cssRes.text();
      const match = css.match(
        /src:\s*url\((https:\/\/[^)]+)\)\s*format\('(?:truetype|opentype|woff)'\)/,
      );
      if (!match) throw new Error("font css has no ttf url");
      const fontRes = await fetch(match[1], { signal: AbortSignal.timeout(15_000) });
      if (!fontRes.ok) throw new Error(`font status ${fontRes.status}`);
      return await fontRes.arrayBuffer();
    } catch (error) {
      lastError = error;
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

async function loadFont(weight: 400 | 700 | 900): Promise<ArrayBuffer | null> {
  try {
    return await fetchFontWithRetry(
      `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}&text=${encodeURIComponent(OG_TEXT)}`,
    );
  } catch (error) {
    console.error("carpool og font load failed", weight, error);
    return null;
  }
}

async function loadTitleFont(
  family: "Sunflower" | "Barlow+Condensed",
  weight: 700,
): Promise<ArrayBuffer | null> {
  try {
    return await fetchFontWithRetry(
      `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(OG_TEXT)}`,
    );
  } catch (error) {
    console.error("carpool og title font load failed", family, error);
    return null;
  }
}

export async function renderSongcampCarpoolOg(locale: SongcampLocale) {
  const black = await loadFont(900);
  const bold = await loadFont(700);
  const regular = await loadFont(400);
  const titleData =
    locale === "en"
      ? await loadTitleFont("Barlow+Condensed", 700)
      : await loadTitleFont("Sunflower", 700);
  if (!black || !bold || !regular || !titleData) {
    throw new Error("songcamp carpool opengraph-image: required fonts could not be loaded.");
  }

  const content = CARPOOL_OG_CONTENT[locale];
  const titleFont = locale === "en" ? "BarlowCondensed" : "Sunflower";
  const fonts = [
    { name: "NotoSansKR", data: black, weight: 900 as const, style: "normal" as const },
    { name: "NotoSansKR", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "NotoSansKR", data: regular, weight: 400 as const, style: "normal" as const },
    { name: titleFont, data: titleData, weight: 700 as const, style: "normal" as const },
  ];

  const dots = Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 9 }, (_, col) => (
      <div
        key={`${row}-${col}`}
        style={{
          width: 6,
          height: 6,
          borderRadius: 999,
          backgroundColor: "#111111",
          opacity: 0.2,
          marginRight: 12,
          marginBottom: 12,
        }}
      />
    )),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#FFE24A",
          color: "#111111",
          fontFamily: "NotoSansKR",
        }}
      >
        {/* 장식 도형 */}
        <div
          style={{
            position: "absolute",
            right: -60,
            bottom: -120,
            width: 300,
            height: 300,
            borderRadius: 999,
            backgroundColor: "#FF4D8D",
            border: "7px solid #111111",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 565,
            top: -42,
            width: 122,
            height: 122,
            backgroundColor: "#5CE1E6",
            border: "6px solid #111111",
            transform: "rotate(14deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 26,
            top: 24,
            display: "flex",
            flexDirection: "column",
            opacity: 0.9,
          }}
        >
          {dots.map((row, index) => (
            <div key={index} style={{ display: "flex" }}>
              {row}
            </div>
          ))}
        </div>

        {/* 왼쪽 텍스트 */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 760,
            height: "100%",
            padding: "42px 0 38px 46px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                padding: "10px 18px",
                backgroundColor: "#111111",
                color: "#FFE24A",
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: "0.02em",
                border: "3px solid #111111",
                transform: "rotate(-1.2deg)",
              }}
            >
              {content.eyebrow}
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: 18 }}>
              <div
                style={{
                  display: "flex",
                  fontFamily: titleFont,
                  fontSize: locale === "ko" ? 105 : 103,
                  lineHeight: 0.95,
                  fontWeight: 700,
                  letterSpacing: locale === "ko" ? "-0.02em" : "0.01em",
                  textTransform: locale === "en" ? "uppercase" : "none",
                  color: "#111111",
                }}
              >
                {content.titleLines[0]}
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: titleFont,
                  fontSize: locale === "ko" ? 110 : 103,
                  lineHeight: 0.95,
                  fontWeight: 700,
                  letterSpacing: locale === "ko" ? "-0.02em" : "0.01em",
                  textTransform: locale === "en" ? "uppercase" : "none",
                  color: "#FFF8E8",
                  textShadow: "5px 5px 0 #111111",
                }}
              >
                {content.titleLines[1]}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                marginTop: 16,
                maxWidth: 700,
                padding: locale === "en" ? "8px 14px" : "10px 16px",
                backgroundColor: "#FFF8E8",
                border: "4px solid #111111",
                boxShadow: "5px 5px 0 #111111",
                fontSize: locale === "en" ? 22 : 24,
                lineHeight: 1.28,
                fontWeight: 900,
              }}
            >
              {content.tagline}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, maxWidth: 670 }}>
              {content.badges.map((badge, index) => {
                const colors = [
                  { backgroundColor: "#111111", color: "#FFE24A" },
                  { backgroundColor: "#FF4D8D", color: "#111111" },
                  { backgroundColor: "#5CE1E6", color: "#111111" },
                ];
                return (
                  <div
                    key={badge}
                    style={{
                      display: "flex",
                      padding: "8px 14px",
                      border: "3px solid #111111",
                      fontSize: 19,
                      fontWeight: 900,
                      ...colors[index % colors.length],
                    }}
                  >
                    {badge}
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", fontSize: 17, color: "#111111", fontWeight: 700 }}>
              {content.footer}
            </div>
          </div>
        </div>

        {/* 오른쪽 좌석 티켓 */}
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 68,
            width: 328,
            height: 492,
            display: "flex",
          }}
        >
          <div
            style={{
              width: 328,
              height: 492,
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#FFF8E8",
              border: "6px solid #111111",
              boxShadow: "10px 10px 0 #111111",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#111111",
                color: "#FFE24A",
                padding: "12px 16px",
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: "0.04em",
              }}
            >
              <div style={{ display: "flex" }}>{content.panelTop}</div>
              <div style={{ display: "flex", color: "#FF4D8D" }}>2027</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", padding: "24px 22px 0" }}>
              <div
                style={{
                  display: "flex",
                  fontFamily: titleFont,
                  fontSize: locale === "ko" ? 48 : 50,
                  lineHeight: 1,
                  fontWeight: 700,
                  letterSpacing: locale === "ko" ? "-0.02em" : "0.01em",
                  textTransform: locale === "en" ? "uppercase" : "none",
                  color: "#111111",
                }}
              >
                {content.panelDate}
              </div>
              <div
                style={{
                  display: "flex",
                  alignSelf: "flex-start",
                  marginTop: 12,
                  padding: "7px 14px",
                  backgroundColor: "#FF4D8D",
                  border: "4px solid #111111",
                  boxShadow: "4px 4px 0 #111111",
                  fontSize: 30,
                  fontWeight: 900,
                  color: "#111111",
                }}
              >
                {content.panelTime}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: "24px 22px 0",
                flexGrow: 1,
              }}
            >
              {content.routes.map((route, index) => (
                <div
                  key={route}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    backgroundColor: index === 0 ? "#5CE1E6" : "#FFE24A",
                    border: "4px solid #111111",
                    fontSize: locale === "ko" ? 19 : 17,
                    lineHeight: 1.2,
                    fontWeight: 900,
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 999,
                      backgroundColor: "#111111",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ display: "flex" }}>{route}</div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#111111",
                color: "#FFE24A",
                padding: "14px 12px",
                fontSize: 16,
                fontWeight: 900,
              }}
            >
              {content.panelBottom}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts,
    },
  );
}
