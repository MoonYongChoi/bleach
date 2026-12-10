import { cacheLife } from "next/cache";
import { supabase } from "@/lib/supabase";

/**
 * 플랫폼 소개 페이지(/platforms)에 쓰는 정보. 설명 글은 직접 쓴 것이고, 숫자는 DB 뷰 platform_stats에서
 * 그때그때 읽는다. slug는 scraper/connectors 의 key와 같다. 순서는 PLATFORMS(lib/campaigns.ts)와 같게 둔다.
 */
export interface PlatformInfo {
  slug: string;
  name: string;
  url: string;
  /** 목록·검색 결과에 쓰는 한 줄 요약 */
  summary: string;
  /** 본문 문단 */
  about: string[];
  /** 이 사이트를 쓸 때 알아 두면 좋은 점 */
  tips: string[];
}

export const PLATFORM_INFO: PlatformInfo[] = [
  {
    slug: "revu",
    name: "레뷰",
    url: "https://www.revu.net",
    summary: "오래 운영된 대형 체험단 사이트. 방문형과 제품형이 고르게 올라오고 경쟁이 센 편",
    about: [
      "레뷰는 국내에서 오래 운영된 체험단 사이트 가운데 하나로, 맛집·뷰티·생활 분야의 방문 체험과 집으로 받는 제품 체험이 고르게 올라옵니다. 블로그 리뷰가 중심이지만 인스타그램, 릴스, 유튜브 쇼츠 같은 영상 리뷰 캠페인도 꾸준히 있습니다.",
      "모집 목록 전체는 로그인해야 볼 수 있습니다. 이름이 알려진 브랜드 캠페인이 많아서 신청자가 몰리는 편이라, bleach에서 보면 다른 사이트보다 경쟁률 중앙값이 높게 나오는 경우가 많습니다.",
    ],
    tips: [
      "신청자가 많은 대신 모집 인원도 큰 캠페인이 많습니다. 경쟁률만 보지 말고 모집 인원도 함께 보세요.",
      "제품형 캠페인 비중이 다른 사이트보다 높아서, 지방에 살아도 고를 거리가 많은 편입니다.",
    ],
  },
  {
    slug: "pavlovu",
    name: "파블로",
    url: "https://pavlovu.com",
    summary: "블로그·인스타·유튜브 캠페인이 섞여 있고, 마감일을 목록에 잘 드러내지 않는 사이트",
    about: [
      "파블로는 블로그와 인스타그램, 유튜브 캠페인을 함께 모집하는 체험단 사이트입니다. 방문 체험이 가장 많고, 제품 제공과 구매 후 환급형 캠페인도 섞여 있습니다.",
      "목록에 정확한 마감일 대신 남은 날짜만 보이거나 아예 표시하지 않는 경우가 많아, bleach에서는 파블로 캠페인 상당수가 마감일 없이(상시모집처럼) 보입니다. 신청 인원도 공개하지 않는 캠페인이 많아 경쟁률이 나오지 않는 경우가 많습니다.",
    ],
    tips: [
      "마감일이 안 보이는 캠페인은 원래 사이트에서 모집 기간을 꼭 확인하세요.",
      "경쟁률 정보가 적은 대신 모집 인원이 큰 캠페인이 많은 편입니다.",
    ],
  },
  {
    slug: "reviewnote",
    name: "리뷰노트",
    url: "https://www.reviewnote.co.kr",
    summary: "bleach가 모으는 사이트 중 모집 건수가 가장 많은 곳. 전국 방문 체험이 중심",
    about: [
      "리뷰노트는 bleach가 모으는 사이트 가운데 모집 중인 캠페인 수가 가장 많은 곳입니다. 대부분이 매장에 직접 가는 방문 체험이고, 서울·경기뿐 아니라 부산, 경남 등 지방 캠페인도 많아 사는 곳 가까이에서 고르기 좋습니다.",
      "캠페인마다 신청 인원을 공개해서 경쟁률을 바로 알 수 있습니다. 모집 인원이 적은 동네 가게 캠페인이 많아, 신청자가 모집 인원보다 적은(경쟁률 1 미만) 캠페인도 꽤 자주 보입니다.",
    ],
    tips: [
      "캠페인 수가 많아 지역 필터를 동네(시/군/구) 단위까지 좁혀 보는 것이 좋습니다.",
      "bleach에서 '경쟁 낮은순'으로 정렬하면 신청자가 적은 캠페인부터 볼 수 있습니다.",
    ],
  },
  {
    slug: "seoulouba",
    name: "서울오빠",
    url: "https://www.seoulouba.co.kr",
    summary: "서울·수도권 방문 체험 위주의 사이트. bleach에서는 수집 주기가 다른 곳보다 깁니다",
    about: [
      "서울오빠는 이름처럼 서울과 수도권의 방문 체험이 많은 체험단 사이트입니다. 맛집·뷰티 매장 체험이 중심이고, 주말 방문 가능 여부 같은 조건을 태그로 보여 줍니다.",
      "서울오빠는 클라우드 서버에서의 접속을 막고 있어, bleach는 다른 사이트보다 드물게(운영자 PC에서) 모읍니다. 그래서 bleach에 보이는 서울오빠 캠페인 수는 실제보다 적을 수 있습니다.",
    ],
    tips: ["bleach에 보이는 수가 적더라도 원래 사이트에는 더 많은 캠페인이 있을 수 있으니, 관심 있으면 직접 들어가 보세요."],
  },
  {
    slug: "dinnerqueen",
    name: "디너의여왕",
    url: "https://dinnerqueen.net",
    summary: "맛집 방문 체험과 짧은 영상(릴스·네이버 클립) 캠페인이 많은 사이트",
    about: [
      "디너의여왕은 맛집·카페 방문 체험이 중심인 체험단 사이트입니다. 블로그 리뷰뿐 아니라 인스타그램 릴스와 네이버 클립 같은 짧은 영상 리뷰 캠페인이 특히 많아, 영상 리뷰를 하는 사람에게 선택지가 넓습니다.",
      "한 캠페인에서 뽑는 인원이 적은 대신 캠페인 수가 많고, 신청 인원을 공개합니다. bleach 기준으로 경쟁률 중앙값이 낮은 편이라, 처음 체험단을 시작하는 사람이 도전해 보기 좋습니다.",
    ],
    tips: [
      "리뷰 채널 필터에서 '클립'이나 '릴스'를 고르면 영상 캠페인만 볼 수 있습니다.",
      "모집 인원이 1~3명인 캠페인이 많아 경쟁률이 금방 올라갑니다. 마감이 가까운 캠페인보다 새로 올라온 캠페인을 노려 보세요.",
    ],
  },
  {
    slug: "modublog",
    name: "모두블로그",
    url: "https://www.modublog.co.kr",
    summary: "블로그 리뷰 중심의 작은 사이트. 제품 제공형 비중이 높은 편",
    about: [
      "모두블로그는 이름처럼 블로그 리뷰 캠페인이 중심인 체험단 사이트입니다. 규모는 작지만 집으로 받는 제품 체험 비중이 높고, 한 캠페인에서 뽑는 인원이 많은 편입니다.",
      "일부 캠페인은 마감일 없이 상시로 모집합니다. 이런 캠페인은 bleach에서 '상시모집'으로 분류되어 마감 임박순 정렬에서는 맨 뒤에 나옵니다.",
    ],
    tips: ["제품 체험 위주라 지역과 상관없이 신청할 수 있는 캠페인이 많습니다."],
  },
  {
    slug: "weu",
    name: "위유",
    url: "https://weu.kr",
    summary: "최근 bleach에 추가된 사이트. 블로그 방문 체험 위주",
    about: [
      "위유는 블로그 리뷰 방문 체험을 주로 모집하는 체험단 사이트입니다. 맛집과 뷰티 매장 캠페인이 많고, 캠페인마다 신청 인원을 공개합니다.",
      "규모는 큰 사이트보다 작지만 그만큼 신청자도 덜 몰리는 편이라, 경쟁이 센 대형 사이트와 함께 신청해 두면 선정 기회를 넓힐 수 있습니다.",
    ],
    tips: ["캠페인 수가 많지 않아 bleach에서 '사이트' 필터로 위유만 골라 한 번에 훑어보기 좋습니다."],
  },
];

