export interface Category {
  uuid: string;
  external_id?: string;
  name: string;
  slug: string;
  description?: string | null;
  created_at: string;
  updated_at: string;
  parents?: Category[];
  children?: Category[];
}

export interface Offer {
  uuid: string;
  external_id?: string;
  name: string;
  base_unit_name_full: string;
  base_unit_international_abbr: string;
  article?: string;
  barcode?: string;
  price_type_name: string;
  price_value: number;
  price_currency: string;
  price_display_text?: string;
  quantity: number;
}

export interface Product {
  uuid: string;
  external_id?: string;
  name: string;
  sku?: string;
  description?: string;
  slug: string;
  thickness?: number;
  width?: number;
  height?: number;
  volume?: number;
  weight?: number;
  image?: string;
  category_uuid?: string;
  offers: Offer[];
  created_at: string;
  updated_at: string;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
  links: {
    first?: string;
    last?: string;
    prev?: string;
    next?: string;
  };
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: boolean;
}