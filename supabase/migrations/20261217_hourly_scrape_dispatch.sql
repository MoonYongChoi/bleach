-- GitHub 예약 실행(schedule)은 하루 몇 번만 돌아서, 매시간 DB(pg_cron)가 GitHub에 수집 시작(workflow_dispatch)을 보낸다.
-- 토큰은 Supabase Vault의 'github_dispatch_token' 비밀값에서 읽는다 (코드·마이그레이션에 넣지 않는다).
-- 토큰 권한: MoonYongChoi/bleach 저장소의 Actions 읽기/쓰기만 있는 fine-grained token.
create extension if not exists pg_net;

create or replace function public.dispatch_scrape()
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  token text;
begin
  select decrypted_secret into token from vault.decrypted_secrets where name = 'github_dispatch_token' limit 1;
  if token is null or token = '' then
    raise notice 'github_dispatch_token not set in vault — skipping';
    return null;
  end if;
  return net.http_post(
    url := 'https://api.github.com/repos/MoonYongChoi/bleach/actions/workflows/scrape.yml/dispatches',
    body := jsonb_build_object('ref', 'main'),
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || token,
      'Accept', 'application/vnd.github+json',
      'X-GitHub-Api-Version', '2022-11-28',
      'User-Agent', 'bleach-scrape-dispatch'
    ),
    timeout_milliseconds := 10000
  );
end;
$$;

revoke all on function public.dispatch_scrape() from public, anon, authenticated;

select cron.schedule('dispatch_scrape', '17 * * * *', $$select public.dispatch_scrape()$$);
