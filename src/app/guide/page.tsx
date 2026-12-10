import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "체험단 가이드 — bleach",
  description: "블로그 체험단을 처음 시작하는 법, 선정 요령, 사이트 고르는 법, 리뷰 쓰는 법까지 정리한 가이드.",
  alternates: { canonical: "/guide" },
};

export default function GuideIndexPage() {
  return (
    <InfoPage title="체험단 가이드">
      <section>
        <p>
          체험단을 처음 시작하는 사람부터 선정이 잘 안 되는 사람까지, 체험단을 신청하고 리뷰를 쓰면서 알아 두면 좋은 것들을
          정리했습니다.
        </p>
      </section>

      <section>
        <ul className="!ml-0 flex flex-col gap-3">
          {GUIDES.map((g) => (
            <li key={g.slug} className="!ml-0 !list-none">
              <Link
                href={`/guide/${g.slug}`}
                className="block rounded-xl border border-border p-4 !no-underline hover:bg-muted/50"
              >
                <span className="text-[15px] font-semibold text-foreground">{g.title}</span>
                <span className="mt-1 block text-[13px] text-muted-foreground">{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>사이트별 정보</h2>
        <p>
          레뷰, 리뷰노트, 디너의여왕 등 사이트별 모집 현황과 특징은 <Link href="/platforms">체험단 사이트 비교</Link>에서 볼 수
          있습니다.
        </p>
      </section>
    </InfoPage>
  );
}
