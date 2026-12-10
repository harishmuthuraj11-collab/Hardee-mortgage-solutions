import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { MAIN_NAV, NavGroup } from '../data/navigation';
import { BUSINESS_INFO } from '../data/business';
import { BrandLogo } from './BrandLogo';
import { ActionButton } from './ActionButton';

export function Header() {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  function isGroupActive(group: NavGroup): boolean {
    if (group.to && group.to === '/' && pathname === '/') return true;
    if (group.to && group.to !== '/' && pathname.startsWith(group.to)) return true;
    if (group.items) {
      return group.items.some((item) => pathname === item.to || pathname.startsWith(item.to));
    }
    return false;
  }

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#05070B]/75 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#05070B]/65"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Existing Logo */}
        <div className="flex items-center min-w-0 shrink-0">
          <Link
            to="/"
            className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label="Hardee Mortgage Solutions Home"
          >
            <BrandLogo size="sm" />
          </Link>
        </div>

        {/* Center/Right: Minimal Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          {MAIN_NAV.map((group) => {
            const active = isGroupActive(group);
            const hasDropdown = Boolean(group.items && group.items.length > 0);
            const isOpen = openDropdown === group.label;

            if (!hasDropdown && group.to) {
              return (
                <Link
                  key={group.label}
                  to={group.to}
                  className={`px-3 py-2 text-[12.5px] font-medium tracking-wide rounded-md transition-colors duration-200 whitespace-nowrap ${
                    active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {group.label}
                </Link>
              );
            }

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                  className={`inline-flex items-center gap-1 px-3 py-2 text-[12.5px] font-medium tracking-wide rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    active || isOpen ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sky-300' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && group.items && (
                  <div className="absolute left-0 top-full pt-2.5 w-80 z-50">
                    <div className="corner-frame rounded-xl border border-white/15 bg-[#080B12]/95 backdrop-blur-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85)] p-2">
                      {group.items.map((item) => {
                        const itemActive = pathname === item.to;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className={`block rounded-lg px-3.5 py-2.5 transition-colors duration-200 ${
                              itemActive
                                ? 'bg-sky-400/15 text-white border border-sky-400/30'
                                : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-medium">{item.label}</span>
                              {item.badge && (
                                <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-sky-400/40 text-sky-300">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{item.description}</p>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Rounded White Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden 2xl:inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-sky-300 transition-colors px-2 py-1"
          >
            <Phone className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <ActionButton to="/contact-us/" variant="light" size="sm" className="hidden sm:inline-flex">
            Book Consultation
          </ActionButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-white/[0.04] backdrop-blur-md text-white hover:border-sky-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#05070B]/98 backdrop-blur-2xl max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="px-4 py-5 space-y-2">
            {MAIN_NAV.map((group) => {
              const hasDropdown = Boolean(group.items && group.items.length > 0);
              const isExpanded = mobileExpanded === group.label;

              if (!hasDropdown && group.to) {
                return (
                  <Link
                    key={group.label}
                    to={group.to}
                    className={`block px-3 py-3 rounded-lg text-sm font-medium border ${
                      pathname === group.to
                        ? 'bg-sky-400/15 text-white border-sky-400/35'
                        : 'border-transparent text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    {group.label}
                  </Link>
                );
              }

              return (
                <div key={group.label} className="rounded-lg border border-white/10 bg-white/[0.02]">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setMobileExpanded(isExpanded ? null : group.label)}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-left text-sm font-medium text-slate-100"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        isExpanded ? 'rotate-180 text-sky-300' : ''
                      }`}
                    />
                  </button>
                  {isExpanded && group.items && (
                    <div className="px-2 pb-2 space-y-1 border-t border-white/5 pt-1.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`block px-3 py-2 rounded-md text-sm ${
                            pathname === item.to
                              ? 'text-sky-300 bg-sky-400/10'
                              : 'text-slate-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-sm font-medium text-white"
              >
                <Phone className="w-4 h-4 text-sky-300" />
                {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.principalBroker})
              </a>
              <ActionButton to="/contact-us/" variant="light" size="md" className="w-full">
                Book Consultation
              </ActionButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
