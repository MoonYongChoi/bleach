"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HouseIcon } from "lucide-react";
import { cn } from "cn";

/**
 * 관리자 페이지 구조
 *   수집 현황  /admin
 *   사이트 요청 /admin/requests
 *   이용 기록  /admin/logs/summary (요약) · /admin/logs (원본 기록)
 */
const SECTIONS = [
  { href: "/admin", label: "수집 현황", match: (p: string) => p === "/admin" },
  { href: "/admin/requests", label: "사이트 요청", match: (p: string) => p.startsWith("/admin/requests") },
  { href: "/admin/logs/summary", label: "이용 기록", match: (p: string) => p.startsWith("/admin/logs") },
];

const LOG_TABS = [
  { href: "/admin/logs/summary", label: "요약" },
  { href: "/admin/logs", label: "원본 기록" },
];

/** 모든 관리자 페이지 맨 위: 큰 메뉴 3개 + 사이트로 가기 */
export function AdminNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-2 sm:px-4">
        <span className="mr-1 shrink-0 px-2 font-display text-sm font-bold text-foreground">admin</span>
        <nav aria-label="관리자 메뉴" className="flex">
          {SECTIONS.map((s) => {
            const active = s.match(pathname);
            return (
              <Link
                key={s.href}
                href={s.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 border-b-2 px-2.5 py-3 text-sm whitespace-nowrap transition-colors",
                  active
                    ? "border-primary font-semibold text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {s.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/"
          aria-label="사이트로 가기"
          className="ml-auto flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <HouseIcon className="size-4" aria-hidden />
          <span className="hidden sm:inline">사이트로</span>
        </Link>
      </div>
    </header>
  );
}

/** 이용 기록 안의 작은 탭: 요약 / 원본 기록 */
export function LogTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="이용 기록 보기" className="mt-3 flex gap-1">
      {LOG_TABS.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full px-3 py-1 text-sm transition-colors",
              active ? "bg-foreground text-background font-medium" : "bg-muted text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
