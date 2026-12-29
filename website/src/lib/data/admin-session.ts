import { cache } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isAdminRole, ROLE_RANK, type AdminRole } from "@/lib/admin-roles";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export interface AdminContext {
  supabase: SupabaseClient;
  /** 세션 JWT claims에서 꺼낸 최소 사용자 정보(호출부는 id/email만 사용한다). */
  user: { id: string; email: string | null };
  role: AdminRole;
  member: { id: number; email: string; displayName: string | null };
}

interface AdminMemberCandidate {
  id: number;
  email: string;
  display_name: string | null;
  role: string;
}

type RankedAdminMemberCandidate = AdminMemberCandidate & { role: AdminRole };

function pickHighestAdminMember(
  rows: AdminMemberCandidate[],
): RankedAdminMemberCandidate | null {
  return (
    rows
      .filter((row): row is RankedAdminMemberCandidate => isAdminRole(row.role))
      .sort((a, b) => ROLE_RANK[b.role] - ROLE_RANK[a.role] || a.id - b.id)[0] ??
    null
  );
}

/**
 * 요청 단위로 관리자 컨텍스트를 한 번만 계산한다.
 *
 * 예전에는 proxy(인증 2회) + layout(인증 2회) + page(getAdminContext: 인증 3회)가
 * 같은 요청에서 각자 auth.getUser()/admin_role()/admin_members 조회를 반복해
 * 페이지 이동 한 번에 7~9번의 Supabase 왕복이 발생했다. React.cache로 감싸면
 * layout과 page(그리고 한 요청 안의 여러 서버 컴포넌트)가 같은 결과를 공유한다.
 * 서버 액션은 별도 요청이므로 각자의 요청에서 한 번 계산된다.
 *
 * 세션 검증은 proxy와 같은 getClaims()를 쓴다 — 프로젝트가 비대칭 서명 키(ES256)
 * 이므로 Auth 서버 왕복 없이 로컬 JWKS 검증으로 사용자 id/email을 얻고,
 * admin_members 조회 1왕복(병렬 2쿼리)만 네트워크로 나간다.
 */
export const loadAdminContext = cache(async (): Promise<AdminContext | null> => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const claims = !claimsError ? claimsData?.claims : null;
  const userId = typeof claims?.sub === "string" ? claims.sub : null;
  if (!userId) return null;

  const rawEmail = claims && typeof claims.email === "string" ? claims.email : "";
  const email = rawEmail.toLowerCase();
  const user = { id: userId, email: email || null };
  const cols = "id, email, display_name, role";

  // user_id 조회와 email 조회를 병렬로 보낸다 — 예전에는 순차라 왕복이 2배였다.
  const [userRowsResult, emailRowsResult] = await Promise.all([
    supabase
      .from("admin_members")
      .select(cols)
      .eq("user_id", userId)
      .eq("active", true),
    email
      ? supabase
          .from("admin_members")
          .select(cols)
          .eq("email", email)
          .eq("active", true)
      : Promise.resolve({ data: [] as AdminMemberCandidate[], error: null }),
  ]);
  if (userRowsResult.error || emailRowsResult.error) return null;

  const candidates = new Map<number, AdminMemberCandidate>();
  for (const row of [
    ...((userRowsResult.data ?? []) as AdminMemberCandidate[]),
    ...((emailRowsResult.data ?? []) as AdminMemberCandidate[]),
  ]) {
    candidates.set(row.id, row);
  }

  const data = pickHighestAdminMember([...candidates.values()]);
  if (!data) return null;

  return {
    supabase,
    user,
    role: data.role,
    member: { id: data.id, email: data.email, displayName: data.display_name ?? null },
  };
});
