-- 관리자 수집 회차 목록의 페이지 나누기용: 회차(run_id)마다 한 줄
create or replace view public.admin_run_list with (security_invoker = true) as
select run_id, min(started_at) as started_at
from public.scrape_runs
group by run_id;

grant select on public.admin_run_list to anon, authenticated;
