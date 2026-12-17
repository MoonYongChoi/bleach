import Link from "next/link";
import {
  ArmchairIcon,
  BadgeCheckIcon,
  CameraIcon,
  ClipboardCheckIcon,
  ClockIcon,
  DoorOpenIcon,
  FileTextIcon,
  MapPinIcon,
  PenLineIcon,
  SearchIcon,
  SendIcon,
  SmartphoneIcon,
  StoreIcon,
  UtensilsIcon,
} from "lucide-react";
import {
  Callout,
  DoDont,
  IconGrid,
  PlatformCompareTable,
  RateCurve,
  RateExamples,
  Steps,
  Storyboard,
  Summary,
  Table,
} from "@/components/guide-visuals";

/**
 * 체험단 가이드 글 (/guide). 직접 쓴 글이라 내용이 바뀌면 updated도 함께 고친다.
 * 새 글은 GUIDES에 한 항목을 더하면 목록·사이트맵·상세 페이지에 같이 붙는다.
 * 도표·그림은 components/guide-visuals.tsx.
 */
export interface Guide {
  slug: string;
  title: string;
  description: string;
  /** 표시용 날짜 (예: "2026년 12월 17일") */
  updated: string;
  body: () => React.ReactNode;
}

const UPDATED = "2026년 12월 17일";

