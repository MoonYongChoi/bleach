/**
 * /admin Basic 인증 확인 — proxy.ts와 서버 액션이 같이 쓴다.
 * Vercel 환경변수 ADMIN_PASSWORD(필수)와 ADMIN_USER(선택, 기본 "admin"). 비밀번호가 없으면 항상 거부.
 */
export function isAdminAuthorization(header: string | null | undefined): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !header?.startsWith("Basic ")) return false;
  const user = process.env.ADMIN_USER || "admin";
  let decoded = "";
  try {
    decoded = atob(header.slice(6));
  } catch {
    return false;
  }
  return safeEqual(decoded, `${user}:${password}`);
}

/** 길이가 같을 때 글자마다 비교 시간을 같게 */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
