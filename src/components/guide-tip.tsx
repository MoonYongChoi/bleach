import Link from "next/link";
import { BookOpenIcon, ChevronRightIcon } from "lucide-react";

/** 목록 중간에 한 번 끼우는 가이드 안내 칸 — 무한 스크롤이라 맨 아래 링크까지 내려가기 어려워서 */
export function GuideTip() {
  return (
    <li className="list-none px-4 py-3">
      <Link
        href="/guide"
        className="flex items-center gap-3 rounded-2xl bg-primary/5 px-4 py-3.5 transition-colors hover:bg-primary/10 active:scale-[0.99]"
      >
        <BookOpenIcon className="size-5 shrink-0 text-primary" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-foreground">체험단, 자꾸 떨어진다면?</span>
          <span className="block text-xs text-muted-foreground">경쟁률 읽는 법부터 사이트 고르는 법까지 · 체험단 가이드</span>
        </span>
        <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      </Link>
    </li>
  );
}
