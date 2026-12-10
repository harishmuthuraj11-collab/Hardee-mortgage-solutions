import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { VERBATIM_COPY } from '../data/business';
import { RESOURCE_ARTICLES } from '../data/resources';
import { NotFoundPage } from './NotFoundPage';

export function ArticlePage() {
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const article = articleSlug ? RESOURCE_ARTICLES.find((a) => a.slug === articleSlug) : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources/' },
    { name: article.title, path: `/resources/article/${article.slug}/` },
  ];

  return (
    <>
      <SeoHead
        title={`${article.title} | Hardee Mortgage Solutions`}
        description={article.summary}
        canonicalPath={`/resources/article/${article.slug}/`}
        breadcrumbs={breadcrumbs}
      />

      <article className="bg-obsidian border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-gold mb-4">
            <span>{article.categoryLabel}</span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-400">{article.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            {article.title}
          </h1>
          <p className="mt-5 text-lg text-neutral-300 leading-relaxed">{article.summary}</p>

          <div className="mt-10 pt-10 border-t border-white/10 space-y-10">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-2xl font-semibold text-white">{sec.heading}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-base text-neutral-300 leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2.5 pt-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base text-neutral-200">
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-white/10 bg-graphite-900/90 p-6 space-y-4">
            <p className="text-xs text-neutral-400 leading-relaxed">
              <strong className="text-white">General Information Notice:</strong> {VERBATIM_COPY.disclaimer}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Link
                to="/resources/"
                className="inline-flex items-center gap-1.5 text-sm text-neutral-300 hover:text-gold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Resources
              </Link>
              <div className="flex flex-wrap gap-3">
                <ActionButton to={article.relatedServicePath} variant="ghost" size="sm">
                  {article.relatedServiceLabel}
                </ActionButton>
                <ActionButton to="/contact-us/" variant="light" size="sm">
                  Book a Consultation
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
