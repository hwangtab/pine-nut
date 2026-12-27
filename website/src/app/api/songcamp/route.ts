import { NextRequest, NextResponse } from "next/server";
import { getClientIp, hashIp } from "@/lib/signatures/api/request";
import { jsonErrorResponse } from "@/lib/signatures/api/responses";
import {
  SONGCAMP_OPEN_CHAT_URL,
  isSongcampClosed,
  validateSongcampApplication,
  type SongcampLocale,
} from "@/lib/songcamp";
import { createSupabaseServiceClient } from "@/lib/supabase-service";

export const dynamic = "force-dynamic";

const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const MESSAGES: Record<SongcampLocale, Record<string, string>> = {
  ko: {
    closed: "참가 신청이 마감되었습니다. 늦은 참여는 오픈채팅으로 문의해주세요.",
    invalid: "잘못된 요청입니다.",
    unavailable: "지금은 신청을 받을 수 없습니다. 잠시 뒤 다시 시도해주세요.",
    duplicate: `이 번호로 이미 신청이 접수되었습니다. 내용을 바꾸려면 오픈채팅(${SONGCAMP_OPEN_CHAT_URL})으로 알려주세요.`,
    rateLimited: "짧은 시간에 신청이 여러 번 접수되었습니다. 잠시 뒤 다시 시도해주세요.",
  },
  en: {
    closed: "Applications are closed. For late or on-site participation, please ask in the open chat.",
    invalid: "Invalid request.",
    unavailable: "We can’t take applications right now. Please try again in a moment.",
    duplicate: `An application with this phone number is already in. To change it, please message us in the open chat (${SONGCAMP_OPEN_CHAT_URL}).`,
    rateLimited: "Several applications came from the same connection. Please try again in a little while.",
  },
};

function localeOf(body: Record<string, unknown>): SongcampLocale {
  return body.locale === "en" ? "en" : "ko";
}

function errorResponse(locale: SongcampLocale, key: string, status: number) {
  return jsonErrorResponse(MESSAGES[locale][key], status);
}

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

  // 허니팟: 사람에게는 보이지 않는 칸이 채워졌으면 저장하지 않고 성공한 척 응답한다.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ success: true });
  }

  if (isSongcampClosed()) {
    return errorResponse(locale, "closed", 410);
  }

  const validated = validateSongcampApplication(body);
  if (!validated.ok) {
    return jsonErrorResponse(validated.error, 400);
  }
  const application = validated.value;

  const supabase = createSupabaseServiceClient();
  if (!supabase) return errorResponse(locale, "unavailable", 503);

  const ipHash = hashIp(getClientIp(request));
  const { count, error: rateError } = await supabase
    .from("songcamp_applications")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString());
  if (rateError) {
    console.error("songcamp: rate check failed", rateError.message);
    return errorResponse(locale, "unavailable", 500);
  }
  if ((count ?? 0) >= RATE_LIMIT_MAX) {
    return errorResponse(locale, "rateLimited", 429);
  }

  const { error } = await supabase.from("songcamp_applications").insert({
    locale: application.locale,
    name: application.name,
    phone: application.phone,
    email: application.email,
    roles: application.roles,
    participation_type: application.participationType,
    schedule: application.schedule,
    partial_schedule: application.partialSchedule || null,
    carpool: application.carpool,
    lodging: application.lodging,
    existing_song_url: application.existingSongUrl || null,
    instruments: application.instruments || null,
    interests: application.interests,
    intro: application.intro || null,
    ip_hash: ipHash,
  });

  if (error) {
    if (error.code === "23505") {
      return errorResponse(locale, "duplicate", 409);
    }
    console.error("songcamp: insert failed", error.message);
    return errorResponse(locale, "unavailable", 500);
  }

  return NextResponse.json({ success: true });
}
