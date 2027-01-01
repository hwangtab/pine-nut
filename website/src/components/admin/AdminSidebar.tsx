"use client";

import { useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Newspaper,
  Clock,
  Users,
  UserCog,
  LogOut,
  Blocks,
  Images,
  History,
  ClipboardList,
  Flag,
  Car,
  Music2,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

const baseNavItems = [
  { href: "/admin", label: "홈", icon: Home },
  { href: "/admin/site-builder", label: "사이트 빌더", icon: Blocks },
  { href: "/admin/media", label: "미디어", icon: Images },
  { href: "/admin/history", label: "히스토리", icon: History },
  { href: "/admin/meetings", label: "회의록", icon: ClipboardList },
  { href: "/admin/news", label: "소식 관리", icon: Newspaper },
  { href: "/admin/timeline", label: "타임라인 관리", icon: Clock },
  { href: "/admin/signatures", label: "서명 현황", icon: Users },
  { href: "/admin/carpool", label: "카풀 (목자르기)", icon: Car },
  { href: "/admin/songcamp", label: "송캠프 신청", icon: Music2 },
  { href: "/admin/songcamp/carpool", label: "송캠프 카풀", icon: Car },
  { href: "/admin/performances", label: "주말 공연", icon: Music2 },
];

interface AdminSidebarProps {
  role: "owner" | "editor" | "viewer" | null;
}

export default function AdminSidebar({ role }: AdminSidebarProps) {
  const navItems = [...baseNavItems];
  if (role === "owner" || role === "editor") {
    navItems.push({ href: "/admin/board-reports", label: "게시판 신고", icon: Flag });
  }
  if (role === "owner") {
    navItems.push({ href: "/admin/members", label: "기획단", icon: UserCog });
  }
  const pathname = usePathname();
  const isPublicPage = pathname === "/admin/login" || pathname === "/admin/signup";
  // 가장 길게 일치하는 메뉴만 활성화한다. (/admin/songcamp/carpool 에서 송캠프 신청과
  // 송캠프 카풀이 동시에 켜지지 않도록)
  const activeHref =
    navItems
      .filter((item) =>
        item.href === "/admin"
          ? pathname === "/admin"
          : pathname === item.href || pathname.startsWith(`${item.href}/`),
      )
      .sort((a, b) => b.href.length - a.href.length)[0]?.href ?? null;

  const handleLogout = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    window.location.href = "/admin/login";
  }, []);

  // onAuthStateChange로 세션 만료 즉시 감지
  useEffect(() => {
    if (isPublicPage) return;

    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        window.location.href = "/admin/login";
      }
    });

    return () => subscription.unsubscribe();
  }, [isPublicPage]);

  if (isPublicPage) return null;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[var(--color-admin-surface)] border-r border-[var(--color-admin-border)] min-h-screen p-6">
        <div className="mb-8">
          <Link href="/admin" className="text-xl font-bold text-[var(--color-admin-text)]">
            풍천리 관리자
          </Link>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-admin-muted)]">
            인라인 편집, 사이트 빌더, 히스토리 복원을 한곳에서 관리합니다.
          </p>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = item.href === activeHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`min-h-[44px] flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--color-forest)]/10 text-[var(--color-forest)]"
                    : "text-[var(--color-admin-muted)] hover:bg-[var(--color-bg)]"
                }`}
              >
                <item.icon size={22} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="min-h-[44px] flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-[var(--color-admin-muted)] hover:bg-[var(--color-bg)] transition-colors mt-4"
        >
          <LogOut size={22} />
          로그아웃
        </button>
      </aside>

      {/* Mobile bottom tab bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--color-admin-border)] bg-[var(--color-admin-surface)]">
        <div className="flex overflow-x-auto px-1 sm:px-2 py-1.5 sm:py-2 scrollbar-none">
          {navItems.map((item) => {
            const isActive = item.href === activeHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`min-w-[64px] sm:min-w-[80px] min-h-[44px] flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl sm:rounded-2xl px-2 sm:px-3 py-2 sm:py-3 text-[10px] sm:text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--color-forest)]/10 text-[var(--color-forest)]"
                    : "text-[var(--color-admin-muted)]/70"
                }`}
              >
                <item.icon size={20} className="sm:hidden" />
                <item.icon size={24} className="hidden sm:block" />
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={handleLogout}
            className="min-w-[64px] sm:min-w-[80px] min-h-[44px] flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl sm:rounded-2xl px-2 sm:px-3 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-[var(--color-admin-muted)]/70 transition-colors"
          >
            <LogOut size={20} className="sm:hidden" />
            <LogOut size={24} className="hidden sm:block" />
            로그아웃
          </button>
        </div>
      </nav>
    </>
  );
}
