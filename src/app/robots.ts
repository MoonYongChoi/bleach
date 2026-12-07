import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 검색엔진·광고 심사 크롤러용. 운영자 페이지와 내부 API만 막는다.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
