export interface ContactInfo {
  office: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
}

export interface SiteInfo {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  province: string;
  contact: ContactInfo;
}

export interface OcopProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  ocopStars: 3 | 4 | 5;
  certCode: string;
  certYear: number;
  district: string;
  producer: string;
  price: number;
  unit: string;
  weightOrSpec: string;
  image: string;
  shortDesc: string;
  description: string;
  origin: string;
  storage: string;
  phone: string;
  featured: boolean;
}

export interface OcopCatalogResponse {
  siteInfo: SiteInfo;
  categories: string[];
  districts: string[];
  products: OcopProduct[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
  stats: {
    totalProducts: number;
    totalDistricts: number;
    fiveStarCount: number;
    fourStarCount: number;
    threeStarCount: number;
  };
}

export interface InquiryItem {
  product: OcopProduct;
  quantity: number;
}

export interface InquiryResponse {
  success: boolean;
  referenceCode: string;
  submittedAt: string;
  message: string;
}
