import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { PLATFORM_INFO, cachedPlatformStats, rateText } from "@/lib/platforms";

export const metadata: Metadata = {
  title: "체험단 사이트 비교 — bleach",
  description: "레뷰, 리뷰노트, 디너의여왕 등 체험단 사이트별 모집 건수, 경쟁률, 체험 방식과 특징을 비교합니다.",
  alternates: { canonical: "/platforms" },
};

export default async function PlatformsPage() {
  const { stats, asOf } = await cachedPlatformStats();
  const byName = new Map(stats.map((s) => [s.platform, s]));

  return (
    <InfoPage title="체험단 사이트 비교" updated={stats.length ? `${asOf} bleach 집계 기준` : undefined}>
      <section>
        <p>
          bleach가 모집 정보를 모으는 체험단 사이트들입니다. 사이트마다 많이 올라오는 체험 방식과 지역, 리뷰 채널, 신청자가
          몰리는 정도가 다릅니다. 아래 숫자는 지금 모집 중인 체험단만 세어 하루 몇 차례 새로 계산합니다.
        </p>
      </section>

      <section>
        <h2>한눈에 보기</h2>
        <ul className="!ml-0 flex flex-col gap-3">
          {PLATFORM_INFO.map((p) => {
            const s = byName.get(p.name);
            return (
              <li key={p.slug} className="!ml-0 !list-none rounded-xl border border-border p-4">
                <Link href={`/platforms/${p.slug}`} className="text-[15px] font-semibold !text-foreground !no-underline">
                  {p.name}
                </Link>
                <p className="mt-1 text-[13px] text-muted-foreground">{p.summary}</p>
                {s && (
                  <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <Stat label="모집 중" value={s.active.toLocaleString()} />
                    <Stat label="경쟁률 중앙값" value={s.rated >= 10 ? rateText(s.median_rate) : "-"} />
                    <Stat label="평균 모집" value={s.avg_recruit != null ? `${s.avg_recruit}명` : "-"} />
                  </dl>
                )}
                <Link href={`/platforms/${p.slug}`} className="mt-3 inline-block text-[13px]">
                  {p.name} 자세히 보기
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2>숫자 읽는 법</h2>
        <ul>
          <li>
            <b>경쟁률 중앙값</b>: 신청 인원 ÷ 모집 인원을 캠페인마다 계산해 한가운데 값을 보여 줍니다. 몇몇 인기 캠페인에
            끌려가지 않아 평균보다 &ldquo;보통의 캠페인&rdquo;에 가깝습니다. 신청 인원을 공개하는 캠페인이 적은 사이트는
            표시하지 않습니다.
          </li>
          <li>
            <b>평균 모집</b>: 캠페인 하나에서 뽑는 인원의 평균입니다. 모집 인원이 크면 경쟁률이 같아도 뽑힐 자리가 많습니다.
          </li>
        </ul>
        <p className="mt-2">
          어떤 사이트를 먼저 쓰면 좋을지는 <Link href="/guide/choose-platform">체험단 사이트 고르는 법</Link>에 정리했습니다.
        </p>
      </section>
    </InfoPage>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/60 px-1 py-2">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className="font-display text-[15px] font-semibold tabular-nums text-foreground">{value}</dd>
    </div>
  );
}