export const GUIDES: Guide[] = [
  {
    slug: "getting-started",
    title: "블로그 체험단 처음 시작하기",
    description: "체험단이 무엇이고 신청부터 검수까지 어떤 순서로 진행되는지, 시작 전에 준비할 것.",
    updated: UPDATED,
    body: GettingStarted,
  },
  {
    slug: "how-to-get-selected",
    title: "체험단 선정 확률을 높이는 신청 요령",
    description: "경쟁률 읽는 법, 신청할 캠페인 고르는 법, 신청 사유 쓰는 법. 계속 떨어진다면 먼저 점검할 것들.",
    updated: UPDATED,
    body: HowToGetSelected,
  },
  {
    slug: "choose-platform",
    title: "체험단 사이트 고르는 법",
    description: "사이트마다 지역, 리뷰 채널, 경쟁 정도, 체험 방식이 다릅니다. 나에게 맞는 사이트를 고르는 네 가지 기준.",
    updated: UPDATED,
    body: ChoosePlatform,
  },
  {
    slug: "campaign-types",
    title: "방문·제품·환급·기자단, 체험 방식별 차이와 주의점",
    description: "매장에 가는지, 집으로 받는지, 먼저 사고 돌려받는지에 따라 준비할 것과 조심할 점이 다릅니다.",
    updated: UPDATED,
    body: CampaignTypes,
  },
  {
    slug: "review-writing",
    title: "체험단 리뷰 잘 쓰는 법과 꼭 지켜야 할 것",
    description: "가이드 확인, 사진, 글 구성, 광고 표시, 기한까지. 다음 선정으로 이어지는 리뷰 쓰는 법.",
    updated: UPDATED,
    body: ReviewWriting,
  },
  {
    slug: "video-reviews",
    title: "릴스·클립·쇼츠 영상 체험단 시작하기",
    description: "블로그 없이도 할 수 있는 짧은 영상 체험단. 채널별 특징과 촬영 구성.",
    updated: UPDATED,
    body: VideoReviews,
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

function GettingStarted() {
  return (
    <>
      <Summary
        items={[
          "체험단은 제품·서비스를 무료로 받고 후기를 쓰는 마케팅이다",
          "신청 → 선정 → 체험 → 리뷰 → 검수 다섯 단계로 진행된다",
          "처음엔 가까운 곳, 신청자가 적은 캠페인부터 시작한다",
        ]}
      />

      <section>
        <h2>체험단이란</h2>
        <p>
          업체는 검색에 걸리는 후기를 얻고, 리뷰어는 식사·제품·서비스를 무료로 경험합니다. 체험단 사이트가 둘을 이어 주고,
          리뷰어는 사이트의 모집 글을 보고 신청합니다.
        </p>
      </section>

      <section>
        <h2>진행 순서</h2>
        <Steps
          steps={[
            { icon: SearchIcon, title: "모집 글 확인", text: "제공 내역, 지역, 리뷰 채널, 모집 인원, 마감일, 리뷰 기한을 본다." },
            { icon: SendIcon, title: "신청", text: "사이트에 가입해 블로그·SNS 주소를 등록하고 신청한다. 신청 사유를 받는 곳이 많다." },
            { icon: BadgeCheckIcon, title: "선정 발표", text: "업체가 신청자 중에서 고른다. 결과는 알림이나 문자로 온다." },
            { icon: StoreIcon, title: "체험", text: "방문형은 업체와 날짜를 잡아 방문하고, 제품형은 배송을 기다린다." },
            { icon: PenLineIcon, title: "리뷰 등록", text: "가이드(키워드, 사진 수 등)를 지켜 글을 올리고 주소를 사이트에 등록한다." },
            { icon: ClipboardCheckIcon, title: "검수", text: "가이드를 지켰는지 확인받는다. 수정 요청이 오면 기한 안에 고친다." },
          ]}
        />
      </section>

      <section>
        <h2>시작 전에 준비할 것</h2>
        <Table
          head={["준비물", "왜 필요한가"]}
          rows={[
            ["활동 중인 블로그·계정", "업체는 신청자의 최근 글을 보고 고른다. 관심 분야 글을 몇 편 올려 두자."],
            ["휴대폰 카메라", "리뷰의 절반은 사진. 밝은 곳에서 흔들리지 않게만 찍으면 된다."],
            ["일정 관리", "방문·리뷰 기한이 있다. 기한을 놓치면 패널티를 주는 사이트가 많다."],
          ]}
        />
      </section>

      <Callout title="처음이라면">
        인기 브랜드보다 집 근처 가게, 신청자가 모집 인원보다 적은 캠페인부터 시작하세요. 리뷰가 몇 편 쌓이면 이후 선정이
        쉬워집니다. bleach에서 지역을 동네까지 좁히고 &lsquo;경쟁 낮은순&rsquo;으로 정렬하면 바로 찾을 수 있습니다.
      </Callout>

      <p>
        다음 글: <Link href="/guide/how-to-get-selected">체험단 선정 확률을 높이는 신청 요령</Link>
      </p>
    </>
  );
}

function HowToGetSelected() {
  return (
    <>
      <Summary
        items={[
          "경쟁률 = 신청 인원 ÷ 모집 인원. 낮을수록 유리하다",
          "마감 직전인데도 경쟁률이 낮은 캠페인이 가장 확실한 기회다",
          "내 블로그 주제와 맞고, 가까운 곳을 고른다",
        ]}
      />

      <section>
        <h2>1. 경쟁률 보고 고르기</h2>
        <p>같은 캠페인이라도 모집 인원과 신청 인원에 따라 가능성이 크게 다릅니다.</p>
        <div className="mt-3">
          <RateExamples />
        </div>
        <p className="mt-4">
          단, 경쟁률은 마감이 다가올수록 오릅니다. 막 올라온 캠페인의 낮은 숫자는 금방 바뀌고, 마감 직전 숫자가 실제에
          가깝습니다.
        </p>
        <div className="mt-3">
          <RateCurve />
        </div>
        <Callout title="bleach에서 찾는 법">
          &lsquo;마감 임박순&rsquo;으로 정렬하고 경쟁률 필터를 낮게 걸면, 마감이 가까운데도 신청자가 적은 캠페인만 볼 수
          있습니다.
        </Callout>
      </section>

      <section>
        <h2>2. 나와 맞는 캠페인 고르기</h2>
        <Table
          head={["기준", "이유"]}
          rows={[
            ["블로그 주제", "맛집 글이 많으면 맛집, 육아 글이 많으면 육아 용품에 뽑히기 쉽다."],
            ["거리", "업체는 '정말 올 수 있는 사람'을 원한다. 시/군/구까지 좁혀 보자."],
            ["일정", "방문 가능한 요일·기한이 맞는지 먼저 확인한다."],
          ]}
        />
      </section>

      <section>
        <h2>3. 신청 사유는 구체적으로</h2>
        <p>세 가지만 짧게 담으면 됩니다: 관심 이유, 쓸 수 있는 리뷰, 가능한 일정.</p>
        <div className="mt-3">
          <DoDont
            dos={["집 근처라 오가며 궁금했어요. 아이와 방문해 가족 메뉴 위주로 쓰겠습니다. 이번 주말 방문 가능합니다."]}
            donts={["열심히 쓰겠습니다! 꼭 뽑아 주세요."]}
          />
        </div>
      </section>

      <section>
        <h2>4. 블로그 점검</h2>
        <ul>
          <li>최근 글이 꾸준히 올라오는가</li>
          <li>지난 체험단 리뷰에 사진과 내용이 충실한가</li>
          <li>체험단 글만 있지 않고 일상 글, 직접 산 제품 후기도 섞여 있는가</li>
        </ul>
      </section>

      <Callout tone="warn" title="가장 큰 감점은 약속을 어기는 것">
        리뷰 기한을 넘기거나 선정 후 연락이 끊기면 대부분 사이트가 패널티를 줍니다. 할 수 있는 만큼만 신청하고, 뽑힌
        캠페인은 끝까지 마무리하세요.
      </Callout>
    </>
  );
}

function ChoosePlatform() {
  return (
    <>
      <Summary
        items={[
          "지방이라면 내 지역 캠페인이 많은 사이트가 1순위",
          "처음엔 경쟁이 덜한 사이트에서 리뷰를 쌓는다",
          "두세 곳에 가입해 써 보고 맞는 곳에 집중한다",
        ]}
      />

      <section>
        <h2>사이트별 비교</h2>
        <p>bleach가 모으는 사이트의 현재 모집 현황입니다. 숫자는 매일 바뀝니다.</p>
        <div className="mt-3">
          <PlatformCompareTable />
        </div>
        <p className="mt-2 text-[13px]">
          지역·카테고리·리뷰 채널별 자세한 숫자는 <Link href="/platforms">체험단 사이트 비교</Link>에서 볼 수 있습니다.
        </p>
      </section>

      <section>
        <h2>고르는 기준 네 가지</h2>
        <Table
          head={["기준", "이럴 때", "확인할 것"]}
          rows={[
            ["지역", "서울·경기 밖에 산다", "내 시/도 캠페인 수"],
            ["리뷰 채널", "블로그 없이 인스타·영상만 한다", "릴스·클립 캠페인 비중"],
            ["경쟁 정도", "체험단이 처음이다", "경쟁률 중앙값이 낮은 곳"],
            ["체험 방식", "방문할 시간이 없다", "제품형 비중"],
          ]}
        />
      </section>

      <section>
        <h2>여러 사이트를 함께 쓸 때</h2>
        <ul>
          <li>같은 업체가 여러 사이트에 동시에 모집하기도 합니다. 중복 선정에 주의하세요.</li>
          <li>패널티 규정은 사이트마다 다릅니다. 가입할 때 리뷰 기한과 취소 규정을 읽어 두세요.</li>
          <li>bleach에서 여러 사이트를 한 번에 보고, 마음에 드는 캠페인만 원래 사이트에서 신청하면 됩니다.</li>
        </ul>
      </section>
    </>
  );
}

function CampaignTypes() {
  return (
    <>
      <Summary
        items={[
          "방문: 매장에서 체험. 가장 많고, 일정 조율이 필요하다",
          "제품: 집으로 받는다. 지역 상관없이 신청 가능",
          "환급: 내 돈으로 먼저 산다. 조건을 꼼꼼히 확인",
        ]}
      />

      <section>
        <h2>한눈에 비교</h2>
        <Table
          head={["방식", "하는 일", "지역", "내 돈", "주의할 점"]}
          rows={[
            ["방문", "매장에 가서 체험", "중요", "없음*", "방문 날짜 조율, 제공 금액 초과분"],
            ["제품", "집으로 받아 사용", "무관", "없음", "받은 날부터 기한 시작"],
            ["환급", "직접 사고 돌려받기", "무관", "먼저 결제", "판매처·옵션, 환급 시기"],
            ["기자단", "자료로 소개 글 작성", "무관", "없음", "써 본 것처럼 쓰지 않기"],
          ]}
          caption="* 제공 범위를 넘는 금액은 직접 낼 수 있습니다."
        />
      </section>

      <section>
        <h2>방문 체험</h2>
        <ul>
          <li>선정되면 업체와 방문 날짜를 직접 잡습니다. 예약 가능한 요일을 먼저 확인하세요.</li>
          <li>&ldquo;2인 ○만 원&rdquo;처럼 제공 범위가 정해져 있습니다.</li>
          <li>못 가게 되면 바로 업체와 사이트에 알리세요. 연락 없이 빠지는 것이 가장 큰 감점입니다.</li>
        </ul>
      </section>

      <section>
        <h2>제품 제공</h2>
        <ul>
          <li>배송 주소와 연락처를 정확히 등록해 두세요.</li>
          <li>사용 전후 비교처럼 시간이 걸리는 요구가 있는지 가이드를 먼저 읽으세요.</li>
        </ul>
      </section>

      <section>
        <h2>구매 후 환급</h2>
        <Callout tone="warn" title="신청 전 세 가지 확인">
          환급 금액과 시기 · 지정 판매처와 옵션 · 리뷰 유지 기간. 영수증과 주문 내역은 환급이 끝날 때까지 보관하세요.
        </Callout>
      </section>

      <section>
        <h2>기자단</h2>
        <p>
          업체 자료로 소개 글을 쓰고 원고료를 받습니다. 직접 써 본 것처럼 쓰면 안 되고, 광고 글 비중이 커지면 블로그 신뢰도가
          떨어질 수 있습니다.
        </p>
      </section>

      <Callout title="어디서부터 시작할까">
        동네에 캠페인이 많으면 방문, 시간이 부족하면 제품부터. 환급과 기자단은 익숙해진 뒤에 고려하세요.
      </Callout>
    </>
  );
}

function ReviewWriting() {
  return (
    <>
      <Summary
        items={[
          "체험 전에 가이드부터 읽는다",
          "광고 표시는 제목이나 첫머리에 분명하게",
          "기한과 유지 기간을 지킨다",
        ]}
      />

      <section>
        <h2>1. 가이드 먼저 읽기</h2>
        <p>체험하기 전에 확인해야 다시 방문하거나 사진을 다시 찍는 일이 없습니다.</p>
        <Table
          head={["확인할 것", "예시"]}
          rows={[
            ["필수 키워드·제목 문구", "‘강남역 파스타’를 제목에 포함"],
            ["사진·글자 수", "사진 15장 이상, 1,000자 이상"],
            ["꼭 들어갈 장면", "외관, 메뉴판, 대표 메뉴"],
            ["기한", "방문 후 7일 안에 등록, 6개월 유지"],
          ]}
          caption="예시는 이해를 돕기 위한 것으로, 실제 기준은 캠페인마다 다릅니다."
        />
      </section>

      <section>
        <h2>2. 사진은 이 순서로</h2>
        <IconGrid
          items={[
            { icon: DoorOpenIcon, label: "입구·간판", text: "어디인지 바로 알게" },
            { icon: ArmchairIcon, label: "내부 분위기", text: "좌석, 인테리어" },
            { icon: FileTextIcon, label: "메뉴판·가격", text: "읽는 사람이 가장 궁금한 것" },
            { icon: UtensilsIcon, label: "받은 것", text: "나오자마자, 밝은 곳에서" },
          ]}
          caption="이 순서대로 찍으면 글 흐름도 자연스럽게 잡힙니다. 다른 손님 얼굴은 나오지 않게."
        />
      </section>

      <section>
        <h2>3. 읽는 사람이 궁금한 것 쓰기</h2>
        <p>
          위치·주차, 영업시간, 가격, 양, 좋았던 점과 아쉬운 점. 체험단이라도 솔직하게 쓰고, 아쉬운 점은 정중하게 적으면 오히려
          신뢰를 얻습니다.
        </p>
      </section>

      <section>
        <h2>4. 광고 표시</h2>
        <p>
          대가를 받고 쓴 글은 그 사실을 알아보기 쉽게 밝혀야 합니다(공정거래위원회 추천·보증 심사지침). 체험단 사이트도 대부분
          표시 문구를 정해 둡니다.
        </p>
        <div className="mt-3">
          <DoDont
            dos={["제목이나 글 첫머리에 “업체로부터 제품을 제공받아 작성한 글입니다”", "사이트가 정한 표시 문구·배너 그대로 사용"]}
            donts={["글 맨 끝에 작게", "‘더보기’ 안이나 해시태그 사이에 숨기기"]}
          />
        </div>
      </section>

      <section>
        <h2>5. 하지 말아야 할 것</h2>
        <DoDont
          dos={["기한 전에 등록하고, 못 지킬 것 같으면 미리 연락", "검수 수정 요청은 기한 안에 반영"]}
          donts={["체험하지 않은 내용 지어내기", "효능 과장 (특히 건강식품·화장품)", "남의 사진·글 가져다 쓰기"]}
        />
      </section>
    </>
  );
}

function VideoReviews() {
  return (
    <>
      <Summary
        items={[
          "블로그 없이 인스타·유튜브 계정만으로 신청할 수 있다",
          "모집 인원이 적어 경쟁이 빨리 오른다",
          "첫 2~3초에 무엇을 소개하는지 보여 준다",
        ]}
      />

      <section>
        <h2>채널별 특징</h2>
        <Table
          head={["채널", "많은 캠페인", "특징"]}
          rows={[
            ["인스타 릴스", "맛집·카페·뷰티", "팔로워 수보다 최근 게시물 분위기를 보는 업체가 많다"],
            ["네이버 클립", "맛집·카페", "네이버 검색·지도에 노출. 블로그 하던 사람이 시작하기 쉽다"],
            ["유튜브 쇼츠·틱톡", "제품", "제품 체험 캠페인 비중이 높다"],
          ]}
        />
      </section>

      <section>
        <h2>블로그 체험단과 다른 점</h2>
        <ul>
          <li>한 번에 1~3명만 뽑는 캠페인이 많아 신청자가 조금만 몰려도 경쟁률이 오릅니다.</li>
          <li>영상 길이, 첫 장면, 자막, 음악, 해시태그, 업체 계정 태그까지 정해 두는 경우가 많습니다.</li>
        </ul>
      </section>

      <section>
        <h2>구성 예시</h2>
        <Storyboard
          frames={[
            { time: "0~3초", title: "결과부터", text: "대표 메뉴 클로즈업 + 가게 이름 자막" },
            { time: "3~10초", title: "가는 길", text: "외관·간판, 위치 자막" },
            { time: "10~25초", title: "체험", text: "메뉴 여러 컷, 먹는 장면" },
            { time: "25~30초", title: "정리", text: "가격·한줄평, 광고 표시" },
          ]}
        />
      </section>

      <section>
        <h2>촬영 체크리스트</h2>
        <IconGrid
          items={[
            { icon: SmartphoneIcon, label: "세로 9:16", text: "처음부터 세로로" },
            { icon: CameraIcon, label: "짧은 컷 여러 개", text: "편집할 때 고를 수 있게" },
            { icon: ClockIcon, label: "첫 2~3초", text: "무엇을 소개하는지 바로" },
            { icon: MapPinIcon, label: "위치 정보", text: "자막이나 위치 태그로" },
          ]}
          caption="매장 음악·다른 손님 목소리는 빼고, 배경 음악은 플랫폼 제공 음원을 쓰세요."
        />
      </section>

      <Callout tone="warn" title="영상에도 광고 표시">
        플랫폼의 유료 광고 표시 기능, 자막, 설명란 첫 줄 중 하나로 분명히 밝히세요.
      </Callout>
    </>
  );
}
