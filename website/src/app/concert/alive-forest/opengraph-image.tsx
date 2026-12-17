import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site-config";

export const revalidate = 86400;
export const alt = "아직 살아남은 숲을 위하여 — 모여서 노래해";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TITLE_1 = "아직 살아남은";
const TITLE_2 = "숲을 위하여";
const TITLE_3 = "모여서 노래해";
const DATE = "2026.12.22(화)–23(수) · 매일 낮 12시";
const PLACE = "경복궁 서십자각 농성장";
const LINEUP_1 = "12.22 길가는밴드 장현호 · 김민정(알마즈) · 수색동 잭블랙";
const LINEUP_2 = "출장작곡가 김동산 · 최양다음 · 황경하";
const LINEUP_3 = "12.23 김영준 · 남수 · 밀과 보리 · 삼각전파사 · 자이";
const CAPTION = "관람료 무료";

const FLORAL_TEXT = [TITLE_1, TITLE_2, TITLE_3].join("");
const SANS_TEXT = [
  DATE,
  PLACE,
  LINEUP_1,
  LINEUP_2,
  LINEUP_3,
  CAPTION,
  "예술해방전선",
  SITE_HOST,
].join("");

async function loadGoogleFont(family: string, text: string, weight: 400 | 700) {
  try {
    const cssUrl =
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}` +
      `&text=${encodeURIComponent(text)}`;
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
  const [floral, bold, regular, poster] = await Promise.all([
    loadGoogleFont("Grandiflora One", FLORAL_TEXT, 400),
    loadGoogleFont("Noto Sans KR", SANS_TEXT, 700),
    loadGoogleFont("Noto Sans KR", SANS_TEXT, 400),
    readFile(join(process.cwd(), "public/images/concert/alive-forest-poster-og.jpg")),
  ]);
  if (!floral || !bold || !regular) {
    throw new Error("alive-forest opengraph-image: 한글 폰트를 받지 못했습니다.");
  }
  const posterSrc = `data:image/jpeg;base64,${poster.toString("base64")}`;
  const fonts = [
    { name: "Grandiflora", data: floral, weight: 400 as const, style: "normal" as const },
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
            left: -130,
            top: -150,
            width: 560,
            height: 560,
            borderRadius: 999,
            background: "radial-gradient(circle at 40% 40%, #8E7BFF, #B43C86 45%, transparent 70%)",
            opacity: 0.45,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 180,
            bottom: -260,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "radial-gradient(circle at 45% 40%, #8E7BFF, #B43C86 45%, transparent 70%)",
            opacity: 0.35,
          }}
        />

        {/* 왼쪽: 꽃 서체 제목과 안내 */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 680,
            height: "100%",
            padding: "56px 24px 52px 64px",
          }}
        >
          <div style={{ display: "flex", fontSize: 21, fontWeight: 400, color: "rgba(255,255,255,0.72)" }}>
            {DATE}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 18,
              fontFamily: "Grandiflora",
              fontWeight: 400,
              lineHeight: 1.12,
              letterSpacing: -0.5,
            }}
          >
            <div style={{ display: "flex", fontSize: 54 }}>{TITLE_1}</div>
            <div style={{ display: "flex", fontSize: 54, color: "#B7AAFF" }}>{TITLE_2}</div>
            <div style={{ display: "flex", marginTop: 8, fontSize: 70 }}>{TITLE_3}</div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 24,
              fontWeight: 700,
              color: "#E9E3FF",
            }}
          >
            {PLACE}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 18,
              fontSize: 16,
              fontWeight: 400,
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            <span>{LINEUP_1}</span>
            <span>{LINEUP_2}</span>
            <span style={{ marginTop: 4 }}>{LINEUP_3}</span>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 24,
              alignItems: "center",
              gap: 12,
              fontSize: 17,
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
              {CAPTION}
            </span>
            <span style={{ display: "flex", color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>
              예술해방전선 · {SITE_HOST}
            </span>
          </div>
        </div>

        {/* 오른쪽: 포스터 원본 */}
        <div
          style={{
            position: "absolute",
            right: 64,
            top: 35,
            width: 396,
            height: 560,
            display: "flex",
            borderRadius: 10,
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <img
            src={posterSrc}
            alt=""
            width={396}
            height={560}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
