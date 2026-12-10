import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { PLATFORM_INFO } from "@/lib/platforms";
import { SITE_URL } from "@/lib/site";

// 사이트 안의 페이지 목록. 가이드·플랫폼은 lib/guides.tsx, lib/platforms.ts에 더하면 여기에도 자동으로 붙는다.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/guide`, changeFrequency: "weekly", priority: 0.8 },
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/guide/${g.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/platforms`, changeFrequency: "daily", priority: 0.8 },
    ...PLATFORM_INFO.map((p) => ({ url: `${SITE_URL}/platforms/${p.slug}`, changeFrequency: "daily" as const, priority: 0.7 })),
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
