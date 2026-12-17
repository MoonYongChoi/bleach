import type { LucideIcon } from "lucide-react";
import { CheckIcon, LightbulbIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { cachedPlatformStats, percent, rateText } from "@/lib/platforms";
import { cn } from "cn";

// 가이드 글(/guide)에 넣는 도표·그림. 이미지 파일 없이 HTML/SVG로 그려서 글자 크기·다크 모드를 따라간다.
// InfoPage가 본문 안의 li·a에 글 스타일을 입히므로, 여기서는 li 대신 div를 쓴다.

/** 글 맨 위 "핵심 요약" 상자 */
export function Summary({ items }: { items: string[] }) {
  return (
    <div className="rounded-xl bg-primary/5 px-4 py-3.5">
      <p className="text-[13px] font-semibold text-primary">핵심 요약</p>
      <div className="mt-2 flex flex-col gap-1.5">
        {items.map((t) => (
          <p key={t} className="flex gap-2 text-[14px] leading-snug">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <span>{t}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/** 번호가 붙은 세로 단계도 (아이콘 + 제목 + 설명) */
export function Steps({ steps }: { steps: { icon: LucideIcon; title: string; text: string }[] }) {
  return (
    <div role="list" className="flex flex-col">
      {steps.map((s, i) => (
        <div role="listitem" key={s.title} className="relative flex gap-3 pb-4 last:pb-0">
          {i < steps.length - 1 && <span className="absolute left-[17px] top-9 bottom-0 w-px bg-border" aria-hidden />}
          <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <s.icon className="size-4" aria-hidden />
          </span>
          <div className="pt-1.5">
            <p className="font-semibold text-foreground">
              <span className="mr-1.5 font-display tabular-nums text-primary">{i + 1}</span>
              {s.title}
            </p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">{s.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** 작은 비교표. 좁은 화면에서는 가로로 밀어서 본다. */
export function Table({
  head,
  rows,
  caption,
  firstColStrong = true,
}: {
  head: string[];
  rows: React.ReactNode[][];
  caption?: string;
  firstColStrong?: boolean;
}) {
  return (
    <figure>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-[13px] leading-snug">
          <thead className="bg-muted/60">
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-3 py-2 text-left font-medium text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (
                  <td
                    key={j}
                    className={cn(
                      "px-3 py-2 align-top",
                      j === 0 && firstColStrong && "whitespace-nowrap font-semibold text-foreground"
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="mt-1.5 text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** 점으로 그린 경쟁률: 파란 점 = 뽑히는 자리, 회색 점 = 떨어지는 신청자 */
function RateDots({ recruit, applicants }: { recruit: number; applicants: number }) {
  const total = Math.max(recruit, applicants);
  const rate = applicants / recruit;
  return (
    <div className="flex-1 rounded-xl border border-border p-3">
      <div className="flex flex-wrap gap-1" aria-hidden>
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "size-2.5 rounded-full",
              i < Math.min(recruit, applicants) ? "bg-primary" : i < recruit ? "border border-primary" : "bg-muted-foreground/25"
            )}
          />
        ))}
      </div>
      <p className="mt-2 text-[13px]">
        모집 {recruit} · 신청 {applicants}
      </p>
      <p className="font-display text-lg font-bold text-foreground">{rate < 1 ? "여유" : `${rate}:1`}</p>
      <p className="text-xs text-muted-foreground">
        {rate < 1 ? "신청하면 거의 뽑히는 수준" : `${rate}명 중 1명만 선정`}
      </p>
    </div>
  );
}

export function RateExamples() {
  return (
    <figure>
      <div className="flex gap-2">
        <RateDots recruit={5} applicants={50} />
        <RateDots recruit={10} applicants={6} />
      </div>
      <figcaption className="mt-1.5 text-xs text-muted-foreground">
        채운 점 = 선정되는 자리, 빈 점 = 남는 자리, 회색 점 = 떨어지는 신청자
      </figcaption>
    </figure>
  );
}

/** 경쟁률이 마감에 가까워질수록 오르는 모습 (설명용 예시 그래프) */
export function RateCurve() {
  // 등록일(0) → 마감일(100). 처음엔 천천히, 마감 직전에 몰리는 모양.
  const pts = [
    [0, 0.1], [20, 0.6], [40, 1.1], [60, 1.8], [75, 2.6], [88, 4], [100, 6],
  ];
  const x = (v: number) => 34 + v * 2.7;
  const y = (v: number) => 130 - v * 18;
  const d = pts.map(([a, b], i) => `${i ? "L" : "M"}${x(a)},${y(b)}`).join(" ");
  return (
    <figure>
      <svg viewBox="0 0 320 160" className="w-full rounded-xl border border-border text-primary" role="img"
        aria-label="경쟁률은 등록 직후에는 낮고 마감 직전에 빠르게 오른다">
        {[1, 3, 5].map((v) => (
          <g key={v}>
            <line x1={34} x2={304} y1={y(v)} y2={y(v)} className="stroke-border" strokeDasharray="3 3" />
            <text x={28} y={y(v) + 4} textAnchor="end" className="fill-muted-foreground text-[10px]">{v}:1</text>
          </g>
        ))}
        <line x1={34} x2={304} y1={y(1)} y2={y(1)} className="stroke-primary/40" />
        <path d={d} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x(40)} cy={y(1.1)} r={4} fill="currentColor" />
        <text x={x(40) - 4} y={y(1.1) - 9} textAnchor="end" className="fill-foreground text-[10px] font-semibold">막 올라온 캠페인</text>
        <circle cx={x(100)} cy={y(6)} r={4} fill="currentColor" />
        <text x={x(100) - 8} y={y(6) + 4} textAnchor="end" className="fill-foreground text-[10px] font-semibold">마감 직전</text>
        <text x={34} y={152} className="fill-muted-foreground text-[10px]">등록</text>
        <text x={304} y={152} textAnchor="end" className="fill-muted-foreground text-[10px]">마감</text>
      </svg>
      <figcaption className="mt-1.5 text-xs text-muted-foreground">
        설명을 위한 예시 그래프입니다. 신청은 마감 직전에 몰리는 경우가 많습니다.
      </figcaption>
    </figure>
  );
}

/** 팁·주의 상자 */
export function Callout({ tone = "tip", title, children }: { tone?: "tip" | "warn"; title: string; children: React.ReactNode }) {
  const Icon = tone === "tip" ? LightbulbIcon : TriangleAlertIcon;
  return (
    <div className={cn("flex gap-3 rounded-xl px-4 py-3", tone === "tip" ? "bg-mint/10" : "bg-coral/10")}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", tone === "tip" ? "text-mint" : "text-coral")} aria-hidden />
      <div className="text-[13px] leading-relaxed">
        <p className="font-semibold text-foreground">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  );
}

/** 해도 되는 것 / 하면 안 되는 것 두 칸 */
export function DoDont({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {[
        { title: "이렇게", items: dos, ok: true },
        { title: "이건 피하기", items: donts, ok: false },
      ].map((col) => (
        <div key={col.title} className="rounded-xl border border-border p-3">
          <p className={cn("text-[13px] font-semibold", col.ok ? "text-mint" : "text-coral")}>{col.title}</p>
          <div className="mt-1.5 flex flex-col gap-1.5">
            {col.items.map((t) => (
              <p key={t} className="flex gap-2 text-[13px] leading-snug">
                {col.ok ? (
                  <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-mint" aria-hidden />
                ) : (
                  <XIcon className="mt-0.5 size-3.5 shrink-0 text-coral" aria-hidden />
                )}
                <span>{t}</span>
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** 아이콘 타일 묶음 (찍어야 할 사진, 준비물 등) */
export function IconGrid({ items, caption }: { items: { icon: LucideIcon; label: string; text?: string }[]; caption?: string }) {
  return (
    <figure>
      <div className="grid grid-cols-2 gap-2">
        {items.map((it, i) => (
          <div key={it.label} className="rounded-xl border border-border p-3">
            <div className="flex items-center gap-2">
              <span className="font-display text-xs tabular-nums text-muted-foreground">{i + 1}</span>
              <it.icon className="size-4 text-primary" aria-hidden />
              <span className="text-[13px] font-semibold text-foreground">{it.label}</span>
            </div>
            {it.text && <p className="mt-1 text-xs text-muted-foreground">{it.text}</p>}
          </div>
        ))}
      </div>
      {caption && <figcaption className="mt-1.5 text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** 세로 영상 구성 예시: 9:16 화면 네 칸 */
export function Storyboard({ frames }: { frames: { time: string; title: string; text: string }[] }) {
  return (
    <figure>
      <div className="grid grid-cols-4 gap-1.5">
        {frames.map((f) => (
          <div key={f.time} className="flex aspect-[9/16] flex-col justify-between rounded-lg bg-foreground/90 p-1.5 text-background">
            <span className="self-start rounded bg-background/20 px-1 text-[9px] tabular-nums">{f.time}</span>
            <div>
              <p className="text-[11px] font-semibold leading-tight">{f.title}</p>
              <p className="mt-0.5 text-[9px] leading-tight opacity-80">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-1.5 text-xs text-muted-foreground">30초 안팎 맛집 릴스·클립의 구성 예시</figcaption>
    </figure>
  );
}

/** 사이트별 비교표 — DB 집계(platform_stats)를 그대로 쓴다. DB에 못 닿으면 표를 그리지 않는다. */
export async function PlatformCompareTable() {
  const { stats, asOf } = await cachedPlatformStats();
  const rows = [...stats].filter((s) => s.active >= 20).sort((a, b) => b.active - a.active);
  if (rows.length === 0) return null;
  return (
    <Table
      head={["사이트", "모집 중", "경쟁률 중앙값", "방문형", "제품형"]}
      rows={rows.map((s) => [
        s.platform,
        s.active.toLocaleString(),
        s.rated >= 10 ? rateText(s.median_rate) : "-",
        percent(s.visit, s.active),
        percent(s.delivery + s.purchase, s.active),
      ])}
      caption={`${asOf} bleach 집계 · 지금 모집 중인 체험단 기준 (20건 미만인 사이트 제외)`}
    />
  );
}
