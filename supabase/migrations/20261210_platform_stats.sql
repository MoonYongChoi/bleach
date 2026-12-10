-- 플랫폼 소개 페이지(/platforms)용 집계. 모집 중(is_active) 체험단만 센다.
create or replace view public.platform_stats with (security_invoker = true) as
select
  c.platform,
  count(*)::int as active,
  count(*) filter (where campaign_type = '방문')::int as visit,
  count(*) filter (where campaign_type = '배송')::int as delivery,
  count(*) filter (where campaign_type = '구매')::int as purchase,
  count(*) filter (where campaign_type = '기자단')::int as press,
  count(*) filter (where 'blog' = any(review_channels))::int as ch_blog,
  count(*) filter (where review_channels && array['instagram','reels'])::int as ch_instagram,
  count(*) filter (where review_channels && array['youtube','shorts'])::int as ch_youtube,
  count(*) filter (where 'clip' = any(review_channels))::int as ch_clip,
  count(apply_rate)::int as rated,
  round(percentile_cont(0.5) within group (order by apply_rate)::numeric, 2)::float8 as median_rate,
  count(*) filter (where apply_rate < 1)::int as under_one,
  round(avg(recruit_count), 1)::float8 as avg_recruit,
  count(*) filter (where deadline_date is null)::int as open_ended,
  coalesce((select jsonb_agg(jsonb_build_object('name', s, 'count', n)) from (
     select region_sido s, count(*)::int n from public.campaigns c2
     where c2.platform = c.platform and c2.is_active and c2.region_sido is not null
     group by 1 order by 2 desc limit 5) t), '[]'::jsonb) as top_sidos,
  coalesce((select jsonb_agg(jsonb_build_object('name', s, 'count', n)) from (
     select category s, count(*)::int n from public.campaigns c2
     where c2.platform = c.platform and c2.is_active and c2.category is not null
     group by 1 order by 2 desc limit 5) t), '[]'::jsonb) as top_categories
from public.campaigns c
where c.is_active
group by c.platform;

grant select on public.platform_stats to anon, authenticated;
