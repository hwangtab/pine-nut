import type { ReactNode } from "react";

const INK = "#111111";

/* ── 작은 장식 ─────────────────────────────────────────────── */

export function Sparkle({
  className = "",
  color = "#FF4D8D",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 0C13.2 8.2 15.8 10.8 24 12C15.8 13.2 13.2 15.8 12 24C10.8 15.8 8.2 13.2 0 12C8.2 10.8 10.8 8.2 12 0Z"
        fill={color}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Flower({
  className = "",
  color = "#FF8FB8",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="16"
          cy="7"
          rx="4.6"
          ry="6.2"
          fill={color}
          stroke={INK}
          strokeWidth="2"
          transform={`rotate(${angle} 16 16)`}
        />
      ))}
      <circle cx="16" cy="16" r="5" fill="#FFE24A" stroke={INK} strokeWidth="2" />
    </svg>
  );
}

export function MusicNote({
  className = "",
  color = "#111111",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden="true">
      <path
        d="M9 21V7.5L20 4.5V18"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="6" cy="22" rx="4" ry="3.2" fill={color} transform="rotate(-18 6 22)" />
      <ellipse cx="17" cy="19" rx="4" ry="3.2" fill={color} transform="rotate(-18 17 19)" />
    </svg>
  );
}

/* ── 마스킹 테이프 ─────────────────────────────────────────── */

type TapeTone = "pink" | "yellow" | "cyan" | "cream";

const TAPE_PATTERN: Record<TapeTone, string> = {
  pink: "repeating-linear-gradient(45deg, #FF8FB8 0 8px, #FFD6E4 8px 16px)",
  yellow: "radial-gradient(#111 1.1px, transparent 1.2px) 0 0 / 8px 8px, #FFE24A",
  cyan: "repeating-linear-gradient(90deg, #5CE1E6 0 9px, #C9F7F8 9px 18px)",
  cream: "repeating-linear-gradient(-45deg, #FFF8E8 0 6px, #FFD6E4 6px 12px)",
};

