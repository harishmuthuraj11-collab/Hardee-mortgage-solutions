import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO, VERBATIM_COPY } from '../data/business';

export function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact-us/' },
  ];

  return (
    <>
      <SeoHead
        title="Contact Mortgage Broker Denham Court | Hardee Mortgage Solutions"
        description="Contact Jay Arumugam at Hardee Mortgage Solutions in Denham Court NSW 2565. Call +61 402 034 287 or email jay@hardee.com.au to book a consultation."
        canonicalPath="/contact-us/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-obsidian arch-grid-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow-label text-gold block">Contact & Appointments</span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              Speak With Hardee Mortgage Solutions
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              {VERBATIM_COPY.noObligationStatement} Connect with {BUSINESS_INFO.principalBroker} in Denham Court, NSW
              to discuss your home loan, refinancing, investment or commercial lending goals.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-graphite-950 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Verified Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="corner-frame editorial-panel p-6 sm:p-8 rounded-2xl space-y-6">
              <div>
                <span className="eyebrow-label text-gold block mb-1">Principal Mortgage Broker</span>
                <h2 className="text-2xl font-semibold text-white">{BUSINESS_INFO.principalBroker}</h2>
                <p className="text-sm text-neutral-400">{BUSINESS_INFO.principalFullName}</p>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">Head Office Address</p>
                    <p className="text-white font-medium mt-0.5">{BUSINESS_INFO.addressFull}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">Telephone</p>
                    <a href={BUSINESS_INFO.phoneHref} className="text-white font-medium hover:text-gold mt-0.5 block">
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">Email</p>
                    <a href={BUSINESS_INFO.emailHref} className="text-white font-medium hover:text-gold mt-0.5 block">
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">Open Hours</p>
                    <p className="text-white font-medium mt-0.5">Mon – Sat: 8 am – 5 pm</p>
                    <p className="text-neutral-400 text-xs">Sunday: CLOSED</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">WhatsApp & Social</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                      <a
                        href={BUSINESS_INFO.social.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold hover:underline text-xs"
                      >
                        Message on WhatsApp
                      </a>
                      <a
                        href={BUSINESS_INFO.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-300 hover:text-gold text-xs"
                      >
                        LinkedIn
                      </a>
                      <a
                        href={BUSINESS_INFO.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-300 hover:text-gold text-xs"
                      >
                        Facebook
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Area & Directions Box */}
            <div className="editorial-panel p-6 rounded-2xl space-y-3">
              <h3 className="text-base font-semibold text-white">Service Areas & Consultations</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Located in Denham Court (NSW 2565) along the Camden Valley Way corridor, we meet clients across
                South-West Sydney—including Leppington, Edmondson Park, Liverpool, Ingleburn, Campbelltown and
                Camden—as well as Greater Sydney and Australia-wide via phone and video consultations.
              </p>
              <a
                href="https://maps.google.com/?q=Denham+Court+NSW+2565+Australia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-medium text-gold hover:underline"
              >
                Open Denham Court NSW 2565 in Google Maps →
              </a>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="corner-frame editorial-panel p-6 sm:p-10 rounded-2xl">
              <span className="eyebrow-label text-gold block mb-1">Enquiry Form</span>
              <h2 className="text-2xl font-semibold text-white mb-2">Request a Finance Consultation</h2>
              <p className="text-sm text-neutral-400 mb-6">
                {VERBATIM_COPY.noContractsStatement} Share your enquiry below and we will follow up during business
                hours.
              </p>
              <EnquiryForm theme="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
