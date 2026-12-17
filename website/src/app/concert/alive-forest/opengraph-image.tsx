import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site-config";

export const revalidate = 86400;
export const alt = "아직 살아남은 숲을 위하여 — 모여서 노래해";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TITLE_1 = "아직 살아남은 숲을 위하여";
const TITLE_2 = "모여서 노래해";
const DATE = "2026.12.22(화)–23(수) PM 12:00";
const PLACE = "경복궁 서십자각 농성장";
const LINEUP =
  "길가는밴드 장현호 · 김민정(알마즈) · 수색동 잭블랙 · 출장작곡가 김동산 · 최양다음 · 황경하";
const LINEUP_2 = "김영준 · 남수 · 밀과 보리 · 삼각전파사 · 자이";
const CAPTION = "관람료 무료";

const OG_TEXT = [TITLE_1, TITLE_2, DATE, PLACE, LINEUP, LINEUP_2, CAPTION, SITE_HOST].join("");

async function loadKoreanFont(weight: 400 | 700): Promise<ArrayBuffer | null> {
  try {
    const cssUrl =
      `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}` +
      `&text=${encodeURIComponent(OG_TEXT)}`;
    const cssRes = await fetch(cssUrl);
    if (!cssRes.ok) return null;
    const css = await cssRes.text();
    const match = css.match(
      /src:\s*url\((https:\/\/[^)]+)\)\s*format\('(?:truetype|opentype|woff)'\)/,
    );
    if (!match) return null;
    const fontRes = await fetch(match[1]);
    if (!fontRes.ok) return null;
    return await fontRes.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function Image() {
  const [bold, regular] = await Promise.all([loadKoreanFont(700), loadKoreanFont(400)]);
  if (!bold || !regular) throw new Error("alive-forest opengraph-image: 한글 폰트를 받지 못했습니다.");
  const fonts = [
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
          backgroundColor: "#1C1916",
          color: "#FFFFFF",
          fontFamily: "NotoSansKR",
        }}
      >
        {/* 포스터의 흐릿한 보랏빛 꽃 */}
        <div
          style={{
            position: "absolute",
            left: -80,
            top: -70,
            width: 440,
            height: 440,
            borderRadius: 999,
            background: "radial-gradient(circle at 40% 40%, #8E7BFF, #B43C86 70%, transparent 78%)",
            filter: "blur(50px)",
            opacity: 0.75,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -70,
            bottom: -110,
            width: 480,
            height: 480,
            borderRadius: 999,
            background: "radial-gradient(circle at 45% 40%, #8E7BFF, #B43C86 72%, transparent 80%)",
            filter: "blur(55px)",
            opacity: 0.65,
          }}
        />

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
            <div style={{ display: "flex", fontSize: 22, fontWeight: 400, color: "rgba(255,255,255,0.78)" }}>
              2026.12.22(화)–23(수) · 매일 낮 12시 · 경복궁 서십자각 농성장
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontSize: 66,
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: -1.5,
              }}
            >
              <span>아직 </span>
              <span style={{ color: "#B7AAFF" }}>살아남은 숲을 위하여</span>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 4,
                fontSize: 76,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: -2,
              }}
            >
              모여서 노래해
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 20, fontWeight: 400, color: "rgba(255,255,255,0.78)" }}>
              12.22(화) {LINEUP}
            </div>
            <div style={{ display: "flex", marginTop: 4, fontSize: 20, fontWeight: 400, color: "rgba(255,255,255,0.78)" }}>
              12.23(수) {LINEUP_2}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                alignItems: "center",
                gap: 14,
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  display: "flex",
                  padding: "6px 16px",
                  borderRadius: 999,
                  backgroundColor: "#F2EEFF",
                  color: "#1C1916",
                }}
              >
                관람료 무료
              </span>
              <span style={{ display: "flex", color: "rgba(255,255,255,0.7)", fontWeight: 400 }}>
                주최 예술해방전선 · {SITE_HOST}
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
