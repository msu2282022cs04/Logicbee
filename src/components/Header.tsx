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
        'sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow duration-200',
        scrolled && 'shadow-xs'
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="LOGIC BE YELLOW GICB Home"
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#0B1633]"
        >
          <BrandLogo variant="light-bg" size="sm" />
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
                        'inline-flex items-center rounded-md px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors',
                        isActive || isServicesActive
                          ? 'text-[#003B8E] font-semibold bg-slate-100'
                          : 'text-slate-700 hover:text-[#0B1633] hover:bg-slate-50'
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
                    className="p-1 text-slate-500 hover:text-[#0B1633] transition-colors cursor-pointer"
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
                  <div className="rounded-xl bg-white border border-slate-200 p-2 shadow-lg">
                    <ul className="space-y-0.5">
                      {NAVIGATION_SERVICE_LINKS.map((sub) => (
                        <li key={sub.path}>
                          <Link
                            to={sub.path}
                            onClick={() => setDesktopServicesOpen(false)}
                            className="block rounded-lg px-3 py-2 text-[13px] font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1633] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-1.5 pt-1.5 border-t border-slate-100">
                      <Link
                        to="/services"
                        onClick={() => setDesktopServicesOpen(false)}
                        className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#003B8E] hover:bg-slate-50"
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
                    'rounded-md px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-[#003B8E] font-semibold bg-slate-100'
                      : 'text-slate-700 hover:text-[#0B1633] hover:bg-slate-50'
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
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#FFD400] px-4 py-2 text-[13px] font-semibold text-[#0B1633] hover:bg-[#F5C400] transition-colors whitespace-nowrap"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) =>
              item.hasDropdown ? (
                <div key={item.path} className="rounded-lg bg-slate-50">
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        cn(
                          'flex-1 px-3 py-2.5 text-sm font-medium',
                          isActive || isServicesActive ? 'text-[#003B8E] font-semibold' : 'text-slate-800'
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
                      className="px-3 py-2.5 text-slate-600 cursor-pointer"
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
                    <ul className="border-t border-slate-200 px-3 py-2 space-y-1">
                      {NAVIGATION_SERVICE_LINKS.map((sub) => (
                        <li key={sub.path}>
                          <Link
                            to={sub.path}
                            className="block rounded-md px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-[#0B1633]"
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
                      'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-slate-100 text-[#003B8E] font-semibold'
                        : 'text-slate-800 hover:bg-slate-50'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <Link
              to="/contact"
              className="flex w-full items-center justify-center rounded-lg bg-[#FFD400] px-5 py-2.5 text-sm font-semibold text-[#0B1633] hover:bg-[#F5C400]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
