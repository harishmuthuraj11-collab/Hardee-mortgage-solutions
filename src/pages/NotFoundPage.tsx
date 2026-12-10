import { Link } from 'react-router-dom';
import { ActionButton } from '../components/ActionButton';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Hardee Mortgage Solutions"
        description="The page you requested could not be found on Hardee Mortgage Solutions."
        canonicalPath="/404/"
        noIndex
      />

      <section className="bg-obsidian arch-grid-bg py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="eyebrow-label text-gold block">404 — Page Not Found</span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            We Could Not Locate That Page
          </h1>
          <p className="text-base text-neutral-400">
            The link may have moved during our website revamp. Explore our core loan options or speak directly with
            Hardee Mortgage Solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <ActionButton to="/" variant="gold" size="md">
              Return to Homepage
            </ActionButton>
            <ActionButton to="/home-loans/" variant="ghost" size="md">
              Explore Home Loans
            </ActionButton>
            <Link to="/contact-us/" className="px-4 py-2.5 text-sm text-neutral-300 hover:text-gold">
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
