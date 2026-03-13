export interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  is_active: boolean;
  is_featured: boolean;
  images: ImageProduct[];
  category_name: string;
  category: number;
  stock: number;
  description: string;
  features: string | null;
}
export interface ImageProduct {
  id: number;
  image: string;
  alt_text: string;
  is_primary: boolean;
  created_at: Date;
  product: number;
}
export interface ProductDetail {
  id: number;
  category: CategoryProduct;
  supplier: Supplier;
  images: ImageProduct[];
  name: string;
  slug: string;
  description: string;
  price: string;
  cost: string;
  stock: number;
  sku: string;
  weight: string;
  features: string;
  is_featured: boolean;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}
export interface CategoryProduct {
  id: number;
  children: null;
  name: string;
  slug: string;
  description: string;
  image: null;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
  parent: null;
}
export interface Supplier {
  id: number;
  name: string;
  contact_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postal_code: string;
  tax_name: string;
  tax_id: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
  notes: null;
}
export interface ProductListParams {
  page?: number;
  category?: number;
  is_active?: boolean;
  ordering?: string;
  is_featured?: boolean;
}
