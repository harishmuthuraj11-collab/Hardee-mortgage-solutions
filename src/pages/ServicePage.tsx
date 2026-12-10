import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO, VERBATIM_COPY } from '../data/business';
import { ALL_LOCATIONS } from '../data/locations';
import { SERVICE_PAGES } from '../data/services';

interface ServicePageProps {
  serviceKey: string;
}

export function ServicePage({ serviceKey }: ServicePageProps) {
  const service = SERVICE_PAGES[serviceKey];
  if (!service) return null;

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: service.title, path: service.path },
  ];

  const EXTRA_LINK_META: Record<string, { title: string; summary: string; path: string }> = {
    '/calculators/': {
      title: 'Loan & Borrowing Calculators',
      summary: 'Illustrative repayment, extra repayment and borrowing capacity tools.',
      path: '/calculators/',
    },
    '/contact-us/': {
      title: 'Contact Hardee Mortgage Solutions',
      summary: 'Speak directly with Jay Arumugam in Denham Court NSW 2565.',
      path: '/contact-us/',
    },
    '/locations/mortgage-broker-denham-court/': {
      title: 'Denham Court Head Office',
      summary: 'Local mortgage broker serving Denham Court and South-West Sydney.',
      path: '/locations/mortgage-broker-denham-court/',
    },
    '/resources/first-home-buyer-guides/': {
      title: 'First Home Buyer Guides',
      summary: 'Guides on deposit planning, pre-approval and first-home lending steps.',
      path: '/resources/first-home-buyer-guides/',
    },
    '/resources/refinancing-guides/': {
      title: 'Refinancing Guides',
      summary: 'Learn when to review rates and how usable home equity works.',
      path: '/resources/refinancing-guides/',
    },
    '/resources/investment-finance-guides/': {
      title: 'Investment Finance Guides',
      summary: 'Insights on investment lending, commercial property and equipment finance.',
      path: '/resources/investment-finance-guides/',
    },
  };

  const relatedLinks = service.relatedPaths
    .map((path) => {
      const slug = path.replace(/\//g, '');
      const svc = SERVICE_PAGES[slug];
      if (svc) {
        return { title: svc.title, summary: svc.cardSummary, path: svc.path };
      }
      return EXTRA_LINK_META[path] || null;
    })
    .filter((item): item is { title: string; summary: string; path: string } => Boolean(item));

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.metaDescription}
        canonicalPath={service.path}
        breadcrumbs={breadcrumbs}
        faqs={service.faqs}
        serviceSchema={{
          name: service.title,
          description: service.metaDescription,
          serviceType: service.category,
        }}
        noIndex={Boolean(service.verificationNotice)}
      />

      {/* Service Hero */}
      <section className="bg-[#05070B] arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-label text-sky-300 block">{service.eyebrow}</span>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.08]">
                {service.h1}
              </h1>

              {service.verificationNotice && (
                <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 sm:p-5 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">{service.verificationNotice}</p>
                </div>
              )}

              <div className="space-y-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                {service.introCopy.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ActionButton to="/contact-us/" variant="light" size="md">
                  {service.ctaLabel}
                </ActionButton>
                <ActionButton href={BUSINESS_INFO.phoneHref} variant="ghost" size="md">
                  Call {BUSINESS_INFO.phoneDisplay}
                </ActionButton>
              </div>
            </div>

            {/* Right Quick Enquiry Panel */}
            <div className="lg:col-span-5">
              <div className="corner-frame glass-panel rounded-2xl p-6 sm:p-7">
                <span className="eyebrow-label text-sky-300 block mb-1">Direct Consultation</span>
                <h2 className="font-display text-xl font-semibold text-white mb-2">
                  Discuss {service.shortTitle} Options
                </h2>
                <p className="text-xs text-slate-400 mb-5">
                  Speak with {BUSINESS_INFO.principalBroker} in Denham Court. {VERBATIM_COPY.noContractsStatement}
                </p>
                <EnquiryForm defaultService={service.shortTitle} compact theme="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Options / Sub-Products Grid */}
      {service.subOptions.length > 0 && (
        <section className="bg-graphite-950 border-b border-white/10 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow-label text-gold block mb-2">Loan Structures & Options</span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {service.title} Solutions Explained
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.subOptions.map((opt, idx) => (
                <div key={opt.title} className="corner-frame editorial-panel p-6 sm:p-7 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-gold">{String(idx + 1).padStart(2, '0')}</span>
                    {opt.isVerbatim && (
                      <span className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Hardee Original Scope
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2.5">{opt.title}</h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">{opt.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Detailed Editorial Sections */}
      {service.sections.length > 0 && (
        <section className="bg-[#090C12] text-white border-b border-white/10 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {service.sections.map((sec) => (
              <div key={sec.heading} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    {sec.heading}
                  </h2>
                </div>
                <div className="lg:col-span-7 space-y-4 text-base text-neutral-300 leading-relaxed">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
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
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <section className="bg-obsidian border-b border-white/10 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <span className="eyebrow-label text-gold block">Service FAQs</span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {service.title} Questions
              </h2>
              <p className="text-sm text-neutral-400">
                General guidance for discussion purposes. Terms, conditions and normal lending criteria apply.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={service.faqs} theme="dark" />
            </div>
          </div>
        </section>
      )}

      {/* Internal Linking: Related Services & Locations */}
      <section className="bg-graphite-950 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {relatedLinks.length > 0 && (
            <div>
              <h2 className="eyebrow-label text-gold mb-4">Related Services & Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedLinks.map((rel) => (
                  <Link
                    key={rel.path}
                    to={rel.path}
                    className="group editorial-panel p-5 rounded-xl flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-base font-semibold text-white group-hover:text-gold transition-colors">
                        {rel.title}
                      </p>
                      <p className="text-xs text-neutral-400 mt-1 line-clamp-2">{rel.summary}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gold shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
              <span className="text-neutral-300 font-medium mr-1">Service Areas:</span>
              {ALL_LOCATIONS.slice(0, 6).map((loc) => (
                <Link
                  key={loc.slug}
                  to={loc.path}
                  className="px-2.5 py-1 rounded-full border border-white/10 hover:border-gold hover:text-gold transition-colors"
                >
                  {loc.suburb}
                </Link>
              ))}
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-bright shrink-0"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
