import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ENCYCLOPEDIA_ARTICLES } from "@/data/encyclopedia";
import { ReadingProgress } from "@/components/encyclopedia/ReadingProgress";
import { TagPill } from "@/components/ui/Badge";

export async function generateStaticParams() {
  return ENCYCLOPEDIA_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ENCYCLOPEDIA_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function EncyclopediaArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ENCYCLOPEDIA_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = article.relatedSlugs
    .map((s) => ENCYCLOPEDIA_ARTICLES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="min-h-screen bg-space-black pt-16">
      <ReadingProgress />

      {/* Header */}
      <header className="border-b border-white/10 bg-[#050812]">
        <div className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 lg:py-20">
          <Link
            href="/encyclopedia"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-stellar-cyan"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Encyclopedia
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <TagPill>{article.category}</TagPill>
            <TagPill>{article.level}</TagPill>
            <span className="font-mono text-[11px] text-ink-muted">
              {article.readTimeMin} min read
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink-primary sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary">
            {article.excerpt}
          </p>
        </div>
      </header>

      {/* Body + Fact Sidebar */}
      <div className="mx-auto grid max-w-[1100px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_290px] lg:py-20">
        <div>
          {article.image && (
            <figure className="mb-10 overflow-hidden rounded-sm border border-white/10 bg-black">
              <img
                src={article.image}
                alt={article.imageAlt || article.title}
                className="aspect-[16/9] w-full object-cover"
              />
              {article.credit && (
                <figcaption className="border-t border-white/10 bg-[#080D1A] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  Credit: {article.credit}
                </figcaption>
              )}
            </figure>
          )}

          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-medium text-ink-primary sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-base leading-[1.8] text-ink-secondary">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Scientific Fact Panel */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-md border border-white/10 bg-[#080D1A] p-5">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stellar-cyan">
              Key Scientific Facts
            </h2>
            <dl className="mt-4 divide-y divide-white/[0.08]">
              {article.keyFacts.map((kf) => (
                <div key={kf.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {kf.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-primary">{kf.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {related.length > 0 && (
            <div className="rounded-md border border-white/10 bg-[#080D1A] p-5">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Related Reading
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/encyclopedia/${rel.slug}`}
                      className="group flex items-start justify-between gap-2 text-sm text-ink-primary hover:text-stellar-cyan"
                    >
                      <span>{rel.title}</span>
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-stellar-cyan" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
