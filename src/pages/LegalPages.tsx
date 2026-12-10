import { ExternalLink } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_INFO, VERBATIM_COPY } from '../data/business';

export function DisclaimerPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Disclaimer', path: '/disclaimer/' },
  ];

  return (
    <>
      <SeoHead
        title="Disclaimer | Hardee Mortgage Solutions"
        description="Official website disclaimer for Hardee Mortgage Solutions."
        canonicalPath="/disclaimer/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-obsidian py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} />
          <span className="eyebrow-label text-gold block">Legal Notice</span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">Disclaimer</h1>
          <div className="editorial-panel p-6 sm:p-8 rounded-2xl">
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed">“{VERBATIM_COPY.disclaimer}”</p>
          </div>
          <ActionButton to="/contact-us/" variant="ghost" size="sm">
            Contact Hardee Mortgage Solutions
          </ActionButton>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy/' },
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy | Hardee Mortgage Solutions"
        description="Privacy Policy information and official PDF document link for Hardee Mortgage Solutions."
        canonicalPath="/privacy-policy/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-obsidian py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} />
          <span className="eyebrow-label text-gold block">Privacy & Consent</span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">Privacy Policy</h1>
          <div className="editorial-panel p-6 sm:p-8 rounded-2xl space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
            <p>
              Hardee Mortgage Solutions respects your privacy and handles personal and financial enquiry information in
              accordance with Australian privacy principles.
            </p>
            <p>
              When you submit an enquiry or contact {BUSINESS_INFO.principalBroker} on {BUSINESS_INFO.phoneDisplay} or{' '}
              {BUSINESS_INFO.email}, your details are used solely to respond to your finance enquiry and assess suitable
              lending options with your consent.
            </p>
            <div className="pt-2">
              <a
                href={BUSINESS_INFO.privacyPolicyPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
              >
                <span>View Official Hardee Privacy Policy (PDF)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
