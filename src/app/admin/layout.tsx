import { AdminNav } from "@/components/admin/admin-nav";

// 모든 관리자 페이지 공통: 맨 위 메뉴(수집 현황 · 사이트 요청 · 이용 기록)
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-card">
      <AdminNav />
      {children}
    </div>
  );
}
