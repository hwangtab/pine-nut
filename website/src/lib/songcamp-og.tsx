import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { SongcampLocale } from "@/lib/songcamp";
import { SITE_HOST } from "@/lib/site-config";

const OG_CONTENT: Record<
  SongcampLocale,
  {
    eyebrow: string;
    titleLines: [string, string];
    tagline: string;
    badges: string[];
    footer: string;
    posterTop: string;
    posterTitle: [string, string];
    posterDate: string;
    posterPlace: string;
    posterBottom: string;
    stampLines: [string, string];
  }
> = {
  ko: {
    eyebrow: "2027.1.9 SAT — 1.10 SUN · 강원 홍천 풍천리",
    titleLines: ["풍천리", "송캠프"],
    tagline: "숲이 다 사라지기 전에, 이야기로 노래를 만듭니다",
    badges: ["참가비 없음", "숙식 제공", "서울 카풀", "하루만·일부 참여 가능"],
    footer: `신청한 모든 분이 함께합니다 · ${SITE_HOST}`,
    posterTop: "PUNGCHEON-RI SONG CAMP",
    posterTitle: ["풍천리", "송캠프"],
    posterDate: "2027.1.9–10",
    posterPlace: "강원 홍천 풍천리",
    posterBottom: "신청하면 다 함께!",
    stampLines: ["누구나", "참여 가능"],
  },
  en: {
    eyebrow: "JAN 9–10, 2027 · PUNGCHEON-RI, HONGCHEON",
    titleLines: ["Pungcheon-ri", "Song Camp"],
    tagline: "Listen. Write. Record. Carry the story out as music.",
    badges: ["Free to join", "Lodging & meals", "Carpool from Seoul", "Come for a day"],
    footer: `Everyone who signs up takes part · ${SITE_HOST}`,
    posterTop: "PUNGCHEON-RI SONG CAMP",
    posterTitle: ["Pungcheon-ri", "Song Camp"],
    posterDate: "JAN 9–10, 2027",
    posterPlace: "Pungcheon-ri, Hongcheon",
    posterBottom: "EVERYONE'S IN!",
    stampLines: ["ANYONE", "CAN JOIN"],
  },
};

const OG_TEXT_BASE =
  Object.values(OG_CONTENT)
    .flatMap((content) => [
      content.eyebrow,
      ...content.titleLines,
      content.tagline,
      ...content.badges,
      content.footer,
      content.posterTop,
      ...content.posterTitle,
      content.posterDate,
      content.posterPlace,
      content.posterBottom,
      ...content.stampLines,
    ])
    .join("") + SITE_HOST + "★";
// 영문 제목은 CSS 로 대문자 변환하므로, 대문자 글리프까지 폰트 서브셋에 넣는다.
const OG_TEXT = OG_TEXT_BASE + OG_TEXT_BASE.toUpperCase();

