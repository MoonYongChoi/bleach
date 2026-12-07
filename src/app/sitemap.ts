import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 사이트 안의 페이지 목록. 새 페이지(가이드 글 등)를 만들면 여기에도 추가한다.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
