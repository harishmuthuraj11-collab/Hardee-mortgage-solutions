import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { RESOURCE_ARTICLES, RESOURCE_CATEGORIES } from '../data/resources';

interface ResourcesPageProps {
  categorySlug?: string;
}

export function ResourcesPage({ categorySlug }: ResourcesPageProps) {
  const activeCategory = categorySlug
    ? RESOURCE_CATEGORIES.find((c) => c.slug === categorySlug)
    : undefined;

  const filteredArticles = activeCategory
    ? RESOURCE_ARTICLES.filter((a) => a.categorySlug === activeCategory.slug)
    : RESOURCE_ARTICLES;

  const breadcrumbs = activeCategory
    ? [
        { name: 'Home', path: '/' },
        { name: 'Resources', path: '/resources/' },
        { name: activeCategory.title, path: activeCategory.path },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Resources', path: '/resources/' },
      ];

  const pageTitle = activeCategory
    ? `${activeCategory.title} | Hardee Mortgage Solutions`
    : 'Mortgage & Finance Resources & Guides | Hardee Mortgage Solutions';

  const pageDesc = activeCategory
    ? activeCategory.description
    : 'Explore practical Australian home loan, first home buyer, refinancing, investment and business finance guides from Hardee Mortgage Solutions.';

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={pageDesc}
        canonicalPath={activeCategory ? activeCategory.path : '/resources/'}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-obsidian arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow-label text-gold block">Resource Library · General Information</span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              {activeCategory ? activeCategory.title : 'Australian Mortgage & Finance Guides'}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">{pageDesc}</p>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            <Link
              to="/resources/"
              className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                !activeCategory
                  ? 'border-gold bg-gold text-obsidian font-semibold'
                  : 'border-white/15 text-neutral-300 hover:border-gold hover:text-gold'
              }`}
            >
              All Guides
            </Link>
            {RESOURCE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={cat.path}
                className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                  activeCategory?.slug === cat.slug
                    ? 'border-gold bg-gold text-obsidian font-semibold'
                    : 'border-white/15 text-neutral-300 hover:border-gold hover:text-gold'
                }`}
              >
                {cat.title}
              </Link>
            ))}
            <Link
              to="/resources/faqs/"
              className="text-xs px-4 py-2 rounded-full border border-white/15 text-neutral-300 hover:border-gold hover:text-gold transition-colors"
            >
              FAQs
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-graphite-950 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/resources/article/${article.slug}/`}
                className="group corner-frame editorial-panel p-6 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-4">
                    <span className="text-gold font-medium uppercase tracking-wider">{article.categoryLabel}</span>
                    <span className="text-neutral-500">{article.readTime}</span>
                  </div>
                  <h2 className="text-lg font-semibold text-white group-hover:text-gold transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed">{article.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-300">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-gold" /> Read guide
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-gold transition-colors" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 rounded-xl border border-white/10 bg-obsidian p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-semibold text-white">Have Questions About Your Specific Situation?</h2>
              <p className="text-sm text-neutral-400 mt-1">
                These guides are general information only. Book a tailored consultation with Jay Arumugam.
              </p>
            </div>
            <ActionButton to="/contact-us/" variant="gold" size="md">
              Book a Consultation
            </ActionButton>
          </div>
        </div>
      </section>
    </>
  );
}
