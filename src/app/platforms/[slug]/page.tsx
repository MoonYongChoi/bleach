import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPage } from "@/components/info-page";
import { GUIDES } from "@/lib/guides";
import { PLATFORM_INFO, type PlatformStats, cachedPlatformStats, percent, platformBySlug, rateText } from "@/lib/platforms";

export function generateStaticParams() {
  return PLATFORM_INFO.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/platforms/[slug]">): Promise<Metadata> {
  const p = platformBySlug((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} 체험단 — 모집 현황과 특징 | bleach`,
    description: `${p.name} 체험단의 모집 건수, 경쟁률, 많이 올라오는 지역과 카테고리, 신청할 때 알아 둘 점. ${p.summary}`,
    alternates: { canonical: `/platforms/${p.slug}` },
  };
}

export default async function PlatformPage({ params }: PageProps<"/platforms/[slug]">) {
  const p = platformBySlug((await params).slug);
  if (!p) notFound();
  const { stats, asOf } = await cachedPlatformStats();
  const s = stats.find((x) => x.platform === p.name);

  return (
    <InfoPage title={`${p.name} 체험단`} back={{ href: "/platforms", label: "체험단 사이트 비교" }}>
      <section>
        {p.about.map((text) => (
          <p key={text.slice(0, 20)} className="mt-2 first:mt-0">
            {text}
          </p>
        ))}
      </section>

      {s && s.active > 0 && <StatsSection name={p.name} s={s} asOf={asOf} />}

      <section>
        <h2>신청할 때 알아 둘 점</h2>
        <ul>
          {p.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
          <li>
            신청 조건, 리뷰 기한, 제공 내역은 캠페인마다 다르고 수시로 바뀝니다. bleach는 정보를 모아 보여 줄 뿐이니, 신청 전에
            원래 사이트에서 꼭 확인하세요.
          </li>
        </ul>
      </section>

      <section>
        <h2>{p.name} 체험단 찾아보기</h2>
        <p>
          <Link href="/">bleach 첫 화면</Link>에서 &lsquo;사이트&rsquo; 필터로 {p.name}을 고르면 지금 모집 중인 {p.name}{" "}
          체험단만 지역·카테고리·경쟁률로 걸러 볼 수 있습니다. 신청은{" "}
          <a href={p.url} target="_blank" rel="noopener noreferrer">
            {p.name} 사이트
          </a>
          에서 합니다. bleach는 {p.name}과 제휴 관계가 아닙니다.
        </p>
      </section>

      <section>
        <h2>함께 읽으면 좋은 글</h2>
        <ul>
          {GUIDES.slice(0, 3).map((g) => (
            <li key={g.slug}>
              <Link href={`/guide/${g.slug}`}>{g.title}</Link>
            </li>
          ))}
          <li>
            <Link href="/platforms">다른 체험단 사이트와 비교하기</Link>
          </li>
        </ul>
      </section>
    </InfoPage>
  );
}

function StatsSection({ name, s, asOf }: { name: string; s: PlatformStats; asOf: string }) {
  const types = [
    { label: "방문 체험", n: s.visit },
    { label: "제품 제공", n: s.delivery },
    { label: "구매 후 환급", n: s.purchase },
    { label: "기자단", n: s.press },
  ].filter((t) => t.n > 0);
  const channels = [
    { label: "블로그", n: s.ch_blog },
    { label: "인스타그램·릴스", n: s.ch_instagram },
    { label: "네이버 클립", n: s.ch_clip },
    { label: "유튜브·쇼츠", n: s.ch_youtube },
  ].filter((c) => c.n > 0);
  const hasRate = s.rated >= 10;

  return (
    <section>
      <h2>숫자로 보는 {name}</h2>
      <p className="text-xs text-muted-foreground">{asOf} bleach 집계 · 지금 모집 중인 체험단 기준</p>
      <ul className="mt-2">
        <li>
          모집 중인 체험단 <b>{s.active.toLocaleString()}개</b>
          {s.avg_recruit != null && <>, 캠페인 하나에서 평균 {s.avg_recruit}명을 뽑습니다.</>}
        </li>
        {hasRate ? (
          <li>
            경쟁률 중앙값은 <b>{rateText(s.median_rate)}</b>이고, 신청자가 모집 인원보다 적은 체험단이{" "}
            {percent(s.under_one, s.rated)}입니다.
          </li>
        ) : (
          <li>신청 인원을 공개하는 캠페인이 적어 경쟁률은 계산하지 않았습니다.</li>
        )}
        {s.open_ended > 0 && (
          <li>
            마감일이 보이지 않는(상시모집 포함) 체험단이 {percent(s.open_ended, s.active)}입니다.
          </li>
        )}
      </ul>

      <h3 className="mt-4">체험 방식</h3>
      <Bars items={types} total={s.active} />

      <h3 className="mt-4">리뷰 채널 (중복 포함)</h3>
      <Bars items={channels} total={s.active} />

      {s.top_sidos.length > 0 && (
        <>
          <h3 className="mt-4">많이 올라오는 지역</h3>
          <p>{s.top_sidos.map((x) => `${x.name} ${x.count.toLocaleString()}`).join(" · ")}</p>
        </>
      )}
      {s.top_categories.length > 0 && (
        <>
          <h3 className="mt-4">많이 올라오는 카테고리</h3>
          <p>{s.top_categories.map((x) => `${x.name} ${x.count.toLocaleString()}`).join(" · ")}</p>
        </>
      )}
    </section>
  );
}

function Bars({ items, total }: { items: { label: string; n: number }[]; total: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-2 text-[13px]">
          <span className="w-24 shrink-0 text-muted-foreground">{it.label}</span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <span className="block h-full rounded-full bg-primary" style={{ width: percent(it.n, total) }} />
          </span>
          <span className="w-10 shrink-0 text-right tabular-nums">{percent(it.n, total)}</span>
        </div>
      ))}
    </div>
  );
}
