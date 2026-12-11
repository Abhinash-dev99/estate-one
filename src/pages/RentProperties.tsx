import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PropertyGrid } from '../components/PropertyGrid';
import { SearchFilter } from '../components/SearchFilter';
import { SectionHeading } from '../components/SectionHeading';
import { INDORE_LOCALITIES, PROPERTIES, PROPERTY_TYPES } from '../data/properties';
import { usePropertyFilters } from '../hooks/usePropertyFilters';
import { IndoreLocality, PropertyType } from '../types/property';

interface RentPropertiesProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export function RentProperties({ isFavorite, onToggleFavorite }: RentPropertiesProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlLocality = searchParams.get('locality');
  const urlType = searchParams.get('type');
  const urlMaxBudget = searchParams.get('maxBudget') ?? '';

  const validLocality: IndoreLocality | 'All' =
    urlLocality && INDORE_LOCALITIES.includes(urlLocality as IndoreLocality)
      ? (urlLocality as IndoreLocality)
      : 'All';

  const validType: PropertyType | 'All' =
    urlType && PROPERTY_TYPES.includes(urlType as PropertyType)
      ? (urlType as PropertyType)
      : 'All';

  const { filters, setFilters, updateFilter, resetFilters, filteredProperties } =
    usePropertyFilters(PROPERTIES, {
      category: 'Rent',
      locality: validLocality,
      propertyType: validType,
      maxBudget: urlMaxBudget,
    });

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: 'Rent',
      locality: validLocality,
      propertyType: validType,
      maxBudget: urlMaxBudget,
    }));
  }, [validLocality, validType, urlMaxBudget, setFilters]);

  const handleReset = () => {
    setSearchParams({});
    resetFilters();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Curated Rentals"
          title="Properties for Rent in Indore"
          subtitle="Move-in ready designer residences, independent villas, high-street showrooms, and corporate office floors."
        />

        <div className="mt-10">
          <SearchFilter
            filters={filters}
            onUpdate={updateFilter}
            onReset={handleReset}
            totalResults={filteredProperties.length}
            lockCategory
          />
        </div>

        <div className="mt-10">
          <PropertyGrid
            properties={filteredProperties}
            isFavorite={isFavorite}
            onToggleFavorite={onToggleFavorite}
            onResetFilters={handleReset}
          />
        </div>
      </div>
    </motion.div>
  );
}
