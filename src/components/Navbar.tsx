import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Phone, X } from 'lucide-react';
import { DEALER_CONFIG } from '../utils/format';

interface NavbarProps {
  favoritesCount: number;
  onOpenSavedModal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Buy', to: '/buy' },
  { label: 'Rent', to: '/rent' },
  { label: 'Sell Property', to: '/sell' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ favoritesCount, onOpenSavedModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'border-b border-stone-line bg-white/95 text-navy shadow-subtle backdrop-blur-md'
          : 'border-b border-white/15 bg-navy/35 text-white backdrop-blur-sm'
      }`}
    >
      <div className="container-luxury flex h-20 items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-3" aria-label="EstateOne Home">
          <div className="flex h-10 w-10 items-center justify-center bg-navy text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
            <span className="font-heading text-lg font-extrabold tracking-tight">E1</span>
          </div>
          <div className="flex flex-col">
            <span
              className={`font-heading text-lg font-bold tracking-tight ${
                solidHeader ? 'text-navy' : 'text-white'
              }`}
            >
              Estate<span className="text-gold">One</span>
            </span>
            <span
              className={`text-[10px] font-medium uppercase tracking-[0.22em] ${
                solidHeader ? 'text-navy/60' : 'text-white/75'
              }`}
            >
              Indore Advisory
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-gold'
                    : solidHeader
                    ? 'text-navy/80 hover:text-navy'
                    : 'text-white/85 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-1 h-[2px] bg-gold"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onOpenSavedModal}
            aria-label={`Saved properties (${favoritesCount})`}
            className={`relative inline-flex items-center gap-2 border px-3.5 py-2 text-sm font-medium transition-colors ${
              solidHeader
                ? 'border-stone-line text-navy hover:border-gold hover:text-gold'
                : 'border-white/25 text-white hover:border-gold hover:text-gold'
            }`}
          >
            <Heart className={`h-4 w-4 ${favoritesCount > 0 ? 'fill-gold text-gold' : ''}`} />
            <span>Saved</span>
            {favoritesCount > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center bg-gold px-1.5 text-[11px] font-bold text-navy">
                {favoritesCount}
              </span>
            )}
          </button>

          <a
            href={`tel:${DEALER_CONFIG.whatsappNumber}`}
            className="btn-gold py-2.5 text-xs uppercase tracking-wider"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{DEALER_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenSavedModal}
            aria-label={`Saved properties (${favoritesCount})`}
            className={`relative flex h-10 w-10 items-center justify-center border transition-colors ${
              solidHeader
                ? 'border-stone-line text-navy'
                : 'border-white/25 text-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${favoritesCount > 0 ? 'fill-gold text-gold' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center bg-gold text-[10px] font-bold text-navy">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`flex h-10 w-10 items-center justify-center border transition-colors ${
              solidHeader
                ? 'border-stone-line text-navy'
                : 'border-white/25 text-white'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-stone-line bg-white lg:hidden"
          >
            <nav className="container-luxury flex flex-col py-5" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `border-b border-stone-line/70 py-3.5 text-base font-medium transition-colors ${
                      isActive ? 'text-gold' : 'text-navy hover:text-gold'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={`tel:${DEALER_CONFIG.whatsappNumber}`}
                className="btn-primary mt-5 w-full justify-center"
              >
                <Phone className="h-4 w-4" />
                <span>Call {DEALER_CONFIG.phoneDisplay}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
