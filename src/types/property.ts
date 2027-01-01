export type PropertyStatus = 'Ready' | 'Under Construction';

export type PropertyType =
  | 'Apartment'
  | 'Villa'
  | 'Independent House'
  | 'Plot';

export type FurnishingType = 'Furnished' | 'Semi-Furnished' | 'Unfurnished';

export type PropertySortOption =
  | 'price_asc'
  | 'price_desc'
  | 'newest'
  | 'oldest';

export interface Property {
  _id: string;
  title: string;
  city: string;
  locality: string;
  bhk: number;
  price: number;
  area: number;
  status: PropertyStatus;
  description: string;
  image: string;
  propertyType: PropertyType;
  furnishing?: FurnishingType;
  amenities: string[];
  isFeatured: boolean;
  isActive: boolean;
  metaTitle?: string;
  metaDescription?: string;
  slug?: string;
  ogImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyFilters {
  page?: number;
  limit?: number;
  search?: string;
  city?: string;
  locality?: string;
  bhk?: number;
  minPrice?: number;
  maxPrice?: number;
  status?: PropertyStatus;
  propertyType?: PropertyType;
  furnishing?: FurnishingType;
  isFeatured?: boolean;
  sort?: PropertySortOption;
}

export interface CreatePropertyPayload {
  title: string;
  city: string;
  locality: string;
  bhk: number;
  price: number;
  area: number;
  status: PropertyStatus;
  description: string;
  image: string;
  propertyType: PropertyType;
  furnishing?: FurnishingType;
  amenities?: string[];
  isFeatured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  slug?: string;
  ogImage?: string;
}

export type UpdatePropertyPayload = Partial<CreatePropertyPayload> & {
  isActive?: boolean;
};

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  limit: number;
}

export interface PaginatedPropertiesResponse {
  success: boolean;
  message: string;
  data: Property[];
  pagination: PaginationMeta;
}

export interface SinglePropertyResponse {
  success: boolean;
  message: string;
  data: Property;
}