async function loadFont(weight: 400 | 700 | 800 | 900): Promise<ArrayBuffer | null> {
  try {
    const cssRes = await fetch(
      `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}&text=${encodeURIComponent(OG_TEXT)}`,
    );
    if (!cssRes.ok) return null;
    const match = (await cssRes.text()).match(
      /src:\s*url\((https:\/\/[^)]+)\)\s*format\('(?:truetype|opentype|woff)'\)/,
    );
    if (!match) return null;
    const fontRes = await fetch(match[1]);
    return fontRes.ok ? await fontRes.arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function loadBebasFont(): Promise<ArrayBuffer | null> {
  try {
    const cssRes = await fetch(
      `https://fonts.googleapis.com/css2?family=Bebas+Neue&text=${encodeURIComponent(OG_TEXT)}`,
    );
    if (!cssRes.ok) return null;
    const match = (await cssRes.text()).match(
      /src:\s*url\((https:\/\/[^)]+)\)\s*format\('(?:truetype|opentype|woff)'\)/,
    );
    if (!match) return null;
    const fontRes = await fetch(match[1]);
    return fontRes.ok ? await fontRes.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** 공식 포스터가 있으면 data URI 로 카드에 넣는다. 없으면 코드로 그린 미니 포스터를 쓴다. */
function loadOfficialPoster(): string | null {
  const candidates: [string, string][] = [
    ["poster.jpg", "image/jpeg"],
    ["poster.webp", "image/webp"],
    ["poster.png", "image/png"],
    ["poster.jpeg", "image/jpeg"],
  ];
  for (const [filename, mime] of candidates) {
    const diskPath = path.join(process.cwd(), "public", "images", "songcamp", filename);
    if (!existsSync(diskPath)) continue;
    try {
      return `data:${mime};base64,${readFileSync(diskPath).toString("base64")}`;
    } catch {
      return null;
    }
  }
  return null;
}

export async function renderSongcampOg(locale: SongcampLocale) {
  const [bold, regular, black, extrabold, bebas] = await Promise.all([
    loadFont(700),
    loadFont(400),
    loadFont(900),
    loadFont(800),
    locale === "en" ? loadBebasFont() : Promise.resolve(null),
  ]);
  if (!bold || !regular || !black || !extrabold || (locale === "en" && !bebas)) {
    throw new Error("songcamp opengraph-image: required fonts could not be loaded.");
  }
  const content = OG_CONTENT[locale];
  const officialPoster = loadOfficialPoster();
  const titleFont = locale === "en" ? "BebasNeue" : "NotoSansKR";
  const fonts = [
    { name: "NotoSansKR", data: black, weight: 900 as const, style: "normal" as const },
    { name: "NotoSansKR", data: extrabold, weight: 800 as const, style: "normal" as const },
    { name: "NotoSansKR", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "NotoSansKR", data: regular, weight: 400 as const, style: "normal" as const },
    ...(bebas
      ? [{ name: "BebasNeue", data: bebas, weight: 400 as const, style: "normal" as const }]
      : []),
  ];

  const dots = Array.from({ length: 9 }, (_, row) =>
    Array.from({ length: 12 }, (_, col) => (
      <div
        key={`${row}-${col}`}
        style={{
          width: 6,
          height: 6,
          borderRadius: 999,
          backgroundColor: "#111111",
          opacity: 0.22,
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
        {/* 코믹 장식 도형 */}
        <div
          style={{
            position: "absolute",
            right: -70,
            bottom: -110,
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
            left: 610,
            top: -34,
            width: 120,
            height: 120,
            backgroundColor: "#5CE1E6",
            border: "6px solid #111111",
            transform: "rotate(14deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 34,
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
            width: 790,
            height: "100%",
            padding: "44px 0 40px 48px",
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
                fontSize: 21,
                fontWeight: 900,
                letterSpacing: "0.02em",
                border: "3px solid #111111",
                transform: "rotate(-1.2deg)",
              }}
            >
              {content.eyebrow}
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: 22 }}>
              <div
                style={{
                  fontFamily: titleFont,
                  fontSize: locale === "ko" ? 108 : 124,
                  lineHeight: 0.9,
                  fontWeight: locale === "ko" ? 800 : 400,
                  letterSpacing: locale === "ko" ? "-0.04em" : "0.01em",
                  textTransform: locale === "en" ? "uppercase" : "none",
                  color: "#111111",
                }}
              >
                {content.titleLines[0]}
              </div>
              <div
                style={{
                  fontFamily: titleFont,
                  fontSize: locale === "ko" ? 108 : 124,
                  lineHeight: 0.9,
                  fontWeight: locale === "ko" ? 800 : 400,
                  letterSpacing: locale === "ko" ? "-0.04em" : "0.01em",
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
                marginTop: 22,
                maxWidth: 700,
                padding: "10px 16px",
                backgroundColor: "#FFF8E8",
                border: "4px solid #111111",
                boxShadow: "5px 5px 0 #111111",
                fontSize: 25,
                lineHeight: 1.3,
                fontWeight: 900,
              }}
            >
              {content.tagline}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, maxWidth: 680 }}>
              {content.badges.map((badge, index) => {
                const colors = [
                  { backgroundColor: "#111111", color: "#FFE24A" },
                  { backgroundColor: "#FF4D8D", color: "#111111" },
                  { backgroundColor: "#FFF8E8", color: "#111111" },
                  { backgroundColor: "#5CE1E6", color: "#111111" },
                ];
                return (
                  <div
                    key={badge}
                    style={{
                      display: "flex",
                      padding: "8px 14px",
                      border: "3px solid #111111",
                      fontSize: 20,
                      fontWeight: 900,
                      ...colors[index % colors.length],
                    }}
                  >
                    {badge}
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", fontSize: 18, color: "#111111", fontWeight: 700 }}>
              {content.footer}
            </div>
          </div>
        </div>

        {/* 오른쪽 포스터 */}
        <div
          style={{
            position: "absolute",
            right: 58,
            top: 72,
            width: 326,
            height: 462,
            display: "flex",
          }}
        >
          <div
            style={{
              width: 326,
              height: 462,
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#FFF8E8",
              border: "6px solid #111111",
              boxShadow: "10px 10px 0 #111111",
              overflow: "hidden",
            }}
          >
            {officialPoster ? (
              // eslint-disable-next-line @next/next/no-img-element -- satori 카드 안의 data URI 이미지
              <img
                src={officialPoster}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "contain", backgroundColor: "#111111" }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexShrink: 0,
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "#111111",
                    color: "#FFE24A",
                    padding: "10px 12px",
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: "0.04em",
                  }}
                >
                  <div style={{ display: "flex" }}>{content.posterTop}</div>
                  <div style={{ display: "flex", color: "#FF4D8D" }}>2027</div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flexShrink: 0,
                    padding: "14px 16px 0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      fontFamily: titleFont,
                      fontSize: locale === "ko" ? 56 : 48,
                      lineHeight: 0.92,
                      fontWeight: locale === "ko" ? 800 : 400,
                      letterSpacing: locale === "ko" ? "-0.04em" : "0.01em",
                      textTransform: locale === "en" ? "uppercase" : "none",
                      color: "#111111",
                    }}
                  >
                    {content.posterTitle[0]}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      fontFamily: titleFont,
                      fontSize: locale === "ko" ? 56 : 48,
                      lineHeight: 0.92,
                      fontWeight: locale === "ko" ? 800 : 400,
                      letterSpacing: locale === "ko" ? "-0.04em" : "0.01em",
                      textTransform: locale === "en" ? "uppercase" : "none",
                      color: "#FF4D8D",
                      textShadow: "3px 3px 0 #111111",
                    }}
                  >
                    {content.posterTitle[1]}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignSelf: "flex-start",
                      marginTop: 10,
                      padding: "5px 10px",
                      backgroundColor: "#FF4D8D",
                      border: "3px solid #111111",
                      fontSize: 20,
                      fontWeight: 900,
                      color: "#111111",
                      boxShadow: "3px 3px 0 #111111",
                    }}
                  >
                    {content.posterDate}
                  </div>
                </div>

                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    flexGrow: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: 6,
                  }}
                >
                  <div
                    style={{
                      width: 122,
                      height: 122,
                      borderRadius: 999,
                      backgroundColor: "#FF4D8D",
                      border: "5px solid #111111",
                      display: "flex",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 24,
                      top: 12,
                      width: 62,
                      height: 62,
                      backgroundColor: "#5CE1E6",
                      border: "4px solid #111111",
                      transform: "rotate(12deg)",
                      display: "flex",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      right: 12,
                      bottom: 4,
                      width: 88,
                      height: 88,
                      borderRadius: 999,
                      backgroundColor: "#FFFDF7",
                      boxShadow: "3px 3px 0 #111111",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#0D5B4C",
                      fontFamily: locale === "en" ? "BebasNeue" : "NotoSansKR",
                      fontSize: locale === "ko" ? 17 : 12,
                      fontWeight: 900,
                      lineHeight: 1.05,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ display: "flex" }}>{content.stampLines[0]}</div>
                    <div style={{ display: "flex" }}>{content.stampLines[1]}</div>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexShrink: 0,
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "#111111",
                    color: "#FFE24A",
                    padding: "10px 14px",
                    fontSize: locale === "ko" ? 16 : 15,
                    fontWeight: 900,
                  }}
                >
                  <div style={{ display: "flex" }}>{content.posterBottom}</div>
                  <div style={{ display: "flex", color: "#FF4D8D" }}>2027</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
