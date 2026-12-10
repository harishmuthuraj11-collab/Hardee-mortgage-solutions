import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, VERBATIM_COPY } from '../data/business';
import { FOOTER_COLUMNS } from '../data/navigation';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#040508] border-t border-white/10 text-slate-300">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        {/* Top Multi-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand & Verified Contact Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="Hardee Mortgage Solutions Home">
              <BrandLogo size="lg" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {VERBATIM_COPY.heroTagline}. {VERBATIM_COPY.aboutParagraphs[0]}
            </p>

            <div className="space-y-2.5 text-sm pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.addressFull}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.principalBroker})
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <a href={BUSINESS_INFO.emailHref} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Open Hours: Mon – Sat: 8 am – 5 pm
                  <br />
                  Sunday: CLOSED
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 rounded-full border border-white/15 hover:border-sky-400/60 hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={BUSINESS_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 rounded-full border border-white/15 hover:border-sky-400/60 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 rounded-full border border-white/15 hover:border-sky-400/60 hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={BUSINESS_INFO.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 rounded-full border border-white/15 hover:border-sky-400/60 hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-2">
            <h2 className="eyebrow-label text-white mb-4">Mortgage Services</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {FOOTER_COLUMNS.mortgageServices.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow-label text-white mb-4">Business & Specialist</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {FOOTER_COLUMNS.businessAndOther.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow-label text-white mb-4">Service Areas</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {FOOTER_COLUMNS.locations.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow-label text-white mb-4">Company & Guides</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {FOOTER_COLUMNS.companyAndResources.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* General Information & Disclaimer Notice */}
        <div className="py-6 border-b border-white/10">
          <p className="text-xs leading-relaxed text-slate-500">
            <strong className="text-slate-300">Disclaimer:</strong> “{VERBATIM_COPY.disclaimer}”
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-xs text-slate-500">
          <p className="text-center md:text-left">
            Copyright © {new Date().getFullYear()} www.hardee.com.au | Hardee Mortgage Solutions | All rights reserved.
          </p>
          <p className="text-center">
            Powered by{' '}
            <a
              href="https://shriprocraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-sky-300 transition-colors font-medium"
            >
              ShriProCraft
            </a>
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-5">
            <Link to="/disclaimer/" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
            <Link to="/privacy-policy/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <a
              href={BUSINESS_INFO.privacyPolicyPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Privacy Policy PDF
            </a>
            <span className="hidden sm:inline-block tracking-[0.22em] text-white/25 select-none" aria-hidden="true">
              /////
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
