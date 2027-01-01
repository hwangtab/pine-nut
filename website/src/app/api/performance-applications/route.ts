import { NextRequest, NextResponse } from "next/server";
import { normalizeCarpoolPhone } from "@/lib/carpool";
import { getClientIp, hashIp } from "@/lib/signatures/api/request";
import { jsonErrorResponse } from "@/lib/signatures/api/responses";
import { GENRE_OPTIONS, NAMUDA_OPEN_CHAT_URL, NAMUDA_SERIES_KEY } from "@/lib/namuda";
import { createSupabaseServiceClient } from "@/lib/supabase-service";

export const dynamic = "force-dynamic";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

type Locale = "ko" | "en";

const MESSAGES: Record<Locale, Record<string, string>> = {
  ko: {
    invalid: "잘못된 요청입니다.",
    unavailable: "지금은 신청을 받을 수 없습니다. 잠시 뒤 다시 시도해주세요.",
    notFound: "신청할 회차를 찾을 수 없습니다.",
    notOpen: "이 회차는 아직 신청 기간이 아닙니다.",
    closed: "이 회차의 출연 신청이 마감되었습니다.",
    teamName: "팀 이름을 확인해주세요.",
    contactName: "대표자 이름을 확인해주세요.",
    phone: "휴대전화 번호를 확인해주세요.",
    email: "이메일 주소를 확인해주세요.",
    genre: "공연 종류를 골라주세요.",
    memberCount: "팀 인원을 확인해주세요.",
    mealCount: "식사 인원을 확인해주세요.",
    links: "링크는 500자 이내로 적어주세요.",
    intro: "팀 소개와 공연 계획을 적어주세요.",
    needs: "준비 요청은 500자 이내로 적어주세요.",
    consent: "개인정보 수집·이용에 동의해주세요.",
    duplicate: `이 번호로 이 회차에 이미 신청이 접수되었습니다. 내용 변경은 오픈채팅(${NAMUDA_OPEN_CHAT_URL})으로 알려주세요.`,
    rateLimited: "짧은 시간에 신청이 여러 번 접수되었습니다. 잠시 뒤 다시 시도해주세요.",
  },
  en: {
    invalid: "Invalid request.",
    unavailable: "We can’t take applications right now. Please try again in a moment.",
    notFound: "We couldn’t find that session.",
    notOpen: "Applications for this session are not open yet.",
    closed: "Applications for this session are closed.",
    teamName: "Please check your team name.",
    contactName: "Please check the contact name.",
    phone: "Please check your phone number.",
    email: "Please check your email address.",
    genre: "Please choose a performance type.",
    memberCount: "Please check the number of team members.",
    mealCount: "Please check the number of meals needed.",
    links: "Please keep links under 500 characters.",
    intro: "Please tell us about your team and what you’ll perform.",
    needs: "Please keep requests under 500 characters.",
    consent: "Please agree to the collection and use of your personal information.",
    duplicate: `An application for this session is already in with this phone number. To change it, please message us in the open chat (${NAMUDA_OPEN_CHAT_URL}).`,
    rateLimited: "Several applications came from the same connection. Please try again in a little while.",
  },
};

function localeOf(body: Record<string, unknown>): Locale {
  return body.locale === "en" ? "en" : "ko";
}

function cleanText(raw: unknown, maxLength: number): string {
  if (typeof raw !== "string") return "";
  return raw.normalize("NFKC").trim().slice(0, maxLength);
}

