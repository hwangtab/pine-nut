// 매주 토요일 ‘우리가 나무다’ 문화제 출연 신청 공용 상수.
// 이 파일은 클라이언트 번들에도 실린다. 서버 전용 값을 넣지 않는다.

export const NAMUDA_SERIES_KEY = "uri-ga-namuda";
export const NAMUDA_KO_PATH = "/concert/namuda";
export const NAMUDA_EN_PATH = "/en/concert/namuda";
export const NAMUDA_OPEN_CHAT_URL = "https://open.kakao.com/o/gOmnoUHi";
export const NAMUDA_DATA_RETENTION_END = "2027-03-31";

export type PerformanceStatus = "submitted" | "confirmed" | "waitlisted" | "declined";

export interface NamudaGenreOption {
  value: string;
  ko: string;
  en: string;
}

export const GENRE_OPTIONS: NamudaGenreOption[] = [
  { value: "music", ko: "음악·노래", en: "Music / Vocals" },
  { value: "band", ko: "밴드·앙상블", en: "Band / Ensemble" },
  { value: "dance", ko: "춤·움직임", en: "Dance / Movement" },
  { value: "theatre", ko: "연극·퍼포먼스", en: "Theatre / Performance" },
  { value: "poetry", ko: "시·낭독", en: "Poetry / Reading" },
  { value: "other", ko: "그 밖의 공연", en: "Something else" },
];

export const PERFORMANCE_STATUS_OPTIONS: { value: PerformanceStatus; label: string }[] = [
  { value: "submitted", label: "검토 중" },
  { value: "confirmed", label: "확정" },
  { value: "waitlisted", label: "대기" },
  { value: "declined", label: "제외" },
];

export function genreLabel(value: string, locale: "ko" | "en"): string {
  const found = GENRE_OPTIONS.find((option) => option.value === value);
  if (!found) return value;
  return locale === "en" ? found.en : found.ko;
}

export interface NamudaOccurrence {
  id: number;
  startsAt: string;
  venueName: string;
  venueAddress: string | null;
  capacity: number;
  applicationOpensAt: string;
  applicationClosesAt: string;
  lineupPublished: boolean;
  notes: string | null;
}

export interface NamudaLineup {
  occurrenceId: number;
  teamName: string;
  genre: string;
  slotLabel: string | null;
}
