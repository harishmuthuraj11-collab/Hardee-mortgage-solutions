import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';
import { HomePage } from './pages/HomePage';
import { DisclaimerPage, PrivacyPolicyPage } from './pages/LegalPages';
import { LocationPage } from './pages/LocationPage';
import { LocationsHubPage } from './pages/LocationsHubPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServicePage } from './pages/ServicePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-obsidian text-[#F7F8FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-gold focus:text-obsidian focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          <Routes>
            {/* Primary Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/about-us/" element={<AboutPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/contact-us/" element={<ContactPage />} />
            <Route path="/calculators" element={<CalculatorsPage />} />
            <Route path="/calculators/" element={<CalculatorsPage />} />

            {/* Core & Specialist Service Pages */}
            <Route path="/home-loans/" element={<ServicePage serviceKey="home-loans" />} />
            <Route path="/home-loans" element={<ServicePage serviceKey="home-loans" />} />
            <Route path="/first-home-buyer-loans/" element={<ServicePage serviceKey="first-home-buyer-loans" />} />
            <Route path="/first-home-buyer-loans" element={<ServicePage serviceKey="first-home-buyer-loans" />} />
            <Route path="/home-loan-refinancing/" element={<ServicePage serviceKey="home-loan-refinancing" />} />
            <Route path="/home-loan-refinancing" element={<ServicePage serviceKey="home-loan-refinancing" />} />
            <Route path="/investment-property-loans/" element={<ServicePage serviceKey="investment-property-loans" />} />
            <Route path="/investment-property-loans" element={<ServicePage serviceKey="investment-property-loans" />} />
            <Route path="/commercial-loans/" element={<ServicePage serviceKey="commercial-loans" />} />
            <Route path="/commercial-loans" element={<ServicePage serviceKey="commercial-loans" />} />
            <Route path="/business-loans/" element={<ServicePage serviceKey="business-loans" />} />
            <Route path="/business-loans" element={<ServicePage serviceKey="business-loans" />} />
            <Route path="/vehicle-equipment-finance/" element={<ServicePage serviceKey="vehicle-equipment-finance" />} />
            <Route path="/vehicle-equipment-finance" element={<ServicePage serviceKey="vehicle-equipment-finance" />} />
            <Route path="/personal-loans/" element={<ServicePage serviceKey="personal-loans" />} />
            <Route path="/personal-loans" element={<ServicePage serviceKey="personal-loans" />} />
            <Route path="/ndis-finance/" element={<ServicePage serviceKey="ndis-finance" />} />
            <Route path="/ndis-finance" element={<ServicePage serviceKey="ndis-finance" />} />
            <Route path="/smsf-property-loans/" element={<ServicePage serviceKey="smsf-property-loans" />} />
            <Route path="/smsf-property-loans" element={<ServicePage serviceKey="smsf-property-loans" />} />
            <Route
              path="/australian-home-loans-for-expats/"
              element={<ServicePage serviceKey="australian-home-loans-for-expats" />}
            />
            <Route
              path="/australian-home-loans-for-expats"
              element={<ServicePage serviceKey="australian-home-loans-for-expats" />}
            />

            {/* Location Landing Pages */}
            <Route path="/locations/" element={<LocationsHubPage />} />
            <Route path="/locations" element={<LocationsHubPage />} />
            <Route path="/locations/:locationSlug/" element={<LocationPage />} />
            <Route path="/locations/:locationSlug" element={<LocationPage />} />

            {/* Resources, Guides & FAQs */}
            <Route path="/resources/" element={<ResourcesPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/home-loan-guides/" element={<ResourcesPage categorySlug="home-loan-guides" />} />
            <Route path="/resources/home-loan-guides" element={<ResourcesPage categorySlug="home-loan-guides" />} />
            <Route
              path="/resources/first-home-buyer-guides/"
              element={<ResourcesPage categorySlug="first-home-buyer-guides" />}
            />
            <Route
              path="/resources/first-home-buyer-guides"
              element={<ResourcesPage categorySlug="first-home-buyer-guides" />}
            />
            <Route path="/resources/refinancing-guides/" element={<ResourcesPage categorySlug="refinancing-guides" />} />
            <Route path="/resources/refinancing-guides" element={<ResourcesPage categorySlug="refinancing-guides" />} />
            <Route
              path="/resources/investment-finance-guides/"
              element={<ResourcesPage categorySlug="investment-finance-guides" />}
            />
            <Route
              path="/resources/investment-finance-guides"
              element={<ResourcesPage categorySlug="investment-finance-guides" />}
            />
            <Route path="/resources/faqs/" element={<FaqsPage />} />
            <Route path="/resources/faqs" element={<FaqsPage />} />
            <Route path="/resources/article/:articleSlug/" element={<ArticlePage />} />
            <Route path="/resources/article/:articleSlug" element={<ArticlePage />} />

            {/* Legal */}
            <Route path="/disclaimer/" element={<DisclaimerPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

            {/* Legacy WordPress URL Migration Redirects */}
            <Route path="/about/" element={<Navigate to="/about-us/" replace />} />
            <Route path="/about" element={<Navigate to="/about-us/" replace />} />
            <Route path="/contact/" element={<Navigate to="/contact-us/" replace />} />
            <Route path="/contact" element={<Navigate to="/contact-us/" replace />} />
            <Route path="/services/" element={<Navigate to="/home-loans/" replace />} />
            <Route path="/services" element={<Navigate to="/home-loans/" replace />} />
            <Route path="/service/home-loan/" element={<Navigate to="/home-loans/" replace />} />
            <Route path="/service/construction-loan/" element={<Navigate to="/home-loans/" replace />} />
            <Route path="/service/bridging-loan/" element={<Navigate to="/home-loans/" replace />} />
            <Route path="/service/personal-loan/" element={<Navigate to="/personal-loans/" replace />} />
            <Route path="/service/fixed-rate-personal-loan/" element={<Navigate to="/personal-loans/" replace />} />
            <Route path="/service/car-loan/" element={<Navigate to="/vehicle-equipment-finance/" replace />} />
            <Route path="/service/standard-loan/" element={<Navigate to="/vehicle-equipment-finance/" replace />} />
            <Route path="/service/equipment-loan/" element={<Navigate to="/vehicle-equipment-finance/" replace />} />
            <Route path="/service/asset-lease/" element={<Navigate to="/vehicle-equipment-finance/" replace />} />
            <Route path="/service/business-loan/" element={<Navigate to="/business-loans/" replace />} />
            <Route path="/service/business-term-loans/" element={<Navigate to="/business-loans/" replace />} />
            <Route path="/service/business-line-of-credit/" element={<Navigate to="/business-loans/" replace />} />
            <Route path="/service/commercial-loan/" element={<Navigate to="/commercial-loans/" replace />} />
            <Route path="/service/how-do-i-get-a-commercial-loan/" element={<Navigate to="/commercial-loans/" replace />} />
            <Route path="/service/reason-for-getting-a-commercial-loan/" element={<Navigate to="/commercial-loans/" replace />} />
            <Route path="/service/borrowing-capacity/" element={<Navigate to="/calculators/" replace />} />
            <Route path="/service/loan-repayment-calculator/" element={<Navigate to="/calculators/" replace />} />
            <Route path="/service/extra-repayment-calculator/" element={<Navigate to="/calculators/" replace />} />
            <Route path="/service/reverse-mortgage-calculator/" element={<Navigate to="/calculators/" replace />} />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
