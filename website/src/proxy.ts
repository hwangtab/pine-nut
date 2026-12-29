import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { isAdminRole } from "@/lib/admin-roles";

type PendingCookie = {
  name: string;
  value: string;
  options?: CookieOptions;
};

function isDeletingCookie({ value, options }: PendingCookie): boolean {
  if (value === "") return true;
  if (options?.maxAge !== undefined && options.maxAge <= 0) return true;
  if (options?.expires instanceof Date && options.expires.getTime() <= Date.now()) return true;
  return false;
}

function applyCookiesToResponse(
  response: NextResponse,
  pendingCookies: PendingCookie[],
): NextResponse {
  pendingCookies.forEach(({ name, value, options }) =>
    response.cookies.set(name, value, options),
  );
  return response;
}

/**
 * 이번 요청을 처리하는 서버 컴포넌트들이 갱신된 세션 쿠키를 읽을 수 있도록
 * request.headers의 Cookie 헤더에도 pendingCookies를 반영한다.
 *
 * 응답 Set-Cookie에만 실어 보내면, 같은 요청 안에서 proxy가 토큰을 갱신했더라도
 * layout/page는 옛 쿠키로 Supabase 클라이언트를 만든다. 그러면 refresh가 한 번 더
 * 발생하고 refresh token rotation 환경에서 두 번째 갱신이 실패해 간헐적 강제
 * 로그아웃이 생긴다. (기존 구현이 request.cookies.set으로 막던 문제)
 */
function mergeCookiesIntoRequestHeaders(
  request: NextRequest,
  pendingCookies: PendingCookie[],
): Headers {
  const headers = new Headers(request.headers);

  // 헤더 위조 방지: 클라이언트가 보낸 값은 항상 제거하고, 검증된 결과만 넣는다.
  headers.delete("x-admin-role");

  if (pendingCookies.length > 0) {
    const cookieMap = new Map<string, string>();
    for (const part of (request.headers.get("cookie") ?? "").split(";")) {
      const index = part.indexOf("=");
      if (index <= 0) continue;
      cookieMap.set(part.slice(0, index).trim(), part.slice(index + 1).trim());
    }
    for (const cookie of pendingCookies) {
      if (isDeletingCookie(cookie)) cookieMap.delete(cookie.name);
      else cookieMap.set(cookie.name, cookie.value);
    }
    const cookieHeader = [...cookieMap.entries()]
      .map(([name, value]) => `${name}=${value}`)
      .join("; ");
    if (cookieHeader) headers.set("cookie", cookieHeader);
    else headers.delete("cookie");
  }

  return headers;
}

/**
 * Supabase가 갱신한 세션 쿠키와 검증된 관리자 역할 헤더를 응답에 실어 보낸다.
 */
function buildResponse(
  request: NextRequest,
  role: "owner" | "editor" | "viewer" | null,
  pendingCookies: PendingCookie[],
): NextResponse {
  const requestHeaders = mergeCookiesIntoRequestHeaders(request, pendingCookies);
  if (role) requestHeaders.set("x-admin-role", role);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  return applyCookiesToResponse(response, pendingCookies);
}

function redirectPreservingCookies(
  pathname: string,
  request: NextRequest,
  pendingCookies: PendingCookie[],
) {
  const redirect = NextResponse.redirect(new URL(pathname, request.url));
  return applyCookiesToResponse(redirect, pendingCookies);
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isAdminPublicPage = pathname === "/admin/login" || pathname === "/admin/signup";

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    if (!isAdminPublicPage) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next({ request });
  }

  const pendingCookies: PendingCookie[] = [];
  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach((cookie) => pendingCookies.push(cookie));
      },
    },
  });

  // getClaims()는 비대칭 서명 키 프로젝트에서 Auth 서버 왕복 없이 JWKS(캐시)로
  // 로컬 검증한다. 대칭 키면 내부적으로 getUser()로 폴백하므로 기존과 동일하다.
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = !claimsError && claimsData?.claims?.sub ? claimsData.claims.sub : null;

  if (!userId && !isAdminPublicPage) {
    return redirectPreservingCookies("/login", request, pendingCookies);
  }

  if (!userId) {
    return buildResponse(request, null, pendingCookies);
  }

  // 활성 관리자 여부 + 역할을 한 번의 RPC로 함께 판정한다(예전에는
  // is_active_admin RPC + layout의 admin_role RPC로 2회였다).
  const { data: roleData, error: roleError } = await supabase.rpc("admin_role");
  const role = !roleError && isAdminRole(roleData) ? roleData : null;
  const canAccessAdmin = role !== null;

  if (isAdminPublicPage) {
    return canAccessAdmin
      ? redirectPreservingCookies("/admin", request, pendingCookies)
      : buildResponse(request, null, pendingCookies);
  }

  if (!canAccessAdmin) {
    // 로그인했지만 관리자(기획단)가 아닌 일반 회원 → 마이페이지로
    return redirectPreservingCookies("/mypage", request, pendingCookies);
  }

  return buildResponse(request, role, pendingCookies);
}

export const config = {
  matcher: ["/admin/:path*"],
};
