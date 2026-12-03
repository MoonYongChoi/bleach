// /admin/requests 사이트 추가 요청 조회·상태 변경 (서버 전용).
// platform_requests는 요청자 메일이 있어 공개 키로 읽을 수 없게 막아 두었다 → SUPABASE_SERVICE_ROLE_KEY로 읽는다.
// 브라우저 코드에서 import 하지 말 것.
import { createClient } from "@supabase/supabase-js";

export const REQUEST_STATUSES = ["new", "reviewing", "added", "rejected"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const REQUEST_STATUS_LABELS: Record<RequestStatus, string> = {
  new: "새 요청",
  reviewing: "검토 중",
  added: "추가함",
  rejected: "거절",
};

export interface PlatformRequest {
  id: string;
  site_name: string;
  site_url: string | null;
  note: string | null;
  contact_email: string | null;
  status: RequestStatus;
  created_at: string;
}

export function isRequestStatus(v: unknown): v is RequestStatus {
  return typeof v === "string" && (REQUEST_STATUSES as readonly string[]).includes(v);
}

function adminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return null;
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function listRequests(
  status?: RequestStatus
): Promise<{ rows: PlatformRequest[]; counts: Record<RequestStatus, number>; error?: string }> {
  const counts = { new: 0, reviewing: 0, added: 0, rejected: 0 };
  const admin = adminClient();
  if (!admin) return { rows: [], counts, error: "SUPABASE_SERVICE_ROLE_KEY가 설정되지 않았습니다" };

  // 요청은 많아야 수백 건 — 상태별 개수는 전체를 읽어 센다
  const { data, error } = await admin
    .from("platform_requests")
    .select("id, site_name, site_url, note, contact_email, status, created_at")
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) return { rows: [], counts, error: error.message };

  const all = (data ?? []) as PlatformRequest[];
  for (const r of all) if (isRequestStatus(r.status)) counts[r.status]++;
  return { rows: status ? all.filter((r) => r.status === status) : all, counts };
}

export async function setRequestStatus(id: string, status: RequestStatus): Promise<string | null> {
  const admin = adminClient();
  if (!admin) return "SUPABASE_SERVICE_ROLE_KEY가 설정되지 않았습니다";
  const { error } = await admin.from("platform_requests").update({ status }).eq("id", id);
  return error?.message ?? null;
}
