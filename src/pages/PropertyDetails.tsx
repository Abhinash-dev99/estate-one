import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Heart,
  MapPin,
  Maximize2,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PropertyGallery } from '../components/PropertyGallery';
import { PropertyGrid } from '../components/PropertyGrid';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { PROPERTIES } from '../data/properties';
import { DEALER_CONFIG, formatArea, formatINR } from '../utils/format';

interface PropertyDetailsProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export function PropertyDetails({ isFavorite, onToggleFavorite }: PropertyDetailsProps) {
  const { slug } = useParams<{ slug: string }>();
  const property = PROPERTIES.find((p) => p.slug === slug);

  if (!property) {
    return (
      <div className="container-luxury py-36 text-center">
        <h1 className="font-heading text-3xl font-bold text-navy">Property Not Found</h1>
        <p className="mt-3 text-sm text-navy/65">
          This listing may have been sold, leased, or moved. Explore our active Indore portfolio.
        </p>
        <Link to="/buy" className="btn-primary mt-6">
          Browse All Properties
        </Link>
      </div>
    );
  }

  const saved = isFavorite(property.id);
  const similarProperties = PROPERTIES.filter(
    (p) => p.id !== property.id && p.category === property.category
  ).slice(0, 3);

  const whatsappMessage = `Hello EstateOne, I would like to request more details and schedule a site visit for "${property.title}" in ${property.locality}, Indore (${formatINR(
    property.price,
    property.category
  )}).`;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}&z=15&output=embed`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-luxury">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to={property.category === 'Rent' ? '/rent' : '/buy'}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy/65 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {property.category} Listings</span>
          </Link>

          <button
            type="button"
            onClick={() => onToggleFavorite(property.id)}
            className="inline-flex items-center gap-2 border border-stone-line bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:border-gold"
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-gold text-gold' : ''}`} />
            <span>{saved ? 'Saved to Shortlist' : 'Save Property'}</span>
          </button>
        </div>

        {/* Title & Price Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-stone-line pb-7 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-navy px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                For {property.category}
              </span>
              <span className="bg-gold/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                {property.type}
              </span>
              {property.reraId && (
                <span className="inline-flex items-center gap-1 border border-stone-line bg-white px-3 py-1 text-[11px] font-medium text-navy/75">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                  RERA: {property.reraId}
                </span>
              )}
            </div>

            <h1 className="mt-3.5 font-heading text-3xl font-bold text-navy sm:text-4xl">
              {property.title}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-navy/70">
              <MapPin className="h-4 w-4 shrink-0 text-gold" />
              <span>{property.address}</span>
            </p>
          </div>

          <div className="lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/55">
              {property.category === 'Rent' ? 'Monthly Lease' : 'Asking Price'}
            </p>
            <p className="mt-1 font-heading text-3xl font-bold text-navy sm:text-4xl">
              {formatINR(property.price, property.category)}
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-10 lg:col-span-8">
            <PropertyGallery images={property.images} title={property.title} />

            {/* Property Overview Metrics */}
            <div className="border border-stone-line bg-white p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-navy">Property Overview</h2>
              <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
                <div className="border border-stone-line/80 bg-ivory/50 p-4">
                  <div className="flex items-center gap-2 text-xs text-navy/60">
                    <Maximize2 className="h-4 w-4 text-gold" />
                    <span>Built-up / Plot Area</span>
                  </div>
                  <p className="mt-1.5 font-heading text-base font-bold text-navy">
                    {formatArea(property.builtUpAreaSqFt ?? property.areaSqFt)}
                  </p>
                </div>

                {property.carpetAreaSqFt && (
                  <div className="border border-stone-line/80 bg-ivory/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-navy/60">
                      <Building2 className="h-4 w-4 text-gold" />
                      <span>Carpet Area</span>
                    </div>
                    <p className="mt-1.5 font-heading text-base font-bold text-navy">
                      {formatArea(property.carpetAreaSqFt)}
                    </p>
                  </div>
                )}

                {property.bedrooms !== undefined && (
                  <div className="border border-stone-line/80 bg-ivory/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-navy/60">
                      <BedDouble className="h-4 w-4 text-gold" />
                      <span>Bedrooms</span>
                    </div>
                    <p className="mt-1.5 font-heading text-base font-bold text-navy">
                      {property.bedrooms} Bedrooms
                    </p>
                  </div>
                )}

                {property.bathrooms !== undefined && (
                  <div className="border border-stone-line/80 bg-ivory/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-navy/60">
                      <Bath className="h-4 w-4 text-gold" />
                      <span>Bathrooms</span>
                    </div>
                    <p className="mt-1.5 font-heading text-base font-bold text-navy">
                      {property.bathrooms} Bathrooms
                    </p>
                  </div>
                )}

                {property.facing && (
                  <div className="border border-stone-line/80 bg-ivory/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-navy/60">
                      <Compass className="h-4 w-4 text-gold" />
                      <span>Facing</span>
                    </div>
                    <p className="mt-1.5 font-heading text-base font-bold text-navy">
                      {property.facing}
                    </p>
                  </div>
                )}

                {property.parking && (
                  <div className="border border-stone-line/80 bg-ivory/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-navy/60">
                      <Car className="h-4 w-4 text-gold" />
                      <span>Parking</span>
                    </div>
                    <p className="mt-1.5 font-heading text-base font-bold text-navy">
                      {property.parking}
                    </p>
                  </div>
                )}

                {property.possession && (
                  <div className="border border-stone-line/80 bg-ivory/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-navy/60">
                      <Calendar className="h-4 w-4 text-gold" />
                      <span>Possession</span>
                    </div>
                    <p className="mt-1.5 font-heading text-base font-bold text-navy">
                      {property.possession}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="border border-stone-line bg-white p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-navy">About This Property</h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-navy/90">
                {property.summary}
              </p>
              <p className="mt-4 text-sm leading-7 text-navy/75">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="border border-stone-line bg-white p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-navy">
                Amenities & Highlights
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-3 text-sm text-navy/80"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nearby Landmarks */}
            <div className="border border-stone-line bg-white p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-navy">
                Nearby Indore Landmarks
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {property.nearbyLandmarks.map((landmark) => (
                  <div
                    key={landmark.name}
                    className="flex items-center justify-between border border-stone-line/80 bg-ivory/40 px-4 py-3 text-sm"
                  >
                    <span className="flex items-center gap-2.5 font-medium text-navy">
                      <Navigation className="h-3.5 w-3.5 text-gold" />
                      {landmark.name}
                    </span>
                    <span className="font-semibold text-gold-dark">{landmark.distance}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Maps Location */}
            <div className="border border-stone-line bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-xl font-bold text-navy">Location Map</h2>
                  <p className="mt-1 text-sm text-navy/65">
                    {property.locality}, Indore, Madhya Pradesh
                  </p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${property.coordinates.lat},${property.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-wider text-gold hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
              <div className="mt-5 aspect-[16/9] w-full overflow-hidden border border-stone-line">
                <iframe
                  title={`Map of ${property.title}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Right Sticky Advisor Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="border border-stone-line bg-navy p-7 text-white shadow-elevated">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Private Advisory Desk
                </span>
                <h3 className="mt-2 font-heading text-2xl font-bold">
                  Interested in this property?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  Connect directly with our Indore specialist for floor plans, verified RERA
                  documents, and a private site tour.
                </p>

                <div className="mt-6 space-y-3">
                  <WhatsAppButton
                    message={whatsappMessage}
                    label="WhatsApp Enquiry"
                    variant="solid"
                    className="w-full py-3.5"
                  />
                  <a
                    href={`tel:${DEALER_CONFIG.whatsappNumber}`}
                    className="btn-gold w-full"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {DEALER_CONFIG.phoneDisplay}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex w-full items-center justify-center border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-gold hover:text-gold"
                  >
                    Contact Dealer Office
                  </Link>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5 text-xs text-white/65">
                  <p className="font-semibold text-white">EstateOne Indore Desk</p>
                  <p className="mt-1">{DEALER_CONFIG.workingHours}</p>
                </div>
              </div>

              {property.furnishing && (
                <div className="border border-stone-line bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/55">
                    Furnishing Status
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-navy">
                    {property.furnishing}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-navy/65">
                    Custom interior walkthroughs and legal documentation dossiers are available
                    on request.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <div className="mt-20 border-t border-stone-line pt-16">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Similar Properties in Indore
            </h2>
            <div className="mt-8">
              <PropertyGrid
                properties={similarProperties}
                isFavorite={isFavorite}
                onToggleFavorite={onToggleFavorite}
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
