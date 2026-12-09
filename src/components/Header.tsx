import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAVIGATION_SERVICE_LINKS } from '../data/servicesData';
import { cn } from '../utils/cn';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services', hasDropdown: true },
  { label: 'Startup Enablement', path: '/startup-enablement' },
  { label: 'Training & Placement', path: '/training-placement' },
  { label: 'College Programs', path: '/college-programs' },
  { label: 'Our Clients', path: '/clients' },
  { label: 'Our Team', path: '/team' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDesktopServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDesktopServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full bg-[#05060A]/90 backdrop-blur-md border-b border-[#FFD400]/20 transition-shadow duration-200',
        scrolled && 'shadow-[0_4px_24px_rgba(0,0,0,0.65)]'
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="LOGIC BE YELLOW GICB Home"
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#FFD400]"
        >
          <BrandLogo variant="dark-bg" size="sm" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.path}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDesktopServicesOpen(true)}
                onMouseLeave={() => setDesktopServicesOpen(false)}
              >
                <div className="flex items-center">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex items-center rounded-lg px-2.5 py-2 font-subheading text-[13px] font-medium whitespace-nowrap transition-colors',
                        isActive || isServicesActive
                          ? 'text-[#FFD400] font-semibold bg-[#FFD400]/10 border border-[#FFD400]/40 shadow-[0_0_12px_rgba(255,212,0,0.16)]'
                          : 'text-slate-300 hover:text-[#FFD400] hover:bg-white/5'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Toggle Services Menu"
                    aria-expanded={desktopServicesOpen}
                    onClick={() => setDesktopServicesOpen((prev) => !prev)}
                    className="p-1 text-slate-400 hover:text-[#00D4FF] transition-colors cursor-pointer"
                  >
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-150',
                        desktopServicesOpen && 'rotate-180'
                      )}
                    />
                  </button>
                </div>

                {/* Simple Clean Dropdown */}
                <div
                  className={cn(
                    'absolute left-0 top-full pt-2 w-68 transition-opacity duration-150',
                    desktopServicesOpen
                      ? 'opacity-100 pointer-events-auto'
                      : 'opacity-0 pointer-events-none'
                  )}
                >
                  <div className="rounded-xl bg-[#0B0E17] border border-[#FFD400]/25 p-2 shadow-[0_14px_40px_rgba(0,0,0,0.8)]">
                    <ul className="space-y-0.5">
                      {NAVIGATION_SERVICE_LINKS.map((sub) => (
                        <li key={sub.path}>
                          <Link
                            to={sub.path}
                            onClick={() => setDesktopServicesOpen(false)}
                            className="block rounded-lg px-3 py-2 text-[13px] font-medium text-slate-300 hover:bg-[#FFD400]/10 hover:text-[#FFD400] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-1.5 pt-1.5 border-t border-white/10">
                      <Link
                        to="/services"
                        onClick={() => setDesktopServicesOpen(false)}
                        className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#00D4FF] hover:bg-[#00D4FF]/10"
                      >
                        View All Services &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-2.5 py-2 font-subheading text-[13px] font-medium whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-[#FFD400] font-semibold bg-[#FFD400]/10 border border-[#FFD400]/40 shadow-[0_0_12px_rgba(255,212,0,0.16)]'
                      : 'text-slate-300 hover:text-[#FFD400] hover:bg-white/5'
                  )
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Single Clear Yellow Contact Us Button + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#FFD400] px-4 py-2 font-subheading text-[13px] font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all whitespace-nowrap"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-[#FFD400]/30 bg-[#0E121B] p-2 text-slate-200 hover:border-[#FFD400] hover:text-[#FFD400] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#FFD400]/20 bg-[#080A10] px-4 py-4 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) =>
              item.hasDropdown ? (
                <div key={item.path} className="rounded-lg bg-[#0E121B] border border-white/10">
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        cn(
                          'flex-1 px-3 py-2.5 font-subheading text-sm font-medium',
                          isActive || isServicesActive ? 'text-[#FFD400] font-semibold' : 'text-slate-200'
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-label="Expand services submenu"
                      aria-expanded={mobileServicesOpen}
                      className="px-3 py-2.5 text-slate-300 cursor-pointer"
                    >
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform',
                          mobileServicesOpen && 'rotate-180'
                        )}
                      />
                    </button>
                  </div>
                  {mobileServicesOpen && (
                    <ul className="border-t border-white/10 px-3 py-2 space-y-1">
                      {NAVIGATION_SERVICE_LINKS.map((sub) => (
                        <li key={sub.path}>
                          <Link
                            to={sub.path}
                            className="block rounded-md px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-[#FFD400]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-2.5 font-subheading text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[#FFD400]/10 text-[#FFD400] font-semibold border border-[#FFD400]/30'
                        : 'text-slate-200 hover:bg-white/5 hover:text-[#FFD400]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10">
            <Link
              to="/contact"
              className="flex w-full items-center justify-center rounded-lg bg-[#FFD400] px-5 py-2.5 font-subheading text-sm font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
