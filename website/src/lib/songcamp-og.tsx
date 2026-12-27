import { ImageResponse } from "next/og";
import type { SongcampLocale } from "@/lib/songcamp";
import { SITE_HOST } from "@/lib/site-config";

const OG_CONTENT: Record<
  SongcampLocale,
  {
    eyebrow: string;
    titleLines: string[];
    tagline: string;
    badges: string[];
    footer: string;
  }
> = {
  ko: {
    eyebrow: "2027.1.9 SAT — 1.10 SUN · 강원 홍천 풍천리",
    titleLines: ["풍천리", "송캠프"],
    tagline: "숲이 다 사라지기 전에, 이야기로 노래를 만듭니다",
    badges: ["참가비 없음", "숙식 제공", "서울 카풀", "하루만·일부 참여 가능"],
    footer: `신청한 모든 분이 함께합니다 · ${SITE_HOST}`,
  },
  en: {
    eyebrow: "JAN 9–10, 2027 · PUNGCHEON-RI, HONGCHEON",
    titleLines: ["Pungcheon-ri", "Song Camp"],
    tagline: "Listen. Write. Record. Carry the story out as music.",
    badges: ["Free to join", "Lodging & meals", "Carpool from Seoul", "Come for a day"],
    footer: `Everyone who signs up takes part · ${SITE_HOST}`,
  },
};

const OG_TEXT =
  Object.values(OG_CONTENT)
    .flatMap((content) => [
      content.eyebrow,
      ...content.titleLines,
      content.tagline,
      ...content.badges,
      content.footer,
    ])
    .join("") + SITE_HOST;

async function loadFont(weight: 400 | 700 | 900): Promise<ArrayBuffer | null> {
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

export async function renderSongcampOg(locale: SongcampLocale) {
  const [bold, regular, black] = await Promise.all([loadFont(700), loadFont(400), loadFont(900)]);
  if (!bold || !regular || !black) {
    throw new Error("songcamp opengraph-image: Noto Sans KR font could not be loaded.");
  }
  const content = OG_CONTENT[locale];
  const fonts = [
    { name: "NotoSansKR", data: black, weight: 900 as const, style: "normal" as const },
    { name: "NotoSansKR", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "NotoSansKR", data: regular, weight: 400 as const, style: "normal" as const },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#1E3317",
          color: "#FFFDF7",
          fontFamily: "NotoSansKR",
        }}
      >
        {/* 나이테 · 레코드판 */}
        <div
          style={{
            position: "absolute",
            right: -150,
            top: 15,
            width: 600,
            height: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "999px",
            border: "2px solid rgba(240,181,106,0.42)",
          }}
        >
          <div
            style={{
              width: 480,
              height: 480,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "999px",
              border: "2px solid rgba(255,253,247,0.18)",
            }}
          >
            <div
              style={{
                width: 360,
                height: 360,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "999px",
                border: "2px solid rgba(240,181,106,0.34)",
              }}
            >
              <div
                style={{
                  width: 220,
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "999px",
                  backgroundColor: "#C75000",
                  border: "2px solid rgba(255,253,247,0.3)",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "999px",
                    backgroundColor: "#1E3317",
                    border: "3px solid rgba(255,253,247,0.65)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "54px 64px 44px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                padding: "10px 18px",
                borderRadius: "999px",
                backgroundColor: "rgba(240,181,106,0.16)",
                border: "1px solid rgba(240,181,106,0.45)",
                color: "#F0B56A",
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              {content.eyebrow}
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: 28 }}>
              {content.titleLines.map((line) => (
                <div
                  key={line}
                  style={{
                    fontSize: locale === "ko" ? 118 : 94,
                    lineHeight: 1.04,
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {line}
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 20,
                maxWidth: 760,
                fontSize: 29,
                lineHeight: 1.4,
                fontWeight: 400,
                color: "#F6E7CB",
              }}
            >
              {content.tagline}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, maxWidth: 800 }}>
              {content.badges.map((badge) => (
                <div
                  key={badge}
                  style={{
                    display: "flex",
                    padding: "8px 16px",
                    borderRadius: "999px",
                    backgroundColor: "rgba(255,253,247,0.1)",
                    border: "1px solid rgba(255,253,247,0.18)",
                    fontSize: 21,
                    fontWeight: 700,
                  }}
                >
                  {badge}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 19, color: "rgba(255,253,247,0.62)", fontWeight: 700 }}>
              {content.footer}
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
