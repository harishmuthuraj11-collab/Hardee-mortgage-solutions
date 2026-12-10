import { CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO, PROCESS_STEPS, VERBATIM_COPY, VERIFIED_TESTIMONIALS } from '../data/business';

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us/' },
  ];

  return (
    <>
      <SeoHead
        title="About Hardee Mortgage Solutions | Denham Court NSW"
        description="Meet Jay Arumugam, founder of Hardee Mortgage Solutions in Denham Court NSW. Ethical mortgage guidance across 30+ trustworthy lending institutions."
        canonicalPath="/about-us/"
        breadcrumbs={breadcrumbs}
      />

      {/* Editorial Hero */}
      <section className="bg-[#05070B] arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow-label text-sky-300 block">About Hardee Mortgage Solutions</span>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.08]">
                Ethical Finance Guidance From Denham Court, NSW
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {VERBATIM_COPY.aboutParagraphs[0]}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <ActionButton to="/contact-us/" variant="light" size="md">
                  Book a Consultation
                </ActionButton>
                <ActionButton to="/home-loans/" variant="ghost" size="md">
                  Explore Loan Options
                </ActionButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="corner-frame corner-reticle-tr-bl glass-panel rounded-xl overflow-hidden">
                <img
                  src="/images/split-architecture.jpg"
                  alt="Modern Australian architectural residence"
                  className="w-full h-72 object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="p-6 space-y-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-sky-300 font-semibold">
                    {VERBATIM_COPY.heroTagline}
                  </p>
                  <p className="text-sm text-slate-300">{VERBATIM_COPY.noContractsStatement}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verbatim Company Philosophy */}
      <section className="bg-[#090C12] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <span className="eyebrow-label text-gold block">Our Commitment</span>
            <h2 className="font-display text-3xl font-semibold text-white">
              Looking After Both Your Present and Future Interests
            </h2>
            <div className="space-y-4 text-base text-neutral-300 leading-relaxed">
              {VERBATIM_COPY.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p className="font-medium text-white">{VERBATIM_COPY.noContractsStatement}</p>
              <p className="text-neutral-300">{VERBATIM_COPY.noObligationStatement}</p>
            </div>
          </div>

          {/* Meet the Broker Card */}
          <div className="lg:col-span-5">
            <div className="corner-frame editorial-panel rounded-xl p-7 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <span className="eyebrow-label text-gold">Founder & Mortgage Broker</span>
                <h2 className="text-2xl font-semibold text-white mt-1">{BUSINESS_INFO.principalBroker}</h2>
                <p className="text-sm text-neutral-400">{BUSINESS_INFO.principalFullName}</p>
              </div>

              <ul className="space-y-3 text-sm text-neutral-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>Head Office: {BUSINESS_INFO.addressFull}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <a href={BUSINESS_INFO.phoneHref} className="hover:text-gold transition-colors">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <a href={BUSINESS_INFO.emailHref} className="hover:text-gold transition-colors">
                    {BUSINESS_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.openHoursSummary}</span>
                </li>
              </ul>

              <div className="rounded-lg bg-[#06080C] border border-white/10 p-4 text-xs text-neutral-400 leading-relaxed">
                <strong className="text-white block mb-1">Compliance Note Before Publishing:</strong>
                Confirm any Australian Credit Licence (ACL) / Credit Representative Number (CRN) and industry association
                memberships directly with {BUSINESS_INFO.principalBroker} prior to live production launch.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lending Approach */}
      <section className="bg-graphite-950 border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow-label text-gold block mb-2">Lending Process</span>
            <h2 className="font-display text-3xl font-semibold text-white">How We Work With Clients</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="editorial-panel p-6 rounded-xl space-y-3">
                <span className="text-xs font-mono text-gold">{step.step}</span>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Client Feedback Highlight */}
      <section className="bg-obsidian py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow-label text-gold block mb-2">Why Clients Recommend Hardee</span>
              <h2 className="font-display text-3xl font-semibold text-white">Verified Client Testimonials</h2>
            </div>
            <ActionButton to="/contact-us/" variant="gold" size="sm">
              Speak With Jay
            </ActionButton>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_TESTIMONIALS.slice(0, 3).map((t) => (
              <div key={t.id} className="editorial-panel p-6 rounded-xl flex flex-col justify-between">
                <p className="text-sm text-neutral-300 leading-relaxed">“{t.quote}”</p>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{t.author}</span>
                  <span className="text-gold">{t.loanContext}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-neutral-400">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold" /> 30+ lending institutions
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" /> No lock-in contracts
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
