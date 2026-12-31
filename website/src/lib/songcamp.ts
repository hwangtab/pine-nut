// 풍천리 송캠프(2027-01-09 ~ 01-10) 공용 상수·검증.
// 이 파일은 클라이언트 번들에도 실린다. 비밀값이나 서버 전용 모듈을 넣지 않는다.

export type SongcampLocale = "ko" | "en";

export const SONGCAMP_KO_PATH = "/songcamp";
export const SONGCAMP_EN_PATH = "/en/songcamp";
export const SONGCAMP_CARPOOL_EVENT_KEY = "songcamp-2027";
export const SONGCAMP_CARPOOL_KO_PATH = "/songcamp/carpool";
export const SONGCAMP_CARPOOL_EN_PATH = "/en/songcamp/carpool";

export const SONGCAMP_START = new Date("2027-01-09T00:00:00+09:00");
export const SONGCAMP_END = new Date("2027-01-10T23:59:59+09:00");
/** 이 시각 이후로는 신청을 받지 않는다. */
export const SONGCAMP_CLOSE_AT = new Date("2027-01-07T23:59:59+09:00");

/** 신청 정보 보관 종료일. 이 날짜가 지나면 관리자가 신청자 정보를 파기한다. */
export const SONGCAMP_DATA_RETENTION_END = "2027-02-28";

export const SONGCAMP_ORG_URL = "https://alf.seoul.kr/";
export const SONGCAMP_OPEN_CHAT_URL = "https://open.kakao.com/o/gOmnoUHi";
export const SONGCAMP_STUDIO_URL = "https://studionol.co.kr/";

export function isSongcampClosed(now: Date = new Date()): boolean {
  return now.getTime() >= SONGCAMP_CLOSE_AT.getTime();
}

export function isSongcampOver(now: Date = new Date()): boolean {
  return now.getTime() > SONGCAMP_END.getTime();
}

export interface SongcampOption {
  value: string;
  ko: string;
  en: string;
}

/** 포스터의 원형 스탬프 — “누구나 참여 가능”. 히어로·신청서·완료 화면·OG에서 함께 쓴다. */
export const SONGCAMP_STAMP: Record<SongcampLocale, [string, string]> = {
  ko: ["누구나", "참여 가능"],
  en: ["ANYONE", "CAN JOIN"],
};

export const ROLE_OPTIONS: SongcampOption[] = [
  { value: "vocal", ko: "보컬", en: "Vocals" },
  { value: "guitar", ko: "기타", en: "Guitar" },
  { value: "bass", ko: "베이스", en: "Bass" },
  { value: "drums", ko: "드럼", en: "Drums" },
  { value: "keys", ko: "건반", en: "Keys" },
  { value: "strings_winds", ko: "현악·관악", en: "Strings / Winds" },
  { value: "composition", ko: "작곡·편곡", en: "Songwriting / Arranging" },
  { value: "recording", ko: "레코딩·믹싱", en: "Recording / Mixing" },
  { value: "video", ko: "영상 촬영·편집", en: "Video & Editing" },
  { value: "photo", ko: "사진 촬영", en: "Photography" },
  { value: "visual_art", ko: "그림·시각예술", en: "Visual Art / Drawing" },
  { value: "choir", ko: "합창", en: "Choir" },
  { value: "other", ko: "그 밖의 역할", en: "Something else" },
];

export const INTEREST_OPTIONS: SongcampOption[] = [
  { value: "logging_site", ko: "벌목 현장 방문", en: "Logging site visit" },
  { value: "interviews", ko: "주민 인터뷰", en: "Resident interviews" },
  { value: "songwriting", ko: "작곡·편곡", en: "Writing & arranging" },
  { value: "collaboration", ko: "연주자 협업", en: "Playing with others" },
  { value: "field_recording", ko: "현장 레코딩", en: "Field recording" },
  { value: "choir", ko: "「우리가 나무다」 합창 녹음", en: "“We Are the Trees” choir recording" },
  { value: "live_clip", ko: "라이브 클립 촬영", en: "Live clip shoot" },
  { value: "release", ko: "음원 발매 준비", en: "Releasing the music" },
];

export const PARTICIPATION_TYPE_OPTIONS: SongcampOption[] = [
  { value: "existing", ko: "이미 만든 곡을 가져와요", en: "I’ll bring a song I’ve already made" },
  { value: "new", ko: "현장에서 새로 시작해요", en: "I’ll start something new on site" },
  { value: "both", ko: "둘 다 해요", en: "Both" },
];

