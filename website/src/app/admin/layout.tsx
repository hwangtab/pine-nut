import { headers } from "next/headers";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { isAdminRole } from "@/lib/admin-roles";

export const metadata = {
  title: "관리자 — 풍천리를 지켜주세요",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // proxy.ts가 인증(로컬 JWT 검증)과 활성 관리자 확인(admin_role RPC)을 끝낸 뒤
  // 검증된 역할을 요청 헤더로 실어 보낸다. layout이 따로 auth.getUser()와
  // admin_role()을 다시 호출하면 페이지 이동마다 왕복이 2회씩 더 붙는다.
  // 사이드바 노출용 힌트일 뿐이고 실제 권한 검사는 proxy·서버 액션·DB RLS가 한다.
  const roleHeader = (await headers()).get("x-admin-role");
  const role = isAdminRole(roleHeader) ? roleHeader : null;

  return (
    <div className="flex min-h-screen bg-[var(--color-admin-bg)]" style={{ fontSize: "18px" }}>
      <AdminSidebar role={role} />
      <div className="flex-1 pb-20 md:pb-0">
        {children}
      </div>
    </div>
  );
}