export function platformBySlug(slug: string): PlatformInfo | undefined {
  return PLATFORM_INFO.find((p) => p.slug === slug);
}

export function platformByName(name: string): PlatformInfo | undefined {
  return PLATFORM_INFO.find((p) => p.name === name);
}

export interface NamedCount {
  name: string;
  count: number;
}

/** DB 뷰 public.platform_stats 한 줄 (모집 중인 체험단만 센 값) */
export interface PlatformStats {
  platform: string;
  active: number;
  visit: number;
  delivery: number;
  purchase: number;
  press: number;
  ch_blog: number;
  ch_instagram: number;
  ch_youtube: number;
  ch_clip: number;
  /** 경쟁률을 계산할 수 있는(신청·모집 인원이 공개된) 체험단 수 */
  rated: number;
  median_rate: number | null;
  /** 신청자가 모집 인원보다 적은 체험단 수 */
  under_one: number;
  avg_recruit: number | null;
  /** 마감일이 없는(상시모집) 체험단 수 */
  open_ended: number;
  top_sidos: NamedCount[];
  top_categories: NamedCount[];
}

/**
 * 플랫폼별 통계와 집계 시각(KST 날짜). 하루 몇 번 수집할 때만 바뀌므로 길게 캐시한다.
 * DB에 못 닿으면 빈 배열 — 페이지는 숫자 없이 설명만 보여 준다.
 */
export async function cachedPlatformStats(): Promise<{ stats: PlatformStats[]; asOf: string }> {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 3600, expire: 86400 });
  const asOf = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", dateStyle: "long" }).format(new Date());
  try {
    const { data, error } = await supabase.from("platform_stats").select("*");
    if (error) throw error;
    return { stats: (data ?? []) as PlatformStats[], asOf };
  } catch (e) {
    console.error("platform stats unavailable", e);
    return { stats: [], asOf };
  }
}

/** 0.123 → "12%" */
export function percent(part: number, whole: number): string {
  if (!whole) return "0%";
  return `${Math.round((part / whole) * 100)}%`;
}

/** 경쟁률 표시: 2.5 → "2.5:1", 1 미만 → "여유" */
export function rateText(rate: number | null): string {
  if (rate == null) return "-";
  if (rate < 1) return "여유";
  return `${Math.round(rate * 10) / 10}:1`;
}
