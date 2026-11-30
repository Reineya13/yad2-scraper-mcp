export interface SearchParams {
  city?: string | undefined; // city code (e.g. "5000" for Tel Aviv)
  cityName?: string | undefined; // used for display
  rooms?: string | undefined; // e.g. "2-4", "3", "1.5-3"
  priceMin?: number | undefined;
  priceMax?: number | undefined;
  sizeMin?: number | undefined; // sqm
  sizeMax?: number | undefined;
  floor?: string | undefined; // e.g. "1-5", "0" for ground
  propertyType?: string | undefined; // apartment, garden_apartment, studio_loft, penthouse, duplex, triplex, unit, vacation, cottage, semi_detached, auxiliary_farm, sublet, apartment_swap, agricultural, land, general, building, storage, basement, purchase_group, parking, protected_housing
  shelter?: boolean | undefined;
  elevator?: boolean | undefined;
  parking?: boolean | undefined;
  balcony?: boolean | undefined;
  airConditioner?: boolean | undefined;
  warehouse?: boolean | undefined;
  accessibility?: boolean | undefined;
  furniture?: boolean | undefined;
  renovated?: boolean | undefined;
  bars?: boolean | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface Listing {
  id: string;
  token: string;
  title: string;
  price: number | null;
  currency: string;
  rooms: number | null;
  floor: number | null;
  size: number | null; // sqm
  propertyType: string; // yad2's own label, e.g. "דירה" — '' when absent
  address: string;
  city: string;
  neighborhood: string;
  description: string;
  images: string[];
  url: string;
  date: string;
  contactName: string | null;
  contactPhone: string | null;
  coordinates: { lat: number; lng: number } | null;
  /** yad2's ad type: 'private' (owner) or 'commercial' (agent/agency); null when absent */
  adType: string | null;
  /** the agency name on an agent's ad (`customer.agencyName`); null for owners */
  agencyName: string | null;
  /** structured address parts, so consumers need not re-split `address` */
  street: string | null;
  houseNumber: string | null;
}

export interface SearchResult {
  listings: Listing[];
  total: number;
  page: number;
  pageSize: number;
}

interface Yad2ApiAddress {
  city?: { text?: string };
  neighborhood?: { text?: string };
  street?: { text?: string };
  house?: { number?: number | string; floor?: number | string };
  coords?: { lat?: number; lon?: number };
}

interface Yad2ApiAdditionalDetails {
  roomsCount?: number;
  squareMeter?: number;
  property?: { text?: string };
}

interface Yad2ApiMetaData {
  coverImage?: string;
  images?: string[];
}

export interface Yad2ApiItem {
  token?: string;
  orderId?: number;
  adNumber?: number;
  price?: number;
  currency?: string;
  address?: Yad2ApiAddress;
  additionalDetails?: Yad2ApiAdditionalDetails;
  metaData?: Yad2ApiMetaData;
  searchText?: string;
  dateAdded?: string;
  dates?: {
    approvedAt?: string;
    createdAt?: string;
    updatedAt?: string;
  };
  contactName?: string;
  contactPhone?: string;
  adType?: string;
  customer?: { agencyName?: string; [key: string]: unknown } | null;
  [key: string]: unknown;
}

export interface Yad2FeedData {
  private?: Yad2ApiItem[];
  agency?: Yad2ApiItem[];
  yad1?: Yad2ApiItem[];
  yad2?:
    | Yad2ApiItem[]
    | {
        items?: Yad2ApiItem[];
        list?: Yad2ApiItem[];
        data?: Yad2ApiItem[];
        results?: Yad2ApiItem[];
      };
  platinum?: Yad2ApiItem[];
  kingOfTheHar?: Yad2ApiItem[];
  trio?: Yad2ApiItem[];
  booster?: Yad2ApiItem[];
  leadingBroker?: Yad2ApiItem[];
  pagination?: { total?: number; totalPages?: number };
}
