export type ListingCategory = 'Buy' | 'Rent';

export type FilterCategory = 'Any' | ListingCategory;

export type PropertyType =
  | 'Flats / Apartments'
  | 'Houses / Villas'
  | 'Residential Plots'
  | 'Commercial Properties';

export type IndoreLocality =
  | 'Vijay Nagar'
  | 'Nipania'
  | 'Super Corridor'
  | 'Scheme 140'
  | 'Rau'
  | 'AB Road'
  | 'Palasia'
  | 'Bicholi Mardana'
  | 'Kalibillod'
  | 'Other locations';

export interface Property {
  id: string;
  slug: string;
  title: string;
  category: ListingCategory;
  type: PropertyType;
  locality: IndoreLocality;
  address: string;
  price: number; // In INR (total price for Buy, monthly rent for Rent)
  areaSqFt: number;
  carpetAreaSqFt?: number;
  builtUpAreaSqFt?: number;
  bedrooms?: number;
  bathrooms?: number;
  parking?: string;
  furnishing?: 'Unfurnished' | 'Semi-Furnished' | 'Fully Furnished';
  facing?: string;
  possession?: string;
  reraId?: string;
  featured?: boolean;
  isNew?: boolean;
  images: string[];
  summary: string;
  description: string;
  amenities: string[];
  nearbyLandmarks: {
    name: string;
    distance: string;
  }[];
  coordinates: {
    lat: number;
    lng: number;
  };
  listedDate: string;
}

export interface PropertyFilterState {
  category: FilterCategory;
  searchQuery: string;
  locality: IndoreLocality | 'All';
  propertyType: PropertyType | 'All';
  minBudget: string;
  maxBudget: string;
  bedrooms: string;
  minArea: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  locality: string;
  quote: string;
  rating: number;
}
