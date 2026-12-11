import { useMemo, useState } from 'react';
import { Property, PropertyFilterState } from '../types/property';

export const DEFAULT_FILTERS: PropertyFilterState = {
  category: 'Any',
  searchQuery: '',
  locality: 'All',
  propertyType: 'All',
  minBudget: '',
  maxBudget: '',
  bedrooms: 'Any',
  minArea: '',
};

export function usePropertyFilters(
  properties: Property[],
  initialOverrides?: Partial<PropertyFilterState>
) {
  const [filters, setFilters] = useState<PropertyFilterState>({
    ...DEFAULT_FILTERS,
    ...initialOverrides,
  });

  const updateFilter = <K extends keyof PropertyFilterState>(
    key: K,
    value: PropertyFilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      ...DEFAULT_FILTERS,
      ...initialOverrides,
    });
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (filters.category !== 'Any' && property.category !== filters.category) {
        return false;
      }

      if (filters.locality !== 'All' && property.locality !== filters.locality) {
        return false;
      }

      if (filters.propertyType !== 'All' && property.type !== filters.propertyType) {
        return false;
      }

      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase().trim();
        const searchable = [
          property.title,
          property.locality,
          property.address,
          property.type,
          property.summary,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(q)) {
          return false;
        }
      }

      if (filters.minBudget) {
        const min = Number(filters.minBudget);
        if (!Number.isNaN(min) && property.price < min) {
          return false;
        }
      }

      if (filters.maxBudget) {
        const max = Number(filters.maxBudget);
        if (!Number.isNaN(max) && property.price > max) {
          return false;
        }
      }

      if (filters.bedrooms && filters.bedrooms !== 'Any') {
        const minBeds = Number(filters.bedrooms);
        if (!property.bedrooms || property.bedrooms < minBeds) {
          return false;
        }
      }

      if (filters.minArea) {
        const minAreaNum = Number(filters.minArea);
        if (!Number.isNaN(minAreaNum) && property.areaSqFt < minAreaNum) {
          return false;
        }
      }

      return true;
    });
  }, [properties, filters]);

  return {
    filters,
    setFilters,
    updateFilter,
    resetFilters,
    filteredProperties,
  };
}
