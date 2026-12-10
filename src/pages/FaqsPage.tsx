import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO } from '../data/business';
import { GENERAL_FAQS } from '../data/resources';

export function FaqsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources/' },
    { name: 'FAQs', path: '/resources/faqs/' },
  ];

  const categories = Array.from(new Set(GENERAL_FAQS.map((f) => f.category)));

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions | Hardee Mortgage Solutions"
        description="Answers to common questions about home loans, first home buyers, refinancing, commercial and business lending with Hardee Mortgage Solutions."
        canonicalPath="/resources/faqs/"
        breadcrumbs={breadcrumbs}
        faqs={GENERAL_FAQS}
      />

      <section className="bg-obsidian arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow-label text-gold block">Frequently Asked Questions</span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              Clear Answers on Loans, Lenders & Process
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              Practical answers to common mortgage and finance questions. For guidance tailored to your circumstances,
              speak directly with {BUSINESS_INFO.principalBroker}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-graphite-950 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {categories.map((cat) => (
            <div key={cat} className="space-y-4">
              <h2 className="eyebrow-label text-gold">{cat}</h2>
              <FaqAccordion items={GENERAL_FAQS.filter((f) => f.category === cat)} theme="dark" />
            </div>
          ))}

          <div className="rounded-xl border border-white/10 bg-obsidian p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-semibold text-white">Still Have a Question?</h2>
              <p className="text-sm text-neutral-400 mt-1">
                Call {BUSINESS_INFO.phoneDisplay} or book an obligation-free consultation.
              </p>
            </div>
            <ActionButton to="/contact-us/" variant="gold" size="md">
              Contact Hardee
            </ActionButton>
          </div>
        </div>
      </section>
    </>
  );
}
