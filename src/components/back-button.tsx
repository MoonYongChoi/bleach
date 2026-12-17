"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon } from "lucide-react";
import { cn } from "cn";

/**
 * 뒤로 가기. 이 사이트 안에서 넘어왔으면 브라우저 뒤로 가기(스크롤·필터가 그대로 남는다),
 * 바깥(검색·직접 입력)에서 바로 들어왔으면 href로 이동한다.
 */
export function BackButton({ href, label, className }: { href: string; label: string; className?: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const fromHere = document.referrer.startsWith(window.location.origin) && window.history.length > 1;
        if (!fromHere) return;
        e.preventDefault();
        router.back();
      }}
      className={cn(
        "flex w-fit items-center gap-0.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
        className
      )}
    >
      <ChevronLeftIcon className="size-4" aria-hidden />
      {label}
    </Link>
  );
}
