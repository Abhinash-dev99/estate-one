import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { INDORE_LOCALITIES, PROPERTY_TYPES } from '../data/properties';
import { FilterCategory, IndoreLocality, PropertyType } from '../types/property';

const BUY_BUDGET_OPTIONS = [
  { label: 'Any Budget', value: '' },
  { label: 'Up to ₹1 Cr', value: '10000000' },
  { label: 'Up to ₹2 Cr', value: '20000000' },
  { label: 'Up to ₹3.5 Cr', value: '35000000' },
  { label: 'Up to ₹5 Cr', value: '50000000' },
];

const RENT_BUDGET_OPTIONS = [
  { label: 'Any Monthly Rent', value: '' },
  { label: 'Up to ₹35,000/mo', value: '35000' },
  { label: 'Up to ₹75,000/mo', value: '75000' },
  { label: 'Up to ₹1.5 Lakh/mo', value: '150000' },
  { label: 'Up to ₹2.5 Lakh/mo', value: '250000' },
];

export function Hero() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<FilterCategory>('Buy');
  const [locality, setLocality] = useState<IndoreLocality | 'All'>('All');
  const [propertyType, setPropertyType] = useState<PropertyType | 'All'>('All');
  const [maxBudget, setMaxBudget] = useState('');

  const budgetOptions = category === 'Rent' ? RENT_BUDGET_OPTIONS : BUY_BUDGET_OPTIONS;

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (locality !== 'All') params.set('locality', locality);
    if (propertyType !== 'All') params.set('type', propertyType);
    if (maxBudget) params.set('maxBudget', maxBudget);
    if (category === 'Any') params.set('category', 'Any');

    const targetPath = category === 'Rent' ? '/rent' : '/buy';
    const qs = params.toString();
    navigate(qs ? `${targetPath}?${qs}` : targetPath);
  };

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-navy pt-24 pb-16 lg:pt-28 lg:pb-24">
      {/* Background Architectural Photo */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury contemporary residence in Indore"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy/90" />
      </div>

      <div className="container-luxury relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-3 border border-gold/40 bg-navy/60 px-4 py-1.5 backdrop-blur-sm"
          >
            <MapPin className="h-3.5 w-3.5 text-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Indore, Madhya Pradesh
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Find a Place to <span className="text-gold">Belong</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            Discover exceptional properties and find the perfect space for your next chapter.
          </motion.p>
        </div>

        {/* Elevated Search Panel */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 max-w-5xl bg-white shadow-elevated"
        >
          {/* Category Tabs */}
          <div className="flex border-b border-stone-line bg-ivory/70">
            {(['Buy', 'Rent', 'Any'] as FilterCategory[]).map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setCategory(tab);
                    setMaxBudget('');
                  }}
                  className={`relative px-7 py-4 text-sm font-semibold tracking-wide transition-colors ${
                    active ? 'bg-white text-navy' : 'text-navy/60 hover:text-navy'
                  }`}
                >
                  {tab}
                  {active && (
                    <motion.span
                      layoutId="hero-tab-indicator"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Controls */}
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-4 lg:p-6"
          >
            <div className="lg:col-span-3">
              <label
                htmlFor="hero-locality"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/60"
              >
                Indore Locality
              </label>
              <select
                id="hero-locality"
                value={locality}
                onChange={(e) => setLocality(e.target.value as IndoreLocality | 'All')}
                className="input-luxury"
              >
                <option value="All">All Indore Localities</option>
                {INDORE_LOCALITIES.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="hero-type"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/60"
              >
                Property Type
              </label>
              <select
                id="hero-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as PropertyType | 'All')}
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

            <div className="lg:col-span-3">
              <label
                htmlFor="hero-budget"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/60"
              >
                Maximum Budget
              </label>
              <select
                id="hero-budget"
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                className="input-luxury"
              >
                {budgetOptions.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <button type="submit" className="btn-primary w-full py-3.5">
                <Search className="h-4 w-4" />
                <span>Explore Properties</span>
              </button>
            </div>
          </form>

          {/* Subtle quick stats bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-line bg-ivory/60 px-6 py-3 text-xs text-navy/65">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-gold" />
              <span>100% RERA & Title-Verified Indore Listings</span>
            </div>
            <div className="flex flex-wrap gap-5 font-medium text-navy/80">
              <span>Vijay Nagar</span>
              <span>Scheme 140</span>
              <span>Super Corridor</span>
              <span>Nipania</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
