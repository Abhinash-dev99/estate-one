import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { Property } from '../types/property';
import { formatArea, formatINR } from '../utils/format';
import { WhatsAppButton } from './WhatsAppButton';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
}: PropertyCardProps) {
  const enquiryText = `Hello EstateOne, I am interested in "${property.title}" (${property.locality}, Indore) listed at ${formatINR(
    property.price,
    property.category
  )}. Please share more details.`;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
      }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden border border-stone-line bg-white shadow-subtle transition-shadow duration-300 hover:shadow-elevated"
    >
      {/* Image Header */}
      <div className="relative aspect-[16/11] overflow-hidden bg-navy/10">
        <Link to={`/property/${property.slug}`} className="block h-full w-full">
          <img
            src={property.images[0]}
            alt={`${property.title} in ${property.locality}, Indore`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          <span className="bg-navy/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            For {property.category}
          </span>
          {property.featured && (
            <span className="bg-gold px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy">
              Featured
            </span>
          )}
          {property.isNew && !property.featured && (
            <span className="bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy">
              New Listing
            </span>
          )}
        </div>

        {/* Save / Favourite Icon */}
        <button
          type="button"
          onClick={() => onToggleFavorite(property.id)}
          aria-label={isFavorite ? 'Remove from saved properties' : 'Save property'}
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center bg-white/95 text-navy shadow-sm transition-all duration-200 hover:bg-navy hover:text-gold"
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-gold text-gold' : ''}`} />
        </button>

        {/* Price Overlay */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent px-4 pb-3.5 pt-10">
          <p className="font-heading text-xl font-bold text-white">
            {formatINR(property.price, property.category)}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
          {property.type}
        </p>

        <Link
          to={`/property/${property.slug}`}
          className="mt-1.5 font-heading text-lg font-bold text-navy transition-colors hover:text-gold"
        >
          {property.title}
        </Link>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-navy/65">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
          <span className="truncate">{property.locality}, Indore</span>
        </p>

        {/* Key Specs */}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-stone-line py-3 text-xs font-medium text-navy/80">
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-gold" />
            {formatArea(property.areaSqFt)}
          </span>
          {property.bedrooms !== undefined && (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-gold" />
              {property.bedrooms} Beds
            </span>
          )}
          {property.bathrooms !== undefined && (
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 text-gold" />
              {property.bathrooms} Baths
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 pt-1">
          <Link
            to={`/property/${property.slug}`}
            className="btn-primary flex-1 py-2.5 text-xs uppercase tracking-wider"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <WhatsAppButton
            message={enquiryText}
            label="Enquire"
            variant="outline"
            className="py-2.5 text-xs uppercase tracking-wider"
          />
        </div>
      </div>
    </motion.article>
  );
}
