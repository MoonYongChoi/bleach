"use server";

import { headers } from "next/headers";
import { refresh } from "next/cache";
import { isAdminAuthorization } from "@/lib/admin-auth";
import { isRequestStatus, setRequestStatus } from "@/lib/admin-requests";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** 요청 상태 바꾸기. 서버 액션은 어느 주소로든 호출될 수 있어 /admin 인증을 여기서도 다시 확인한다. */
export async function updateRequestStatus(formData: FormData): Promise<void> {
  if (!isAdminAuthorization((await headers()).get("authorization"))) {
    throw new Error("인증이 필요합니다");
  }
  const id = formData.get("id");
  const status = formData.get("status");
  if (typeof id !== "string" || !UUID_RE.test(id) || !isRequestStatus(status)) {
    throw new Error("잘못된 요청입니다");
  }
  const error = await setRequestStatus(id, status);
  if (error) throw new Error(`저장하지 못했습니다: ${error}`);
  refresh();
}
