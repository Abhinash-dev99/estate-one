import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { INDORE_LOCALITIES } from '../data/properties';
import { DEALER_CONFIG } from '../utils/format';

export function Footer() {
  const featuredLocalities = INDORE_LOCALITIES.slice(0, 6);

  return (
    <footer className="border-t border-gold/20 bg-navy text-white">
      <div className="container-luxury py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-gold text-navy">
                <span className="font-heading text-lg font-extrabold">E1</span>
              </div>
              <div>
                <p className="font-heading text-xl font-bold tracking-tight text-white">
                  Estate<span className="text-gold">One</span>
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">
                  Indore Luxury Advisory
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Indore’s boutique real estate advisory for discerning buyers, families, and
              commercial investors. Curated residences, RERA-verified plots, and Grade-A workspaces.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-gold/30 px-3.5 py-2 text-xs font-medium text-gold">
              <span>RERA Verified Advisory · MP-INDORE</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link to="/buy" className="transition-colors hover:text-gold">
                  Buy Properties
                </Link>
              </li>
              <li>
                <Link to="/rent" className="transition-colors hover:text-gold">
                  Rent Properties
                </Link>
              </li>
              <li>
                <Link to="/sell" className="transition-colors hover:text-gold">
                  List / Sell Property
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-gold">
                  About EstateOne
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-gold">
                  Contact Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Indore Localities */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Prime Indore Localities
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/75 sm:grid-cols-2 lg:grid-cols-1">
              {featuredLocalities.map((locality) => (
                <li key={locality}>
                  <Link
                    to={`/buy?locality=${encodeURIComponent(locality)}`}
                    className="inline-flex items-center gap-1 transition-colors hover:text-gold"
                  >
                    <span>{locality}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Indore Office
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{DEALER_CONFIG.officeAddress}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:${DEALER_CONFIG.whatsappNumber}`}
                  className="transition-colors hover:text-gold"
                >
                  {DEALER_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${DEALER_CONFIG.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {DEALER_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                <span>{DEALER_CONFIG.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="container-luxury flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} EstateOne Real Estate Advisory, Indore. All rights reserved.</p>
          <p>Sample listings displayed for demonstration — ready for live dealer inventory.</p>
        </div>
      </div>
    </footer>
  );
}
