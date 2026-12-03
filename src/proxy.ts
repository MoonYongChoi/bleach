import { NextResponse, type NextRequest } from "next/server";
import { isAdminAuthorization } from "@/lib/admin-auth";

/**
 * /admin 은 Basic 인증으로 막는다. Vercel 환경변수 ADMIN_PASSWORD(필수)와 ADMIN_USER(선택, 기본 "admin").
 * 비밀번호를 설정하지 않으면 페이지가 없는 것처럼 404를 돌려준다.
 */
export function proxy(request: NextRequest) {
  if (!process.env.ADMIN_PASSWORD) return new NextResponse("Not Found", { status: 404 });
  if (isAdminAuthorization(request.headers.get("authorization"))) return NextResponse.next();
  return new NextResponse("인증이 필요합니다", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="bleach admin", charset="UTF-8"' },
  });
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
