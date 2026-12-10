import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPage } from "@/components/info-page";
import { GUIDES, guideBySlug } from "@/lib/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guide/[slug]">): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return {
    title: `${g.title} — bleach 체험단 가이드`,
    description: g.description,
    alternates: { canonical: `/guide/${g.slug}` },
    openGraph: { type: "article", title: g.title, description: g.description, url: `/guide/${g.slug}` },
  };
}

export default async function GuidePage({ params }: PageProps<"/guide/[slug]">) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const Body = g.body;
  const others = GUIDES.filter((x) => x.slug !== g.slug);

  return (
    <InfoPage title={g.title} updated={`${g.updated} 작성`} back={{ href: "/guide", label: "체험단 가이드" }}>
      <Body />

      <section className="border-t border-border pt-5">
        <h2>다른 가이드</h2>
        <ul>
          {others.map((x) => (
            <li key={x.slug}>
              <Link href={`/guide/${x.slug}`}>{x.title}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          지금 모집 중인 체험단은 <Link href="/">bleach 첫 화면</Link>에서 지역·카테고리·경쟁률로 걸러 볼 수 있습니다.
        </p>
      </section>
    </InfoPage>
  );
}
