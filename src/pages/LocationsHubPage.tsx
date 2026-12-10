import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO } from '../data/business';
import { ALL_LOCATIONS } from '../data/locations';

export function LocationsHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations/' },
  ];

  return (
    <>
      <SeoHead
        title="South West Sydney & NSW Service Areas | Hardee Mortgage Solutions"
        description="Headquartered in Denham Court NSW 2565, Hardee Mortgage Solutions serves Liverpool, Campbelltown, Leppington, Ingleburn, Edmondson Park, Camden, Sydney and Australia-wide."
        canonicalPath="/locations/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-obsidian arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl space-y-5">
            <span className="eyebrow-label text-gold block">Service Areas · NSW & Australia-Wide</span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              Mortgage Broker Serving Denham Court, South-West Sydney & Australia
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              Our head office is located in Denham Court, NSW 2565. From here, Jay Arumugam assists borrowers across
              South-West Sydney, Macarthur, Greater Sydney and interstate Australia via scheduled consultations, phone
              and video meetings.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-graphite-950 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_LOCATIONS.map((loc) => (
            <Link
              key={loc.slug}
              to={loc.path}
              className="group corner-frame editorial-panel p-6 sm:p-7 rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    {loc.isHeadOffice ? 'Head Office · NSW 2565' : `${loc.region}`}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-gold transition-colors" />
                </div>
                <h2 className="text-xl font-semibold text-white group-hover:text-gold transition-colors">
                  {loc.suburb}
                </h2>
                <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed">{loc.intro}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-medium text-neutral-300 group-hover:text-white">
                Explore {loc.suburb} mortgage guidance →
              </div>
            </Link>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="rounded-xl border border-white/10 bg-obsidian p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-semibold text-white">Outside These Suburbs?</h2>
              <p className="text-sm text-neutral-400 mt-1">
                We assist borrowers throughout Greater Sydney and across Australia from our Denham Court office.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ActionButton to="/contact-us/" variant="gold" size="sm">
                Book a Consultation
              </ActionButton>
              <ActionButton href={BUSINESS_INFO.phoneHref} variant="ghost" size="sm">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> {BUSINESS_INFO.phoneDisplay}
                </span>
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