function singleLine(raw: unknown, maxLength: number): string {
  return cleanText(raw, maxLength).replace(/\s+/g, " ");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonErrorResponse(MESSAGES.ko.invalid, 400);
  }

  const locale = localeOf(body);
  const msg = (key: string) => MESSAGES[locale][key];

  // 허니팟: 사람에게는 보이지 않는 칸이 채워졌으면 저장하지 않고 성공한 척 응답한다.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ success: true });
  }

  const occurrenceId =
    typeof body.occurrenceId === "number" && Number.isInteger(body.occurrenceId)
      ? body.occurrenceId
      : NaN;
  if (!Number.isInteger(occurrenceId)) return jsonErrorResponse(msg("notFound"), 400);

  const teamName = singleLine(body.teamName, 80);
  if (!teamName) return jsonErrorResponse(msg("teamName"), 400);
  const contactName = singleLine(body.contactName, 40);
  if (!contactName) return jsonErrorResponse(msg("contactName"), 400);
  const phone = typeof body.phone === "string" ? normalizeCarpoolPhone(body.phone) : null;
  if (!phone) return jsonErrorResponse(msg("phone"), 400);

  const emailRaw = singleLine(body.email, 120).toLowerCase();
  if (emailRaw && !EMAIL_RE.test(emailRaw)) return jsonErrorResponse(msg("email"), 400);

  const genre = typeof body.genre === "string" ? body.genre : "";
  if (!GENRE_OPTIONS.some((option) => option.value === genre)) {
    return jsonErrorResponse(msg("genre"), 400);
  }

  const memberCount = body.memberCount;
  if (
    typeof memberCount !== "number" ||
    !Number.isInteger(memberCount) ||
    memberCount < 1 ||
    memberCount > 30
  ) {
    return jsonErrorResponse(msg("memberCount"), 400);
  }
  const mealCount = body.mealCount;
  if (
    typeof mealCount !== "number" ||
    !Number.isInteger(mealCount) ||
    mealCount < 0 ||
    mealCount > 30
  ) {
    return jsonErrorResponse(msg("mealCount"), 400);
  }

  const links = singleLine(body.links, 500);
  if (typeof body.links === "string" && cleanText(body.links, 2000).length > 500) {
    return jsonErrorResponse(msg("links"), 400);
  }
  const intro = cleanText(body.intro, 1000);
  if (!intro) return jsonErrorResponse(msg("intro"), 400);
  if (typeof body.intro === "string" && cleanText(body.intro, 5000).length > 1000) {
    return jsonErrorResponse(msg("intro"), 400);
  }
  const needs = cleanText(body.needs, 500);
  if (typeof body.needs === "string" && cleanText(body.needs, 5000).length > 500) {
    return jsonErrorResponse(msg("needs"), 400);
  }
  if (body.consent !== true) return jsonErrorResponse(msg("consent"), 400);

  const supabase = createSupabaseServiceClient();
  if (!supabase) return jsonErrorResponse(msg("unavailable"), 503);

  const { data: occurrenceData, error: occurrenceError } = await supabase
    .from("performance_occurrences")
    .select("id, series_key, application_opens_at, application_closes_at, capacity, active")
    .eq("id", occurrenceId)
    .eq("series_key", NAMUDA_SERIES_KEY)
    .maybeSingle();
  if (occurrenceError) {
    console.error("performance applications: occurrence fetch failed", occurrenceError.message);
    return jsonErrorResponse(msg("unavailable"), 500);
  }
  const occurrence = occurrenceData as
    | {
        id: number;
        application_opens_at: string;
        application_closes_at: string;
      }
    | null;
  if (!occurrence || (occurrenceData as { active?: boolean }).active !== true) {
    return jsonErrorResponse(msg("notFound"), 404);
  }
  const now = Date.now();
  if (now < new Date(occurrence.application_opens_at).getTime()) {
    return jsonErrorResponse(msg("notOpen"), 403);
  }
  if (now >= new Date(occurrence.application_closes_at).getTime()) {
    return jsonErrorResponse(msg("closed"), 410);
  }

  const ipHash = hashIp(getClientIp(request));
  const { count, error: rateError } = await supabase
    .from("performance_applications")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", new Date(now - RATE_LIMIT_WINDOW_MS).toISOString());
  if (rateError) {
    console.error("performance applications: rate check failed", rateError.message);
    return jsonErrorResponse(msg("unavailable"), 500);
  }
  if ((count ?? 0) >= RATE_LIMIT_MAX) {
    return jsonErrorResponse(msg("rateLimited"), 429);
  }

  const { error: insertError } = await supabase.from("performance_applications").insert({
    occurrence_id: occurrenceId,
    locale,
    team_name: teamName,
    contact_name: contactName,
    phone,
    email: emailRaw || null,
    genre,
    member_count: memberCount,
    meal_count: mealCount,
    links: links || null,
    intro,
    needs: needs || null,
    ip_hash: ipHash,
  });
  if (insertError) {
    if (insertError.code === "23505") {
      return jsonErrorResponse(msg("duplicate"), 409);
    }
    console.error("performance applications: insert failed", insertError.message);
    return jsonErrorResponse(msg("unavailable"), 500);
  }

  return NextResponse.json({ success: true });
}
