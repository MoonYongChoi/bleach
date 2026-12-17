import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { PLATFORM_INFO } from "@/lib/platforms";

export const metadata: Metadata = {
  title: "서비스 소개 — bleach",
  description: "여러 체험단 사이트의 모집 정보를 한곳에서 비교하는 bleach가 무엇이고, 정보를 어떻게 모으고 계산하는지 소개합니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPage title="서비스 소개">
      <section>
        <p>
          bleach는 여러 체험단 사이트에 흩어진 블로그·SNS 리뷰 체험단 모집 정보를 한곳에 모아, 조건에 맞는 체험단을 빠르게
          찾을 수 있게 돕는 서비스입니다.
        </p>
      </section>

      <section>
        <h2>왜 만들었나</h2>
        <p>
          체험단을 하다 보면 사이트 대여섯 곳을 매일 번갈아 들어가 새 캠페인을 확인하게 됩니다. 사이트마다 지역을 나누는 방식,
          카테고리 이름, 마감일 표시가 달라서 &ldquo;우리 동네 맛집 중 이번 주 마감이고 신청자가 적은 곳&rdquo; 같은 단순한 질문에도
          답하기 어렵습니다. bleach는 이 반복 작업을 줄이려고 만들었습니다. 여러 사이트의 모집을 같은 기준으로 정리해, 한
          화면에서 걸러 보고 비교할 수 있게 합니다.
        </p>
      </section>

      <section>
        <h2>bleach에서 할 수 있는 일</h2>
        <ul>
          <li>방문 체험·제품 제공·구매 후 환급·기자단 같은 체험 방식으로 거르기</li>
          <li>시/도와 시/군/구 단위 지역, 카테고리, 리뷰 채널(블로그·릴스·클립·쇼츠 등)로 거르기</li>
          <li>마감 임박순, 경쟁 낮은순, 모집인원 많은순으로 정렬하기</li>
          <li>관심 체험단을 별표로 모아 두기 (이 기기에만 저장)</li>
          <li>
            <Link href="/platforms">체험단 사이트 비교</Link>에서 사이트별 모집 건수, 경쟁률, 많이 올라오는 지역 보기
          </li>
          <li>
            <Link href="/guide">체험단 가이드</Link>에서 신청 요령과 리뷰 쓰는 법 읽기
          </li>
        </ul>
      </section>

      <section>
        <h2>모으는 곳</h2>
        <p>
          지금은{" "}
          {PLATFORM_INFO.map((p, i) => (
            <span key={p.slug}>
              {i > 0 && ", "}
              <Link href={`/platforms/${p.slug}`}>{p.name}</Link>
            </span>
          ))}
          의 공개된 모집 목록을 모읍니다. 체험단 신청과 선정, 리뷰 안내는 모두 각 사이트에서 이루어지며, bleach는 각 사이트와
          제휴 관계가 아닙니다.
        </p>
      </section>

      <section>
        <h2>정보를 다루는 원칙</h2>
        <ul>
          <li>
            목록에 공개된 정보(제목, 지역, 마감일, 모집·신청 인원, 리뷰 채널, 대표 이미지)만 모읍니다. 캠페인 상세 설명이나 리뷰
            가이드는 옮겨 오지 않고, 카드를 누르면 원래 사이트의 모집 글로 이동합니다.
          </li>
          <li>로그인이 필요한 개인 정보나 다른 이용자의 정보는 모으지 않습니다.</li>
          <li>
            사이트마다 다른 표기를 같은 기준으로 바꿉니다. 예를 들어 &ldquo;[서울/강남]&rdquo;, &ldquo;서울특별시 강남구&rdquo;처럼
            제각각인 지역 표기를 시/도·시/군/구로 나누고, 카테고리와 체험 방식도 공통 분류로 맞춥니다.
          </li>
        </ul>
      </section>

      <section>
        <h2>경쟁률은 이렇게 계산합니다</h2>
        <p>
          경쟁률은 <b>신청 인원 ÷ 모집 인원</b>입니다. 예를 들어 10명을 뽑는데 32명이 신청했다면 3.2:1입니다. 신청이 모집보다
          적으면 &ldquo;여유&rdquo;로 표시합니다. 일부 사이트는 신청 인원 대신 대기 인원을 공개하거나 아예 공개하지 않으므로, 사이트마다
          의미가 조금 다르거나 경쟁률이 표시되지 않을 수 있습니다. 경쟁률을 활용하는 방법은{" "}
          <Link href="/guide/how-to-get-selected">선정 확률을 높이는 신청 요령</Link>에 정리했습니다.
        </p>
      </section>

      <section>
        <h2>정보 갱신</h2>
        <p>
          모집 정보는 하루 여러 차례 다시 모읍니다. 마감일이 지났거나 원래 사이트에서 마감으로 확인된 체험단은 목록에서 내리고, 목록에서
          빠졌지만 마감 여부가 불확실한 캠페인은 따로 다시 확인합니다. 그래도 신청 인원처럼 수시로 바뀌는 값은 실제와 차이가
          있을 수 있으니, 신청 전에는 원래 사이트에서 내용을 꼭 확인해 주세요.
        </p>
      </section>

      <section>
        <h2>운영</h2>
        <p>
          bleach는 개인이 운영합니다. 서비스 운영비는 페이지에 게재되는 광고로 충당합니다. 잘못된 정보,
          빠진 사이트, 개선 아이디어는 <Link href="/contact">문의</Link>로 알려 주세요. 모아 줬으면 하는 체험단 사이트는{" "}
          <Link href="/">첫 화면</Link> 맨 아래의 &ldquo;추가 요청하기&rdquo;로 남길 수 있습니다.
        </p>
      </section>
    </InfoPage>
  );
}