export const SCHEDULE_OPTIONS: SongcampOption[] = [
  { value: "both", ko: "이틀 모두 참여", en: "Both days" },
  { value: "day1", ko: "1월 9일(토)만", en: "Jan 9 (Sat) only" },
  { value: "day2", ko: "1월 10일(일)만", en: "Jan 10 (Sun) only" },
  { value: "partial", ko: "일부 시간만 참여", en: "Only part of the camp" },
];

export const CARPOOL_OPTIONS: SongcampOption[] = [
  { value: "yes", ko: "이용해요", en: "Yes" },
  { value: "no", ko: "이용하지 않아요", en: "No" },
  { value: "undecided", ko: "아직 모르겠어요", en: "Not sure yet" },
];

export const LODGING_OPTIONS: SongcampOption[] = [
  { value: "yes", ko: "숙박이 필요해요", en: "I need a place to stay" },
  { value: "no", ko: "숙박은 필요 없어요", en: "I don’t need lodging" },
];

export type ParticipationType = "existing" | "new" | "both";
export type SongcampSchedule = "both" | "day1" | "day2" | "partial";
export type SongcampCarpool = "yes" | "no" | "undecided";
export type SongcampLodging = "yes" | "no";

export interface SongcampApplicationValues {
  locale: SongcampLocale;
  name: string;
  phone: string;
  email: string;
  roles: string[];
  participationType: ParticipationType;
  schedule: SongcampSchedule;
  partialSchedule: string;
  carpool: SongcampCarpool;
  lodging: SongcampLodging;
  existingSongUrl: string;
  instruments: string;
  interests: string[];
  intro: string;
  consent: true;
}

export interface SongcampApplicationRecord extends SongcampApplicationValues {
  id: number;
  createdAt: string;
}

export type SongcampValidationResult =
  | { ok: true; value: SongcampApplicationValues }
  | { ok: false; error: string };

const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF]/g;

function cleanText(raw: unknown, maxLength: number): string {
  if (typeof raw !== "string") return "";
  return raw.normalize("NFKC").replace(INVISIBLE, "").trim().slice(0, maxLength);
}

function singleLine(raw: unknown, maxLength: number): string {
  return cleanText(raw, maxLength).replace(/\s+/g, " ");
}

function cleanStringArray(raw: unknown, allowed: Set<string>, maxItems: number): string[] {
  if (!Array.isArray(raw)) return [];
  const picked = new Set<string>();
  for (const item of raw) {
    if (typeof item === "string" && allowed.has(item)) picked.add(item);
    if (picked.size >= maxItems) break;
  }
  return [...picked];
}

/** 전각 숫자·국가번호(+82)를 정리한다. 한국 휴대전화가 아니면 국제 번호(8~15자리)로 받는다. */
export function normalizeSongcampPhone(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let digits = raw.normalize("NFKC").replace(/\D/g, "");
  if (digits.startsWith("82")) {
    digits = `0${digits.slice(2).replace(/^0/, "")}`;
  }
  if (/^01[016789]\d{7,8}$/.test(digits)) return digits;
  // 국내 유선 등 0으로 시작하는 번호
  if (/^0\d{8,10}$/.test(digits)) return digits;
  // 해외 번호 — 국가번호를 포함해 8~15자리
  if (/^[1-9]\d{7,14}$/.test(digits)) return digits;
  return null;
}

