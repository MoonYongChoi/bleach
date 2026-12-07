// 사이트 공통 정보. 문의 메일은 Vercel 환경변수 NEXT_PUBLIC_CONTACT_EMAIL로 넣는다 (코드에 개인 메일을 적지 않기 위해).
export const SITE_NAME = "bleach";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

/**
 * og:image·canonical·sitemap 같은 절대 주소의 기준 (원래 주소). Vercel에서는 NEXT_PUBLIC_SITE_URL이 없어도
 * bleach.moo-ro.com을 쓴다 — 루트 도메인(moo-ro.com)에서도 같은 화면이 열리므로 자동 감지에 맡기지 않는다.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL ? "https://bleach.moo-ro.com" : "http://localhost:3000");
