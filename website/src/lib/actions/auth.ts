"use server";

import { redirect } from "next/navigation";
import { ROLE_RANK, type AdminRole } from "@/lib/admin-roles";
import { loadAdminContext, type AdminContext } from "@/lib/data/admin-session";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export type AuthenticatedActionClient = AdminContext["supabase"];
type AuthenticatedUser = AdminContext["user"];

// 여기서 redirect()를 던지면 안 된다. 이 함수는 "에러를 반환한다"고 약속한
// requireEditor/requireOwner/requireActiveAdmin의 호출 경로에 있고, 그 호출은
// 대부분 액션의 try/catch 안에 있다. NEXT_REDIRECT 예외가 그 catch에 잡히면
// 로그인 이동이 사라지고 사용자에게는 원인 모를 실패만 반복된다.
// 페이지 진입 시의 redirect는 getAdminContext가 담당한다.
// 실제 인증·권한 조회는 admin-session.ts의 요청 단위 캐시(loadAdminContext)에서
// 한 번만 수행한다.

// 페이지/레이아웃용: 활성 관리자가 아니면 로그인으로 redirect
export async function getAdminContext(): Promise<AdminContext> {
  const ctx = await loadAdminContext();
  if (!ctx) redirect("/admin/login");
  return ctx;
}

// 콘텐츠 변경 액션용: editor 이상 아니면 친화적 에러 반환(redirect 아님)
export async function requireActiveAdmin(): Promise<
  { supabase: AuthenticatedActionClient; user: AuthenticatedUser; role: AdminRole } | { error: string }
> {
  const ctx = await loadAdminContext();
  if (!ctx) return { error: "관리자 권한이 없습니다. 다시 로그인해주세요." };
  return { supabase: ctx.supabase, user: ctx.user, role: ctx.role };
}

export async function requireEditor(): Promise<{ supabase: AuthenticatedActionClient; user: AuthenticatedUser } | { error: string }> {
  const ctx = await loadAdminContext();
  if (!ctx) return { error: "관리자 권한이 없습니다. 다시 로그인해주세요." };
  if (ROLE_RANK[ctx.role] < ROLE_RANK.editor) return { error: "편집 권한이 없습니다. (읽기 전용 계정)" };
  return { supabase: ctx.supabase, user: ctx.user };
}

// 명부 관리 액션용: owner 아니면 에러
export async function requireOwner(): Promise<{ supabase: AuthenticatedActionClient; user: AuthenticatedUser; role: AdminRole } | { error: string }> {
  const ctx = await loadAdminContext();
  if (!ctx) return { error: "관리자 권한이 없습니다. 다시 로그인해주세요." };
  if (ctx.role !== "owner") return { error: "이 작업은 owner만 할 수 있습니다." };
  return { supabase: ctx.supabase, user: ctx.user, role: ctx.role };
}

// 게시판 작성용: pending 포함 활성 회원이면 통과(로그인 안 됐으면 에러, redirect 아님)
export async function requireMember(): Promise<
  { supabase: AuthenticatedActionClient; user: AuthenticatedUser; memberId: number; nickname: string | null } | { error: string }
> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: "서버 설정 오류입니다." };
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const claims = !claimsError ? claimsData?.claims : null;
  const userId = typeof claims?.sub === "string" ? claims.sub : null;
  if (!userId) return { error: "로그인이 필요합니다." };

  const rawEmail = claims && typeof claims.email === "string" ? claims.email : "";
  const email = rawEmail.toLowerCase();
  const user = { id: userId, email: email || null };
  const cols = "id, display_name";
  const seen = new Map<number, { id: number; display_name: string | null }>();
  const byIdResult = supabase
    .from("admin_members")
    .select(cols)
    .eq("user_id", userId)
    .eq("active", true);
  const byEmailResult = email
    ? supabase.from("admin_members").select(cols).eq("email", email).eq("active", true)
    : Promise.resolve({ data: [] as { id: number; display_name: string | null }[] });
  const [{ data: byId }, { data: byEmail }] = await Promise.all([
    byIdResult,
    byEmailResult,
  ]);
  for (const r of (byId ?? []) as { id: number; display_name: string | null }[]) seen.set(r.id, r);
  for (const r of (byEmail ?? []) as { id: number; display_name: string | null }[]) seen.set(r.id, r);
  const row = [...seen.values()].sort((a, b) => a.id - b.id)[0];
  if (!row) return { error: "회원만 작성할 수 있습니다." };
  return { supabase, user, memberId: row.id, nickname: row.display_name ?? null };
}
