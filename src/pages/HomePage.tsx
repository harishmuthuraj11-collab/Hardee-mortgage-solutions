import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calculator, MapPin, Quote, ShieldCheck } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO, PROCESS_STEPS, VERBATIM_COPY, VERIFIED_TESTIMONIALS } from '../data/business';
import { ALL_LOCATIONS } from '../data/locations';
import { GENERAL_FAQS } from '../data/resources';
import { CORE_HOMEPAGE_SERVICES } from '../data/services';

const SERVICE_CARD_MEDIA: Record<string, { src: string; pos: string }> = {
  'home-loans': { src: '/images/hero-residence.jpg', pos: 'object-center' },
  'first-home-buyer-loans': { src: '/images/split-architecture.jpg', pos: 'object-left' },
  'home-loan-refinancing': { src: '/images/sydney-horizon.jpg', pos: 'object-center' },
  'investment-property-loans': { src: '/images/split-architecture.jpg', pos: 'object-right' },
  'business-loans': { src: '/images/commercial-facade.jpg', pos: 'object-center' },
  'commercial-loans': { src: '/images/commercial-facade.jpg', pos: 'object-top' },
  'vehicle-equipment-finance': { src: '/images/sydney-horizon.jpg', pos: 'object-bottom' },
  'personal-loans': { src: '/images/hero-residence.jpg', pos: 'object-right' },
};

