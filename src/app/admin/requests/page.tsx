import type { Metadata } from "next";
import Link from "next/link";
import { BackButton } from "@/components/back-button";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  REQUEST_STATUS_LABELS,
  REQUEST_STATUSES,
  isRequestStatus,
  listRequests,
  type PlatformRequest,
  type RequestStatus,
} from "@/lib/admin-requests";
import { updateRequestStatus } from "./actions";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "사이트 추가 요청 — bleach admin",
  robots: { index: false, follow: false },
};

const STATUS_STYLE: Record<RequestStatus, string> = {
  new: "bg-primary/10 text-primary",
  reviewing: "bg-amber-500/10 text-amber-600",
  added: "bg-mint/10 text-mint",
  rejected: "bg-muted text-muted-foreground",
};

const KST = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});
function kst(iso: string): string {
  const p = Object.fromEntries(KST.formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

export default function RequestsPage({ searchParams }: PageProps<"/admin/requests">) {
  return (
    <div className="mx-auto w-full max-w-4xl flex-1 bg-card px-4 py-6 sm:px-6">
      <BackButton href="/admin" label="수집 현황" className="-ml-2 mb-2" />
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-xl font-bold tracking-tight text-foreground">사이트 추가 요청</h1>
        <Link href="/admin" className="text-sm text-primary hover:underline">
          수집 현황 →
        </Link>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        방문자가 &ldquo;이 사이트도 모아 주세요&rdquo;로 보낸 요청입니다. 시각은 한국 시간.
      </p>
      <Suspense fallback={<p className="mt-8 text-sm text-muted-foreground">불러오는 중…</p>}>
        <RequestList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function RequestList({ searchParams }: { searchParams: PageProps<"/admin/requests">["searchParams"] }) {
  await connection(); // 열 때마다 최신 값
  const raw = (await searchParams).status;
  const status = isRequestStatus(raw) ? raw : undefined;
  const { rows, counts, error } = await listRequests(status);

  if (error?.includes("SUPABASE_SERVICE_ROLE_KEY")) {
    return (
      <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4 text-sm">
        요청에는 요청자 메일이 있어 서버 전용 키로만 읽습니다. Vercel → Settings → Environment Variables에{" "}
        <code className="rounded bg-muted px-1">SUPABASE_SERVICE_ROLE_KEY</code>를 Secret으로 넣고(값: Supabase → Project
        Settings → API Keys의 service_role / secret 키) 다시 배포하세요.
      </div>
    );
  }
  if (error) return <p className="mt-8 text-sm text-coral">불러오지 못했습니다: {error}</p>;

  const total = REQUEST_STATUSES.reduce((n, s) => n + counts[s], 0);
  return (
    <>
      <nav className="mt-5 flex flex-wrap gap-2 text-sm">
        <Tab href="/admin/requests" active={!status} label={`전체 ${total}`} />
        {REQUEST_STATUSES.map((s) => (
          <Tab
            key={s}
            href={`/admin/requests?status=${s}`}
            active={status === s}
            label={`${REQUEST_STATUS_LABELS[s]} ${counts[s]}`}
          />
        ))}
      </nav>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">요청이 없습니다.</p>
      ) : (
        <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
          {rows.map((r) => (
            <RequestRow key={r.id} request={r} />
          ))}
        </ul>
      )}
    </>
  );
}

function Tab({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-3 py-1 tabular-nums",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted"
      )}
    >
      {label}
    </Link>
  );
}

function RequestRow({ request: r }: { request: PlatformRequest }) {
  return (
    <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-foreground">{r.site_name}</span>
          <span className={cn("rounded px-1.5 py-0.5 text-xs font-medium", STATUS_STYLE[r.status])}>
            {REQUEST_STATUS_LABELS[r.status]}
          </span>
        </div>
        {r.site_url && (
          <a
            href={r.site_url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="block break-all text-sm text-primary hover:underline"
          >
            {r.site_url}
          </a>
        )}
        {r.note && <p className="whitespace-pre-wrap break-words text-sm text-foreground/80">{r.note}</p>}
        <p className="text-xs text-muted-foreground">
          {kst(r.created_at)}
          {r.contact_email && (
            <>
              {" · 답장 "}
              <a href={`mailto:${r.contact_email}`} className="text-primary hover:underline">
                {r.contact_email}
              </a>
            </>
          )}
        </p>
      </div>
      <form action={updateRequestStatus} className="flex shrink-0 items-center gap-2">
        <input type="hidden" name="id" value={r.id} />
        <select
          name="status"
          defaultValue={r.status}
          aria-label={`${r.site_name} 상태`}
          className="h-9 rounded-lg border border-border bg-background px-2 text-sm"
        >
          {REQUEST_STATUSES.map((s) => (
            <option key={s} value={s}>
              {REQUEST_STATUS_LABELS[s]}
            </option>
          ))}
        </select>
        <button type="submit" className="h-9 rounded-lg border border-border px-3 text-sm font-medium hover:bg-muted">
          저장
        </button>
      </form>
    </li>
  );
}