export function formatSongcampPhone(phone: string): string {
  if (/^01\d{8,9}$/.test(phone)) {
    return phone.length === 11
      ? `${phone.slice(0, 3)}-${phone.slice(3, 7)}-${phone.slice(7)}`
      : `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`;
  }
  if (/^0\d{8,10}$/.test(phone) && phone.startsWith("02")) {
    return phone.length === 10
      ? `${phone.slice(0, 2)}-${phone.slice(2, 6)}-${phone.slice(6)}`
      : `${phone.slice(0, 2)}-${phone.slice(2, 5)}-${phone.slice(5)}`;
  }
  if (/^0\d{9,10}$/.test(phone)) {
    return `${phone.slice(0, 3)}-${phone.slice(3, phone.length === 10 ? 6 : 7)}-${phone.slice(phone.length === 10 ? 6 : 7)}`;
  }
  return phone;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const KO_ERRORS = {
  invalidBody: "잘못된 요청입니다.",
  name: "이름을 확인해주세요.",
  phone: "연락처를 확인해주세요.",
  email: "이메일 주소를 확인해주세요.",
  roles: "역할을 하나 이상 골라주세요.",
  participationType: "참여 방식을 골라주세요.",
  schedule: "참여 가능한 일정을 골라주세요.",
  partialSchedule: "참여 가능한 시간을 적어주세요.",
  carpool: "카풀 이용 여부를 골라주세요.",
  lodging: "숙박 필요 여부를 골라주세요.",
  consent: "개인정보 수집·이용에 동의해주세요.",
};

const EN_ERRORS: typeof KO_ERRORS = {
  invalidBody: "Invalid request.",
  name: "Please check your name.",
  phone: "Please check your phone number.",
  email: "Please check your email address.",
  roles: "Please choose at least one role.",
  participationType: "Please choose how you’d like to take part.",
  schedule: "Please choose when you can join.",
  partialSchedule: "Please tell us when you can be there.",
  carpool: "Please choose a carpool option.",
  lodging: "Please choose a lodging option.",
  consent: "Please agree to the collection and use of your personal information.",
};

export function songcampError(locale: SongcampLocale, key: keyof typeof KO_ERRORS): string {
  return (locale === "en" ? EN_ERRORS : KO_ERRORS)[key];
}

/**
 * 신청 본문을 검증한다. body 는 신뢰할 수 없는 JSON 이라고 가정한다.
 * 역할·관심사는 허용 목록에 있는 값만 남긴다.
 */
export function validateSongcampApplication(body: unknown): SongcampValidationResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, error: KO_ERRORS.invalidBody };
  }
  const raw = body as Record<string, unknown>;
  const locale: SongcampLocale = raw.locale === "en" ? "en" : "ko";
  const fail = (key: keyof typeof KO_ERRORS): SongcampValidationResult => ({
    ok: false,
    error: songcampError(locale, key),
  });

  const name = singleLine(raw.name, 40);
  if (name.length < 1) return fail("name");

  const phone = normalizeSongcampPhone(raw.phone);
  if (!phone) return fail("phone");

  const email = singleLine(raw.email, 120).toLowerCase();
  if (email.length > 120 || !EMAIL_RE.test(email)) return fail("email");

  const roles = cleanStringArray(
    raw.roles,
    new Set(ROLE_OPTIONS.map((o) => o.value)),
    ROLE_OPTIONS.length,
  );
  if (roles.length === 0) return fail("roles");

  const participationType = raw.participationType;
  if (participationType !== "existing" && participationType !== "new" && participationType !== "both") {
    return fail("participationType");
  }

  const schedule = raw.schedule;
  if (schedule !== "both" && schedule !== "day1" && schedule !== "day2" && schedule !== "partial") {
    return fail("schedule");
  }

  const partialSchedule = schedule === "partial" ? cleanText(raw.partialSchedule, 200) : "";
  if (schedule === "partial" && partialSchedule.length === 0) return fail("partialSchedule");

  const carpool = raw.carpool;
  if (carpool !== "yes" && carpool !== "no" && carpool !== "undecided") return fail("carpool");

  const lodging = raw.lodging;
  if (lodging !== "yes" && lodging !== "no") return fail("lodging");

  if (raw.consent !== true) return fail("consent");

  const existingSongUrl = singleLine(raw.existingSongUrl, 500);
  if (existingSongUrl && !/^https?:\/\//i.test(existingSongUrl)) {
    return {
      ok: false,
      error:
        locale === "en"
          ? "Please enter the song link starting with http:// or https://."
          : "곡 링크는 http:// 또는 https://로 시작해주세요.",
    };
  }

  const interests = cleanStringArray(
    raw.interests,
    new Set(INTEREST_OPTIONS.map((o) => o.value)),
    INTEREST_OPTIONS.length,
  );

  return {
    ok: true,
    value: {
      locale,
      name,
      phone,
      email,
      roles,
      participationType,
      schedule,
      partialSchedule,
      carpool,
      lodging,
      existingSongUrl,
      instruments: cleanText(raw.instruments, 300),
      interests,
      intro: cleanText(raw.intro, 1000),
      consent: true,
    },
  };
}

export function optionLabel(
  options: SongcampOption[],
  value: string,
  locale: SongcampLocale,
): string {
  const found = options.find((option) => option.value === value);
  if (!found) return value;
  return locale === "en" ? found.en : found.ko;
}

export function optionLabels(
  options: SongcampOption[],
  values: string[],
  locale: SongcampLocale,
): string {
  return values.map((value) => optionLabel(options, value, locale)).join(", ");
}
