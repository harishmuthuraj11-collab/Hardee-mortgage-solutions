import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO } from '../data/business';
import { ALL_LOCATIONS, LOCATION_PAGES } from '../data/locations';
import { CORE_HOMEPAGE_SERVICES } from '../data/services';
import { NotFoundPage } from './NotFoundPage';

export function LocationPage() {
  const { locationSlug } = useParams<{ locationSlug: string }>();
  const loc = locationSlug ? LOCATION_PAGES[locationSlug] : undefined;

  if (!loc) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations/' },
    { name: loc.suburb, path: loc.path },
  ];

  const otherLocations = ALL_LOCATIONS.filter((item) => item.slug !== loc.slug);

  return (
    <>
      <SeoHead
        title={loc.seoTitle}
        description={loc.metaDescription}
        canonicalPath={loc.path}
        breadcrumbs={breadcrumbs}
        faqs={loc.faqs}
      />

      {/* Location Hero */}
      <section className="bg-obsidian arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-gold text-xs uppercase tracking-[0.2em] font-semibold">
                <MapPin className="w-4 h-4" />
                <span>{loc.eyebrow}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.08]">
                {loc.h1}
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">{loc.intro}</p>

              <div className="rounded-xl border border-white/10 bg-graphite-900/70 p-4 text-xs text-neutral-300 leading-relaxed">
                <strong className="text-gold">Service Location Clarity:</strong>{' '}
                {loc.isHeadOffice
                  ? `Hardee Mortgage Solutions is headquartered in ${BUSINESS_INFO.addressFull}.`
                  : `Hardee Mortgage Solutions operates from our head office in ${BUSINESS_INFO.addressFull} and assists ${loc.suburb} clients via scheduled appointments, phone and video consultations.`}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <ActionButton to="/contact-us/" variant="gold" size="md">
                  Speak to a Mortgage Broker
                </ActionButton>
                <ActionButton href={BUSINESS_INFO.phoneHref} variant="ghost" size="md">
                  Call {BUSINESS_INFO.phoneDisplay}
                </ActionButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="corner-frame rounded-2xl border border-white/15 bg-graphite-900/95 p-6 sm:p-7">
                <span className="eyebrow-label text-gold block mb-1">{loc.suburb} Enquiry</span>
                <h2 className="text-xl font-semibold text-white mb-4">
                  Request a Local Finance Consultation
                </h2>
                <EnquiryForm defaultLocation={loc.suburb} compact theme="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Context & Property Profile */}
      <section className="bg-[#090C12] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <span className="eyebrow-label text-gold block">Local Lending Considerations</span>
            <h2 className="font-display text-3xl font-semibold text-white leading-tight">
              {loc.localContextHeading}
            </h2>
            {loc.localContextParagraphs.map((p, idx) => (
              <p key={idx} className="text-base text-neutral-300 leading-relaxed">
                {p}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">
                {loc.howWeWorkHeading}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">{loc.howWeWorkCopy}</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="corner-frame editorial-panel rounded-xl p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-white mb-4">
                How We Assist {loc.suburb} Borrowers
              </h3>
              <ul className="space-y-3">
                {loc.propertyProfilePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-xs uppercase tracking-wider text-neutral-400 mb-2">Nearby Suburbs Served</p>
                <div className="flex flex-wrap gap-1.5">
                  {loc.nearbySuburbs.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-1 rounded-full border border-white/15 text-neutral-300 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="bg-graphite-950 border-b border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-8">
            Finance Services Available for {loc.suburb} Clients
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_HOMEPAGE_SERVICES.slice(0, 4).map((svc) => (
              <Link
                key={svc.key}
                to={svc.to}
                className="group editorial-panel p-5 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-gold">{svc.tag}</span>
                  <h3 className="text-base font-semibold text-white mt-2 group-hover:text-gold transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">{svc.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs text-gold">
                  Learn more <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Suburb FAQs & Other Locations */}
      <section className="bg-obsidian py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {loc.faqs.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4 space-y-2">
                <span className="eyebrow-label text-gold block">Local FAQs</span>
                <h2 className="font-display text-2xl font-semibold text-white">{loc.suburb} Questions</h2>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={loc.faqs} theme="dark" />
              </div>
            </div>
          )}

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-neutral-400 mr-1">Other Service Areas:</span>
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="px-3 py-1 rounded-full border border-white/15 text-neutral-300 hover:border-gold hover:text-gold transition-colors"
                >
                  {other.suburb}
                </Link>
              ))}
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold shrink-0"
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
