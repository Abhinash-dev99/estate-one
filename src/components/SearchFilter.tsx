import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { INDORE_LOCALITIES, PROPERTY_TYPES } from '../data/properties';
import {
  FilterCategory,
  IndoreLocality,
  PropertyFilterState,
  PropertyType,
} from '../types/property';

interface SearchFilterProps {
  filters: PropertyFilterState;
  onUpdate: <K extends keyof PropertyFilterState>(
    key: K,
    value: PropertyFilterState[K]
  ) => void;
  onReset: () => void;
  totalResults: number;
  lockCategory?: boolean;
}

export function SearchFilter({
  filters,
  onUpdate,
  onReset,
  totalResults,
  lockCategory = false,
}: SearchFilterProps) {
  const isRent = filters.category === 'Rent';

  return (
    <div className="border border-stone-line bg-white p-5 shadow-subtle sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-stone-line pb-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-gold" />
          <h2 className="font-heading text-base font-semibold text-navy">
            Refine Your Search
          </h2>
          <span className="bg-ivory px-2.5 py-0.5 text-xs font-semibold text-navy/75">
            {totalResults} {totalResults === 1 ? 'Property' : 'Properties'}
          </span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/60 transition-colors hover:text-gold"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* Category Switcher (when not locked) */}
      {!lockCategory && (
        <div className="mb-5 flex flex-wrap gap-2">
          {(['Any', 'Buy', 'Rent'] as FilterCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onUpdate('category', cat)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                filters.category === cat
                  ? 'bg-navy text-white'
                  : 'border border-stone-line bg-ivory text-navy/70 hover:border-navy hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Filter Fields Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Keyword Search */}
        <div className="sm:col-span-2 lg:col-span-2">
          <label
            htmlFor="filter-search"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60"
          >
            Search Keyword
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
            <input
              id="filter-search"
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onUpdate('searchQuery', e.target.value)}
              placeholder="Search villa, apartment, Vijay Nagar, Scheme 140..."
              className="input-luxury pl-10"
            />
          </div>
        </div>

        {/* Locality */}
        <div>
          <label
            htmlFor="filter-locality"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60"
          >
            Indore Locality
          </label>
          <select
            id="filter-locality"
            value={filters.locality}
            onChange={(e) => onUpdate('locality', e.target.value as IndoreLocality | 'All')}
            className="input-luxury"
          >
            <option value="All">All Localities</option>
            {INDORE_LOCALITIES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label
            htmlFor="filter-type"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60"
          >
            Property Type
          </label>
          <select
            id="filter-type"
            value={filters.propertyType}
            onChange={(e) => onUpdate('propertyType', e.target.value as PropertyType | 'All')}
            className="input-luxury"
          >
            <option value="All">All Property Types</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Min Budget */}
        <div>
          <label
            htmlFor="filter-min-budget"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60"
          >
            Min {isRent ? 'Monthly Rent (₹)' : 'Budget (₹)'}
          </label>
          <input
            id="filter-min-budget"
            type="number"
            min={0}
            step={isRent ? 5000 : 500000}
            value={filters.minBudget}
            onChange={(e) => onUpdate('minBudget', e.target.value)}
            placeholder={isRent ? 'e.g. 25000' : 'e.g. 5000000'}
            className="input-luxury"
          />
        </div>

        {/* Max Budget */}
        <div>
          <label
            htmlFor="filter-max-budget"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60"
          >
            Max {isRent ? 'Monthly Rent (₹)' : 'Budget (₹)'}
          </label>
          <input
            id="filter-max-budget"
            type="number"
            min={0}
            step={isRent ? 5000 : 500000}
            value={filters.maxBudget}
            onChange={(e) => onUpdate('maxBudget', e.target.value)}
            placeholder={isRent ? 'e.g. 150000' : 'e.g. 30000000'}
            className="input-luxury"
          />
        </div>

        {/* Bedrooms */}
        <div>
          <label
            htmlFor="filter-bedrooms"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60"
          >
            Bedrooms
          </label>
          <select
            id="filter-bedrooms"
            value={filters.bedrooms}
            onChange={(e) => onUpdate('bedrooms', e.target.value)}
            className="input-luxury"
          >
            <option value="Any">Any Bedrooms</option>
            <option value="2">2+ BHK</option>
            <option value="3">3+ BHK</option>
            <option value="4">4+ BHK</option>
            <option value="5">5+ BHK</option>
          </select>
        </div>

        {/* Property Size */}
        <div>
          <label
            htmlFor="filter-area"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60"
          >
            Min Area (sq. ft.)
          </label>
          <input
            id="filter-area"
            type="number"
            min={0}
            step={100}
            value={filters.minArea}
            onChange={(e) => onUpdate('minArea', e.target.value)}
            placeholder="e.g. 1500"
            className="input-luxury"
          />
        </div>
      </div>
    </div>
  );
}
