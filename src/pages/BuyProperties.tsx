import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PropertyGrid } from '../components/PropertyGrid';
import { SearchFilter } from '../components/SearchFilter';
import { SectionHeading } from '../components/SectionHeading';
import { INDORE_LOCALITIES, PROPERTIES, PROPERTY_TYPES } from '../data/properties';
import { usePropertyFilters } from '../hooks/usePropertyFilters';
import { FilterCategory, IndoreLocality, PropertyType } from '../types/property';

interface BuyPropertiesProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export function BuyProperties({ isFavorite, onToggleFavorite }: BuyPropertiesProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlLocality = searchParams.get('locality');
  const urlType = searchParams.get('type');
  const urlMaxBudget = searchParams.get('maxBudget') ?? '';
  const urlCategory = searchParams.get('category');

  const validLocality: IndoreLocality | 'All' =
    urlLocality && INDORE_LOCALITIES.includes(urlLocality as IndoreLocality)
      ? (urlLocality as IndoreLocality)
      : 'All';

  const validType: PropertyType | 'All' =
    urlType && PROPERTY_TYPES.includes(urlType as PropertyType)
      ? (urlType as PropertyType)
      : 'All';

  const initialCategory: FilterCategory = urlCategory === 'Any' ? 'Any' : 'Buy';

  const { filters, setFilters, updateFilter, resetFilters, filteredProperties } =
    usePropertyFilters(PROPERTIES, {
      category: initialCategory,
      locality: validLocality,
      propertyType: validType,
      maxBudget: urlMaxBudget,
    });

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: initialCategory,
      locality: validLocality,
      propertyType: validType,
      maxBudget: urlMaxBudget,
    }));
  }, [initialCategory, validLocality, validType, urlMaxBudget, setFilters]);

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
          eyebrow="Acquire in Indore"
          title="Properties for Sale"
          subtitle="Explore verified luxury flats, independent villas, residential plots, and Grade-A commercial spaces across Indore’s premier corridors."
        />

        <div className="mt-10">
          <SearchFilter
            filters={filters}
            onUpdate={updateFilter}
            onReset={handleReset}
            totalResults={filteredProperties.length}
            lockCategory={false}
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