export function WashiTape({
  tone = "pink",
  className = "",
}: {
  tone?: TapeTone;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 border-2 border-[#111]/15 ${className}`}
      style={{ background: TAPE_PATTERN[tone] }}
    />
  );
}

/* ── 손그림 프로그램·안내 아이콘 ─────────────────────────────── */

export type DoodleIconName =
  | "site"
  | "interview"
  | "write"
  | "collab"
  | "record"
  | "choir"
  | "clip"
  | "free"
  | "stay"
  | "carpool"
  | "partial";

function DoodleFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true" fill="none">
      <g stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

export function DoodleIcon({
  name,
  className = "",
}: {
  name: DoodleIconName;
  className?: string;
}) {
  let art: ReactNode;
  switch (name) {
    case "site":
      art = (
        <>
          <path d="M32 6 L46 24 H38 L50 40 H14 L26 24 H18 Z" fill="#8CE8C0" />
          <path d="M32 40 V54" strokeWidth="6" />
          <path d="M14 54 H50" />
          <path d="M48 12 L50 17 L55 19 L50 21 L48 26 L46 21 L41 19 L46 17 Z" fill="#FFE24A" strokeWidth="3" />
          <path d="M12 18 C8 20 8 26 12 28" strokeWidth="3" />
        </>
      );
      break;
    case "interview":
      art = (
        <>
          <path d="M8 12 H38 V32 H22 L15 39 V32 H8 Z" fill="#FF8FB8" />
          <path d="M27 26 H56 V44 H48 V51 L41 44 H27 Z" fill="#5CE1E6" />
          <path d="M17 21 H28 M17 26 H24" strokeWidth="3.4" />
          <circle cx="38" cy="35" r="2.2" fill={INK} stroke="none" />
          <circle cx="45" cy="35" r="2.2" fill={INK} stroke="none" />
        </>
      );
      break;
    case "write":
      art = (
        <>
          <path d="M12 50 C20 42 25 54 34 46 C40 40 46 44 54 38" strokeWidth="3.5" strokeDasharray="2 6" />
          <path d="M18 44 L42 14 L52 22 L28 52 L16 55 Z" fill="#FFE24A" />
          <path d="M42 14 L47 8 L57 16 L52 22 Z" fill="#FF8FB8" />
          <path d="M28 52 L33 44 L36 47 Z" fill="#FFF8E8" />
          <path d="M22 41 L45 15" strokeWidth="3" />
        </>
      );
      break;
    case "collab":
      art = (
        <>
          <circle cx="24" cy="34" r="16" fill="#FFE24A" />
          <circle cx="42" cy="34" r="16" fill="#5CE1E6" />
          <path d="M17 36 C17 40 20 42 24 42 C27 42 30 40 31 36" strokeWidth="3.2" />
          <path d="M36 36 C36 40 39 42 42 42 C46 42 49 40 50 36" strokeWidth="3.2" />
          <circle cx="19" cy="31" r="2.2" fill={INK} stroke="none" />
          <circle cx="29" cy="31" r="2.2" fill={INK} stroke="none" />
          <circle cx="37" cy="31" r="2.2" fill={INK} stroke="none" />
          <circle cx="47" cy="31" r="2.2" fill={INK} stroke="none" />
          <path d="M33 11 C33 6 39 4 41 8 C43 4 49 6 49 11 C49 16 41 21 41 21 C41 21 33 16 33 11 Z" fill="#FF8FB8" strokeWidth="3" />
        </>
      );
      break;
    case "record":
      art = (
        <>
          <path d="M22 10 C16 20 17 32 24 38 M44 10 C50 20 49 32 42 38" strokeWidth="3" />
          <rect x="23" y="13" width="20" height="28" rx="10" fill="#FF8FB8" />
          <path d="M25 21 H41 M25 27 H41 M25 33 H41" strokeWidth="3" />
          <path d="M33 41 V52 M22 55 H44" strokeWidth="4.5" />
          <path d="M52 12 L54 17 L59 19 L54 21 L52 26 L50 21 L45 19 L50 17 Z" fill="#FFE24A" strokeWidth="2.6" />
        </>
      );
      break;
    case "choir":
      art = (
        <>
          <circle cx="18" cy="30" r="10" fill="#FFE24A" />
          <circle cx="46" cy="30" r="10" fill="#5CE1E6" />
          <circle cx="32" cy="24" r="12" fill="#FF8FB8" />
          <circle cx="15" cy="29" r="1.8" fill={INK} stroke="none" />
          <circle cx="21" cy="29" r="1.8" fill={INK} stroke="none" />
          <circle cx="43" cy="29" r="1.8" fill={INK} stroke="none" />
          <circle cx="49" cy="29" r="1.8" fill={INK} stroke="none" />
          <circle cx="28" cy="23" r="2" fill={INK} stroke="none" />
          <circle cx="36" cy="23" r="2" fill={INK} stroke="none" />
          <ellipse cx="32" cy="31" rx="5" ry="4" fill="#FFF8E8" strokeWidth="3" />
          <path d="M18 39 C16 45 14 50 14 54 M46 39 C48 45 50 50 50 54" strokeWidth="3.5" />
          <path d="M53 8 L53 19 M53 8 L60 6 L60 16" strokeWidth="2.8" />
          <ellipse cx="50" cy="20" rx="3.2" ry="2.5" fill={INK} stroke="none" />
          <ellipse cx="57" cy="17" rx="3.2" ry="2.5" fill={INK} stroke="none" />
        </>
      );
      break;
    case "clip":
      art = (
        <>
          <path d="M9 22 H16 L19 15 H35 L38 22 H55 V50 H9 Z" fill="#5CE1E6" />
          <circle cx="32" cy="36" r="11" fill="#FF8FB8" />
          <circle cx="32" cy="36" r="5.5" fill="#FFF8E8" />
          <path d="M46 14 L48 19 L53 21 L48 23 L46 28 L44 23 L39 21 L44 19 Z" fill="#FFE24A" strokeWidth="2.6" />
          <circle cx="45" cy="27" r="2" fill={INK} stroke="none" />
        </>
      );
      break;
    case "free":
      art = (
        <>
          <path d="M8 22 H56 V42 H8 Z" fill="#FFE24A" />
          <path d="M9 27 H55" strokeWidth="2.6" strokeDasharray="3 5" />
          <path d="M32 23 L35 30 L43 31 L37 36 L39 44 L32 40 L25 44 L27 36 L21 31 L29 30 Z" fill="#FF8FB8" strokeWidth="3.2" />
          <path d="M15 38 H22 M42 38 H49" strokeWidth="2.6" />
        </>
      );
      break;
    case "stay":
      art = (
        <>
          <path d="M9 42 H56 V51 H9 Z" fill="#FF8FB8" />
          <path d="M13 31 C13 25 18 22 23 22 H41 C47 22 52 26 52 32 V42 H13 Z" fill="#FFF8E8" />
          <path d="M13 36 H52" strokeWidth="3" strokeDasharray="2 5" />
          <path d="M22 22 C25 17 31 17 34 22" strokeWidth="3" />
          <path d="M40 12 H47 L43 17 L47 22 H40 L43 17 Z" fill="#5CE1E6" strokeWidth="2.8" />
          <path d="M14 10 L16 14 L20 15 L16 16 L14 20 L12 16 L8 15 L12 14 Z" fill="#FFE24A" strokeWidth="2.4" />
        </>
      );
      break;
    case "carpool":
      art = (
        <>
          <path d="M8 38 L13 26 C14 23 16 22 19 22 H38 C41 22 43 23 45 26 L51 38 Z" fill="#5CE1E6" />
          <path d="M20 27 H30 V34 H16 Z" fill="#FFF8E8" strokeWidth="3" />
          <path d="M34 27 H39 L44 34 H34 Z" fill="#FFF8E8" strokeWidth="3" />
          <path d="M8 37 H56 V47 H8 Z" fill="#FF8FB8" />
          <circle cx="18" cy="48" r="6" fill="#FFE24A" />
          <circle cx="46" cy="48" r="6" fill="#FFE24A" />
          <path d="M53 20 C53 15 59 13 61 17 C63 13 69 15 69 20 C69 25 61 30 61 30 C61 30 53 25 53 20 Z" fill="#FF8FB8" strokeWidth="2.6" transform="translate(-8 -6) scale(0.9)" />
        </>
      );
      break;
    case "partial":
      art = (
        <>
          <rect x="10" y="14" width="44" height="42" rx="6" fill="#FFF8E8" />
          <path d="M10 24 H54" strokeWidth="5" stroke="#FF4D8D" />
          <path d="M21 9 V19 M43 9 V19" strokeWidth="5" />
          <path d="M32 32 L35 39 L42 40 L37 45 L38 52 L32 48 L26 52 L27 45 L22 40 L29 39 Z" fill="#FFE24A" strokeWidth="3" />
          <circle cx="21" cy="35" r="2" fill={INK} stroke="none" />
          <circle cx="43" cy="35" r="2" fill={INK} stroke="none" />
        </>
      );
      break;
    default:
      art = null;
  }
  return (
    <span className={className}>
      <DoodleFrame>{art}</DoodleFrame>
    </span>
  );
}

/* ── 너구리 마스코트 ───────────────────────────────────────── */

function RaccoonHead({ withFace = true }: { withFace?: boolean }) {
  return (
    <g>
      {/* 귀 */}
      <circle cx="70" cy="58" r="26" fill="#B7AEA7" />
      <circle cx="150" cy="58" r="26" fill="#B7AEA7" />
      <circle cx="72" cy="60" r="12" fill="#FF9EBB" stroke="none" />
      <circle cx="148" cy="60" r="12" fill="#FF9EBB" stroke="none" />
      {/* 머리 */}
      <path
        d="M48 96 C48 62 76 42 110 42 C144 42 172 62 172 96 C172 131 146 154 110 154 C74 154 48 131 48 96 Z"
        fill="#B7AEA7"
      />
      {/* 눈가 마스크 */}
      <path
        d="M53 90 C64 74 86 74 100 88 C106 78 114 78 120 88 C134 74 156 74 167 90 C164 110 146 122 125 116 C117 126 103 126 95 116 C74 122 56 110 53 90 Z"
        fill="#2B2521"
        stroke="#111111"
        strokeWidth="4"
      />
      {withFace && (
        <>
          {/* 귀여운 눈 */}
          <circle cx="86" cy="95" r="12" fill="#FFFDF7" stroke="none" />
          <circle cx="134" cy="95" r="12" fill="#FFFDF7" stroke="none" />
          <circle cx="89" cy="97" r="6" fill="#111111" stroke="none" />
          <circle cx="137" cy="97" r="6" fill="#111111" stroke="none" />
          <circle cx="87" cy="94" r="2" fill="#FFFDF7" stroke="none" />
          <circle cx="135" cy="94" r="2" fill="#FFFDF7" stroke="none" />
          {/* 볼 */}
          <ellipse cx="70" cy="116" rx="11" ry="6" fill="#FF8FB8" stroke="none" opacity="0.9" />
          <ellipse cx="150" cy="116" rx="11" ry="6" fill="#FF8FB8" stroke="none" opacity="0.9" />
          {/* 주둥이 */}
          <ellipse cx="110" cy="122" rx="28" ry="22" fill="#FFF8E8" />
          <path d="M110 112 C116 112 121 114 122 119 C122 124 116 127 110 127 C104 127 98 124 98 119 C99 114 104 112 110 112 Z" fill="#111111" stroke="none" />
          <path d="M110 127 V133" strokeWidth="4" />
          <path d="M110 133 C105 141 95 141 91 134" />
          <path d="M110 133 C115 141 125 141 129 134" />
          {/* 수염 점 */}
          <circle cx="82" cy="130" r="2.4" fill="#111111" stroke="none" />
          <circle cx="74" cy="124" r="2.4" fill="#111111" stroke="none" />
          <circle cx="138" cy="130" r="2.4" fill="#111111" stroke="none" />
          <circle cx="146" cy="124" r="2.4" fill="#111111" stroke="none" />
        </>
      )}
    </g>
  );
}

function RaccoonPaw({ cx, cy, flip = false }: { cx: number; cy: number; flip?: boolean }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx="0" cy="0" rx="17" ry="15" fill="#2B2521" />
      <path d="M-8 -9 V-2 M0 -10 V-3 M8 -9 V-2" stroke="#FFFDF7" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function Raccoon({
  pose = "peek",
  className = "",
}: {
  pose?: "peek" | "cheer" | "wave";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 220 230" className={className} aria-hidden="true" fill="none">
      <g stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        {pose === "peek" && (
          <>
            <RaccoonHead />
            <RaccoonPaw cx={74} cy={206} />
            <RaccoonPaw cx={146} cy={206} flip />
          </>
        )}

        {pose === "wave" && (
          <>
            {/* 꼬리 */}
            <path d="M162 164 C206 170 213 124 184 108 C176 104 168 106 164 110" fill="#B7AEA7" />
            <path d="M184 130 C194 126 203 128 208 136 M177 151 C186 147 196 149 202 158" stroke="#2B2521" strokeWidth="10" />
            {/* 몸 */}
            <path d="M64 222 C60 172 78 144 110 144 C142 144 160 172 156 222 Z" fill="#B7AEA7" />
            <ellipse cx="110" cy="196" rx="27" ry="23" fill="#FFF8E8" stroke="none" />
            {/* 손 */}
            <path d="M78 166 C60 158 49 142 52 122" />
            <RaccoonPaw cx={52} cy={118} flip />
            <path d="M144 166 C163 157 173 141 169 120" />
            <RaccoonPaw cx={169} cy={116} />
            <RaccoonHead />
            <path d="M184 92 C184 86 191 84 194 89 C197 84 204 86 204 92 C204 98 194 104 194 104 C194 104 184 98 184 92 Z" fill="#FF8FB8" strokeWidth="4" />
            <path d="M28 84 L31 91 L38 92 L32 97 L34 104 L28 100 L22 104 L24 97 L18 92 L25 91 Z" fill="#FFE24A" strokeWidth="3" />
          </>
        )}

        {pose === "cheer" && (
          <>
            {/* 꼬리 */}
            <path d="M164 206 C214 212 220 168 190 150 C180 144 170 146 164 152" fill="#B7AEA7" />
            <path d="M188 173 C199 168 209 171 214 180 M180 195 C190 190 202 193 208 204" stroke="#2B2521" strokeWidth="10" />
            {/* 몸 */}
            <path d="M62 222 C58 176 78 150 110 150 C142 150 162 176 158 222 Z" fill="#B7AEA7" />
            <ellipse cx="110" cy="200" rx="27" ry="21" fill="#FFF8E8" stroke="none" />
            {/* 양손 위로 */}
            <path d="M76 170 C56 155 42 130 42 104" />
            <RaccoonPaw cx={42} cy={100} />
            <path d="M144 170 C164 155 178 130 178 104" />
            <RaccoonPaw cx={178} cy={100} flip />
            <RaccoonHead />
            {/* 축하 별가루 */}
            <path d="M20 62 L23 69 L30 71 L24 76 L26 83 L20 79 L14 83 L16 76 L10 71 L17 69 Z" fill="#FFE24A" strokeWidth="3" />
            <path d="M196 48 L199 56 L207 58 L200 63 L202 71 L196 67 L190 71 L192 63 L185 58 L193 56 Z" fill="#5CE1E6" strokeWidth="3" />
            <path d="M196 20 C204 22 208 26 209 34 C208 26 211 21 218 20 C211 19 208 15 209 8 C208 15 204 19 196 20 Z" fill="#FF8FB8" strokeWidth="3" />
            <path d="M14 24 C20 25 23 28 24 34 C23 28 26 25 32 24 C26 23 23 20 24 14 C23 20 20 23 14 24 Z" fill="#FF8FB8" strokeWidth="3" />
          </>
        )}
      </g>
    </svg>
  );
}
