const WAVEFORM = [
  6, 3, 12, 5, 18, 8, 4, 14, 9, 3, 16, 7, 22, 10, 5, 13, 6, 19, 9, 4, 11, 15, 7, 20,
  8, 5, 17, 10, 3, 14, 6, 12, 21, 9, 4, 16, 8, 13, 5, 18, 7, 11, 3, 15, 9, 6, 19, 8,
];

/**
 * 나이테와 레코드판의 홈을 겹친 모티프. 원판만 아주 천천히 돌고 가운데 글자는 고정한다.
 * 장식용이므로 스크린리더에서는 숨긴다.
 */
export default function SongcampMotif({
  top,
  center,
  bottom,
}: {
  top: string;
  center: string;
  bottom: string;
}) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[430px]">
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full motion-safe:animate-[spin_120s_linear_infinite]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="songcamp-disc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C75000" />
            <stop offset="68%" stopColor="#A94605" />
            <stop offset="100%" stopColor="#7E3507" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="210" r="205" fill="none" stroke="#FFFDF7" strokeOpacity="0.16" />
        <circle cx="210" cy="210" r="193" fill="none" stroke="#D4A843" strokeOpacity="0.5" strokeWidth="1.5" />

        {WAVEFORM.map((height, index) => {
          const angle = (index / WAVEFORM.length) * Math.PI * 2;
          const r1 = 140;
          const r2 = r1 + height;
          return (
            <line
              key={index}
              x1={210 + Math.cos(angle) * r1}
              y1={210 + Math.sin(angle) * r1}
              x2={210 + Math.cos(angle) * r2}
              y2={210 + Math.sin(angle) * r2}
              stroke="#F0B56A"
              strokeOpacity={index % 3 === 0 ? "0.9" : "0.48"}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          );
        })}

        <circle cx="210" cy="210" r="128" fill="none" stroke="#FFFDF7" strokeOpacity="0.2" />
        <circle cx="210" cy="210" r="118" fill="none" stroke="#FFFDF7" strokeOpacity="0.12" strokeDasharray="2 7" />
        <circle cx="210" cy="210" r="104" fill="none" stroke="#D4A843" strokeOpacity="0.28" />
        <circle cx="210" cy="210" r="91" fill="none" stroke="#FFFDF7" strokeOpacity="0.14" />
        <circle cx="210" cy="210" r="80" fill="none" stroke="#D4A843" strokeOpacity="0.24" />

        <circle cx="210" cy="210" r="62" fill="url(#songcamp-disc)" stroke="#F0B56A" strokeOpacity="0.55" />
        <circle cx="210" cy="210" r="54" fill="none" stroke="#FFFDF7" strokeOpacity="0.28" strokeDasharray="1 5" />
        <circle cx="210" cy="210" r="7" fill="#1E3317" stroke="#FFFDF7" strokeOpacity="0.6" strokeWidth="2" />

        {Array.from({ length: 48 }, (_, index) => {
          const angle = (index / 48) * Math.PI * 2;
          const long = index % 4 === 0;
          const r1 = long ? 196 : 199;
          const r2 = 205;
          return (
            <line
              key={`tick-${index}`}
              x1={210 + Math.cos(angle) * r1}
              y1={210 + Math.sin(angle) * r1}
              x2={210 + Math.cos(angle) * r2}
              y2={210 + Math.sin(angle) * r2}
              stroke="#FFFDF7"
              strokeOpacity={long ? "0.55" : "0.22"}
              strokeWidth={long ? "1.6" : "1"}
            />
          );
        })}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center text-[#FFFDF7]">
        <span className="text-[9px] font-bold tracking-[0.3em] text-[#F0B56A] sm:text-[10px]">
          {top}
        </span>
        <span className="mt-2 whitespace-pre-line font-serif-display text-2xl font-bold leading-[1.08] sm:text-3xl lg:text-[2.1rem]">
          {center}
        </span>
        <span className="mt-3 text-[9px] font-bold tracking-[0.18em] text-[#FFFDF7]/80 sm:text-[10px]">
          {bottom}
        </span>
      </div>
    </div>
  );
}