export function HomePage() {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const visibleReviews = showAllReviews ? VERIFIED_TESTIMONIALS : VERIFIED_TESTIMONIALS.slice(0, 4);

  const homepageFaqs = GENERAL_FAQS.slice(0, 5);
  const residentialServices = CORE_HOMEPAGE_SERVICES.slice(0, 4);
  const businessAndPersonalServices = CORE_HOMEPAGE_SERVICES.slice(4, 8);

  return (
    <>
      <SeoHead
        title="Mortgage Broker South West Sydney | Hardee Mortgage Solutions"
        description="Looking for a mortgage broker in South West Sydney? Explore home loans, refinancing and finance solutions with Hardee Mortgage Solutions in Denham Court, NSW."
        canonicalPath="/"
        faqs={homepageFaqs}
      />

      {/* 1. HERO SECTION — Cinematic dark futuristic layout with cool-white & electric-blue lighting */}
      <section className="relative overflow-hidden bg-[#05070B] border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/hero-residence.jpg"
            alt="Contemporary Australian architectural residence at twilight"
            className="h-full w-full object-cover object-center opacity-70 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070B] via-[#05070B]/85 to-[#05070B]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-[#05070B]/75" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 60% 42%, rgba(96, 165, 250, 0.16) 0%, rgba(226, 232, 240, 0.05) 34%, rgba(5, 7, 11, 0) 62%)',
            }}
          />
        </div>

        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Dominant Editorial Column */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-10">
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] leading-[1.55] text-slate-300">
                    Denham Court
                    <br />
                    South-West
                    <br />
                    Sydney, NSW
                  </span>
                  <span className="w-16 h-px bg-white/30" aria-hidden="true" />
                </div>

                <h1 className="font-display text-[2.75rem] sm:text-6xl lg:text-[4.65rem] font-medium tracking-[-0.03em] leading-[1.01]">
                  <span className="block text-white">{VERBATIM_COPY.heroHeadlineLine1}</span>
                  <span className="block text-[#8C96A8]">{VERBATIM_COPY.heroHeadlineLine2}</span>
                </h1>

                <div className="max-w-lg space-y-2.5 pt-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sky-300">
                    {VERBATIM_COPY.heroTagline}
                  </p>
                  <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed">
                    {VERBATIM_COPY.aboutParagraphs[0]}
                  </p>
                </div>

                {/* Rounded White Primary CTA + Glass Secondary CTA */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <ActionButton to="/home-loans/" variant="light" size="md">
                    Explore Loan Options
                  </ActionButton>
                  <ActionButton to="/contact-us/" variant="ghost" size="md">
                    Speak to a Mortgage Broker
                  </ActionButton>
                </div>
              </div>

              {/* Bottom-left step indicator */}
              <div className="pt-4 flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-white/35 bg-white/[0.04]">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]" />
                </span>
                <span className="text-xs font-mono text-slate-200 tracking-wider">01</span>
                <span className="w-16 sm:w-24 h-px bg-white/25" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-[0.22em] leading-[1.4] text-slate-400">
                  Compare
                  <br />
                  Structure
                  <br />
                  Settle
                </span>
              </div>
            </div>

            {/* Right Glassmorphic Metadata Rail + Corner-Bracketed Preview */}
            <div className="lg:col-span-4 flex flex-col justify-between lg:items-end gap-8">
              <div className="hidden lg:flex flex-col items-start gap-6 self-end w-56">
                <div className="relative pl-4 border-l border-white/20 space-y-1 text-[10px] uppercase tracking-[0.22em] leading-[1.65] text-slate-300">
                  <span
                    className="absolute -left-[3.5px] top-1 w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]"
                    aria-hidden="true"
                  />
                  <Link to="/home-loans/" className="block hover:text-white transition-colors">
                    Home Loans
                  </Link>
                  <Link to="/home-loan-refinancing/" className="block hover:text-white transition-colors">
                    Refinancing
                  </Link>
                  <Link to="/investment-property-loans/" className="block hover:text-white transition-colors">
                    Investment
                  </Link>
                  <Link to="/commercial-loans/" className="block hover:text-white transition-colors">
                    Commercial & Business
                  </Link>
                </div>

                <div className="relative pl-4 border-l border-white/15 space-y-1 text-[10px] uppercase tracking-[0.22em] leading-[1.65] text-slate-400">
                  <span
                    className="absolute -left-[3.5px] top-1 w-1.5 h-1.5 rounded-full bg-slate-300/60"
                    aria-hidden="true"
                  />
                  <span className="block text-slate-200">{BUSINESS_INFO.principalBroker}</span>
                  <span className="block">No Lock-In Contracts</span>
                  <a href={BUSINESS_INFO.phoneHref} className="block text-sky-300 hover:underline">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <Link
                to="/calculators/"
                className="group glass-panel corner-frame corner-reticle-tr-bl p-4 w-full sm:w-56 self-start lg:self-end transition-all duration-300 hover:border-sky-400/55"
              >
                <div className="h-24 w-full flex items-center justify-center overflow-hidden mb-3 opacity-85 group-hover:opacity-100 transition-opacity">
                  <svg viewBox="0 0 200 90" className="w-full h-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="archWaveBlue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#05070B" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 78 Q 35 74, 65 44 T 125 34 T 175 62 L 200 72 L 200 90 L 0 90 Z"
                      fill="url(#archWaveBlue)"
                    />
                    <path
                      d="M0 78 Q 35 74, 65 44 T 125 34 T 175 62 L 200 72"
                      fill="none"
                      stroke="rgba(226,232,240,0.6)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M0 84 Q 45 78, 82 54 T 142 48 T 200 78"
                      fill="none"
                      stroke="rgba(96,165,250,0.55)"
                      strokeWidth="0.9"
                    />
                  </svg>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] leading-[1.45] text-slate-300 group-hover:text-white transition-colors">
                      30+ Lending
                      <br />
                      Institutions
                    </p>
                    <p className="text-[10px] text-sky-300 mt-1 inline-flex items-center gap-1">
                      <Calculator className="w-3 h-3" /> Loan Calculators
                    </p>
                  </div>
                  <span className="text-slate-500 text-xs font-light group-hover:text-sky-300 transition-colors">/</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPLIT-SCREEN FEATURES / LENDING APPROACH SECTION */}
      <section className="bg-[#070A10] border-b border-white/10">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left + Center 9-Column Panel */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-12 border-b lg:border-b-0 lg:border-r border-white/10">
            {/* Left Copy Column */}
            <Reveal className="md:col-span-5 px-4 sm:px-6 lg:px-10 py-14 lg:py-20 flex flex-col justify-between">
              <div className="space-y-5">
                <span className="eyebrow-label block">Our Lending Approach</span>
                <h2 className="font-display text-3xl sm:text-[2.45rem] font-medium tracking-tight text-white leading-[1.07]">
                  More Than
                  <br />A Rate.
                  <br />
                  <span className="text-[#8C96A8]">Tailored Capability.</span>
                </h2>
                <p className="font-body text-sm text-slate-300 leading-relaxed">{VERBATIM_COPY.aboutParagraphs[1]}</p>
                <p className="font-body text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {VERBATIM_COPY.aboutParagraphs[3]}
                </p>
              </div>

              <div className="pt-8">
                <Link
                  to="/about-us/"
                  className="group inline-flex items-center gap-2.5 text-sm font-medium text-white hover:text-sky-300 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4 text-sky-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>

            {/* Centre Illuminated Visual + Right Technical Labels */}
            <Reveal delayMs={100} className="md:col-span-7 relative px-4 sm:px-6 py-12 lg:py-16 flex flex-col justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-6 relative">
                  <div className="relative p-2 rim-glow-blue rounded-xl">
                    <div className="corner-frame corner-reticle-tr-bl overflow-hidden border border-white/15 bg-[#05070B]">
                      <img
                        src="/images/split-architecture.jpg"
                        alt="Modern dark steel and glass architectural residence"
                        loading="lazy"
                        className="w-full h-64 sm:h-72 object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                {/* Right-side Feature Descriptions & Technical Labels */}
                <div className="sm:col-span-6 space-y-5">
                  {[
                    {
                      label: '30+ TRUSTWORTHY LENDERS',
                      detail: 'Tailored offers matched to your objectives',
                    },
                    {
                      label: 'NO LOCK-IN CONTRACTS',
                      detail: 'No contracts; zero obligation to proceed',
                    },
                    {
                      label: 'PRESENT & FUTURE FOCUS',
                      detail: 'Lifelong client support beyond settlement',
                    },
                  ].map((spec) => (
                    <div key={spec.label} className="flex items-start gap-3">
                      <div className="hidden sm:flex items-center pt-2 shrink-0" aria-hidden="true">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]" />
                        <span className="w-8 h-px bg-white/30" />
                      </div>
                      <div className="glass-panel px-3.5 py-2.5 rounded-lg w-full">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white">
                          {spec.label}
                        </p>
                        <p className="text-xs text-slate-400 mt-1 leading-snug">{spec.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right 3-Column Tall Feature Panel */}
          <Link
            to="/commercial-loans/"
            className="group lg:col-span-3 relative min-h-[300px] flex flex-col justify-end p-6 lg:p-8 overflow-hidden"
          >
            <img
              src="/images/commercial-facade.jpg"
              alt="Contemporary Australian commercial property facade"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/55 to-transparent" />
            <div className="relative z-10 space-y-4">
              <p className="font-display text-base sm:text-lg font-medium uppercase tracking-[0.16em] text-white leading-snug">
                Precision
                <br />
                In Every
                <br />
                Structure.
              </p>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/35 bg-white/[0.04] backdrop-blur-md text-white group-hover:border-sky-400/70 group-hover:bg-white group-hover:text-[#05070B] transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. PRODUCTS / SERVICES GRID — 4-column desktop cards with consistent images + hover zoom & illumination */}
      <section className="bg-[#05070B] arch-grid-bg border-b border-white/10">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left 9 Columns: Two 4-Card Rows */}
          <div className="lg:col-span-9 px-4 sm:px-6 lg:px-10 py-14 lg:py-20 border-b lg:border-b-0 lg:border-r border-white/10 space-y-10">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="eyebrow-label block">Loan Solutions</span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
                  {VERBATIM_COPY.servicesIntro}
                </h2>
              </div>
              <span className="text-xs text-slate-400 max-w-xs">{VERBATIM_COPY.aboutParagraphs[2]}</span>
            </Reveal>

            {/* Row 1: Residential Mortgage Suite */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {residentialServices.map((svc, idx) => {
                const media = SERVICE_CARD_MEDIA[svc.key] || { src: '/images/hero-residence.jpg', pos: 'object-center' };
                return (
                  <Reveal key={svc.key} delayMs={idx * 60}>
                    <Link
                      to={svc.to}
                      className="group corner-frame corner-reticle-tr-bl editorial-panel flex flex-col justify-between h-full overflow-hidden"
                    >
                      {/* Consistent Aspect-Ratio Card Image */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#05070B]">
                        <img
                          src={media.src}
                          alt={svc.title}
                          loading="lazy"
                          className={`h-full w-full object-cover ${media.pos} opacity-80 transition-transform duration-500 group-hover:scale-105`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-sky-500/10" />
                        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
                          <span className="text-sky-300 bg-[#05070B]/70 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                            {svc.tag}
                          </span>
                          <span className="font-mono text-slate-300 bg-[#05070B]/70 px-1.5 py-0.5 rounded">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      {/* Title & Description Below Image */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                            {svc.title}
                          </h3>
                          <p className="mt-2 text-xs text-slate-400 leading-relaxed">{svc.summary}</p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/25 text-slate-200 group-hover:border-sky-400/70 group-hover:bg-white group-hover:text-[#05070B] transition-all duration-300">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500 group-hover:text-slate-300 transition-colors">
                            View Service
                          </span>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            {/* Row 2: Business, Commercial, Vehicle & Equipment, Personal Suite */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {businessAndPersonalServices.map((svc, idx) => {
                const media = SERVICE_CARD_MEDIA[svc.key] || { src: '/images/commercial-facade.jpg', pos: 'object-center' };
                return (
                  <Reveal key={svc.key} delayMs={idx * 60}>
                    <Link
                      to={svc.to}
                      className="group corner-frame corner-reticle-tr-bl editorial-panel flex flex-col justify-between h-full overflow-hidden"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#05070B]">
                        <img
                          src={media.src}
                          alt={svc.title}
                          loading="lazy"
                          className={`h-full w-full object-cover ${media.pos} opacity-80 transition-transform duration-500 group-hover:scale-105`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-sky-500/10" />
                        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
                          <span className="text-sky-300 bg-[#05070B]/70 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                            {svc.tag}
                          </span>
                          <span className="font-mono text-slate-300 bg-[#05070B]/70 px-1.5 py-0.5 rounded">
                            {String(idx + 5).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                            {svc.title}
                          </h3>
                          <p className="mt-2 text-xs text-slate-400 leading-relaxed">{svc.summary}</p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/25 text-slate-200 group-hover:border-sky-400/70 group-hover:bg-white group-hover:text-[#05070B] transition-all duration-300">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500 group-hover:text-slate-300 transition-colors">
                            View Service
                          </span>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            {/* Specialist Verification & Calculators Bar */}
            <div className="glass-panel rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-sky-300 font-semibold">
                  Specialist Enquiries (Verification Required) & Planning Tools
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Enquire to verify eligibility for NDIS, SMSF or expat loans, or estimate repayments online.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link
                  to="/ndis-finance/"
                  className="text-[11px] px-3 py-1.5 rounded-full border border-white/15 text-slate-300 hover:border-sky-400/60 hover:text-white transition-colors"
                >
                  NDIS Finance
                </Link>
                <Link
                  to="/smsf-property-loans/"
                  className="text-[11px] px-3 py-1.5 rounded-full border border-white/15 text-slate-300 hover:border-sky-400/60 hover:text-white transition-colors"
                >
                  SMSF Property
                </Link>
                <Link
                  to="/australian-home-loans-for-expats/"
                  className="text-[11px] px-3 py-1.5 rounded-full border border-white/15 text-slate-300 hover:border-sky-400/60 hover:text-white transition-colors"
                >
                  Expat Loans
                </Link>
                <Link
                  to="/calculators/"
                  className="text-[11px] px-3.5 py-1.5 rounded-full bg-white text-[#05070B] hover:bg-slate-100 font-semibold transition-colors"
                >
                  Calculators
                </Link>
              </div>
            </div>
          </div>

          {/* Right 3 Columns: Full-Height Atmospheric Panel */}
          <Link
            to="/contact-us/"
            className="group lg:col-span-3 relative min-h-[340px] flex flex-col justify-end p-6 lg:p-8 overflow-hidden"
          >
            <img
              src="/images/hero-residence.jpg"
              alt="Modern Australian architectural property"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right opacity-45 grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/65 to-[#05070B]/35" />
            <div className="relative z-10 space-y-4">
              <p className="font-display text-base sm:text-lg font-medium uppercase tracking-[0.16em] text-white leading-snug">
                30+ Lenders.
                <br />
                Tailored
                <br />
                Solutions.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">{VERBATIM_COPY.noContractsStatement}</p>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/35 bg-white/[0.04] backdrop-blur-md text-white group-hover:border-sky-400/70 group-hover:bg-white group-hover:text-[#05070B] transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. WHY CHOOSE HARDEE & VERIFIED CLIENT EXPERIENCES */}
      <section className="bg-[#070A10] border-b border-white/10 py-16 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
            <Reveal className="lg:col-span-5 space-y-5">
              <span className="eyebrow-label text-sky-300 block">Why Choose Hardee</span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
                Ethical Guidance With Your{' '}
                <span className="text-[#8C96A8]">Present & Future in Mind.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {VERBATIM_COPY.noObligationStatement}
              </p>
              <div className="pt-2">
                <ActionButton to="/contact-us/" variant="light" size="md">
                  Book a Consultation
                </ActionButton>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: '30+ Trustworthy Lenders',
                  body: 'Founded by Jay Arumugam, we specialise in finding financing options across a network of 30+ trustworthy lending institutions.',
                },
                {
                  title: 'No Contracts, Zero Obligation',
                  body: VERBATIM_COPY.noContractsStatement,
                },
                {
                  title: 'Tailored to Your Situation',
                  body: VERBATIM_COPY.aboutParagraphs[1],
                },
                {
                  title: 'Local Denham Court Base',
                  body: 'Serving South-West Sydney face-to-face and by appointment alongside borrowers across Sydney and Australia.',
                },
              ].map((pillar, idx) => (
                <Reveal key={pillar.title} delayMs={idx * 60}>
                  <div className="corner-frame editorial-panel p-6 h-full rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-sky-300 mb-3" />
                    <h3 className="font-display text-base font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">{pillar.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Verified Client Testimonials */}
          <div className="pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="eyebrow-label text-sky-300 block mb-2">Client Experiences</span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
                  Words From Our Clients
                </h2>
                <p className="mt-2 text-sm text-slate-400">{VERBATIM_COPY.testimonialsIntro}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllReviews(!showAllReviews)}
                className="text-xs uppercase tracking-[0.18em] font-semibold text-white border border-white/20 bg-white/[0.04] backdrop-blur-md rounded-full px-4 py-2 hover:border-sky-400/60 hover:bg-white/[0.09] transition-colors self-start sm:self-auto"
              >
                {showAllReviews
                  ? 'Show Featured (4)'
                  : `View All Verified Reviews (${VERIFIED_TESTIMONIALS.length})`}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="corner-frame editorial-panel p-6 sm:p-7 rounded-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <Quote className="w-4 h-4 text-sky-300" aria-hidden="true" />
                      <span className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full border border-white/15 text-slate-300">
                        {review.loanContext}
                      </span>
                    </div>
                    {review.headline && (
                      <h3 className="text-sm font-semibold text-white mb-2">{review.headline}</h3>
                    )}
                    <p className="text-sm text-slate-300 leading-relaxed">“{review.quote}”</p>
                  </div>
                  <p className="mt-5 pt-4 border-t border-white/10 text-xs uppercase tracking-[0.16em] font-semibold text-sky-300">
                    — {review.author}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOUTH-WEST SYDNEY & AUSTRALIA-WIDE SERVICE AREAS */}
      <section className="bg-[#05070B] border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="eyebrow-label text-sky-300 block">Local & National Reach</span>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
                Denham Court Head Office & South-West Sydney Areas
              </h2>
              <p className="text-sm text-slate-400">
                Headquartered in Denham Court, NSW 2565, assisting clients locally across South-West Sydney as well as
                Greater Sydney and Australia-wide.
              </p>
            </div>
            <ActionButton to="/locations/" variant="ghost" size="sm">
              All Service Locations
            </ActionButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ALL_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                to={loc.path}
                className="group corner-frame editorial-panel p-5 rounded-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-sky-300 font-medium">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {loc.isHeadOffice ? 'Head Office' : loc.postcode || 'NSW'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-300 transition-colors" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white group-hover:text-sky-300 transition-colors">
                    {loc.suburb}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{loc.region}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#070A10] border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="eyebrow-label text-sky-300 block">Common Questions</span>
            <h2 className="font-display text-3xl font-medium text-white">
              Clear Answers <span className="text-[#8C96A8]">Before You Apply.</span>
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Practical guidance on working with Hardee Mortgage Solutions, comparing lenders and preparing your
              application.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <ActionButton to="/resources/faqs/" variant="ghost" size="sm">
                View All FAQs
              </ActionButton>
              <ActionButton to="/resources/" variant="ghost" size="sm">
                Loan Guides
              </ActionButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={homepageFaqs} theme="dark" />
          </div>
        </div>
      </section>

      {/* 7. HORIZONTAL WORKFLOW TIMELINE (Vertical on Mobile) + HORIZON ARC FINALE */}
      <section className="relative overflow-hidden bg-[#05070B] pt-16 sm:pt-24 pb-24 sm:pb-32">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-20">
            <div className="lg:col-span-3 space-y-3">
              <span className="eyebrow-label block">Our Process</span>
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-medium text-white leading-[1.1]">
                From Initial
                <br />
                Enquiry
                <br />
                <span className="text-[#8C96A8]">to Settlement.</span>
              </h2>
            </div>

            {/* Responsive Timeline: Vertical on < lg, Horizontal on lg+ */}
            <div className="lg:col-span-9 relative pl-6 border-l border-white/15 space-y-8 lg:space-y-0 lg:pl-0 lg:border-l-0 lg:grid lg:grid-cols-4 lg:gap-8">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="group relative space-y-3.5 transition-transform duration-300 lg:hover:-translate-y-1">
                  {/* Mobile timeline node */}
                  <span
                    className="lg:hidden absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full border border-white/40 bg-[#05070B] group-hover:border-sky-400 group-hover:bg-sky-400 transition-colors"
                    aria-hidden="true"
                  />

                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/30 bg-white/[0.03] text-[10px] font-mono text-white transition-all duration-300 group-hover:border-sky-400 group-hover:text-sky-300 group-hover:shadow-[0_0_16px_rgba(96,165,250,0.38)]">
                      {item.step}
                    </span>
                    <span className="hidden lg:block flex-1 h-px bg-white/15 group-hover:bg-sky-400/50 transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-medium text-white group-hover:text-sky-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Centered Motto + Rounded White Pill CTA above Horizon Arc */}
          <div className="pt-16 sm:pt-24 text-center max-w-xl mx-auto space-y-6">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-slate-200">
              {VERBATIM_COPY.heroTagline}.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ActionButton to="/contact-us/" variant="light" size="md">
                Book a Consultation
              </ActionButton>
              <ActionButton href={BUSINESS_INFO.phoneHref} variant="ghost" size="md">
                Call {BUSINESS_INFO.phoneDisplay}
              </ActionButton>
            </div>
          </div>
        </div>

        {/* Cool-White & Electric-Blue Horizon Arc Backdrop */}
        <div className="absolute inset-x-0 bottom-0 h-80 pointer-events-none">
          <img
            src="/images/sydney-horizon.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover object-bottom opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 65% at 50% 100%, rgba(96,165,250,0.22) 0%, rgba(5,7,11,0.58) 55%, #05070B 92%)',
            }}
          />
        </div>
      </section>
    </>
  );
}
