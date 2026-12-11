import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { Property } from '../types/property';
import { PropertyCard } from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onResetFilters?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function PropertyGrid({
  properties,
  isFavorite,
  onToggleFavorite,
  onResetFilters,
  emptyTitle = 'No matching properties found',
  emptyDescription = 'Try adjusting your locality, budget, or property type filters to explore more residences in Indore.',
}: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="border border-stone-line bg-white px-6 py-16 text-center shadow-subtle">
        <div className="mx-auto flex h-12 w-12 items-center justify-center bg-ivory text-gold">
          <Building2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-navy">{emptyTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-navy/65">{emptyDescription}</p>
        {onResetFilters && (
          <button type="button" onClick={onResetFilters} className="btn-outline mt-6">
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.07,
          },
        },
      }}
      className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
    >
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          isFavorite={isFavorite(property.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </motion.div>
  );
}
