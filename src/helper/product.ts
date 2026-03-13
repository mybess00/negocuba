import type { PaginatedResponse } from "../types";
import type {
  Product,
  ProductDetail,
  ProductListParams,
} from "../types/product";

const API_URL = import.meta.env.DEV ? "/api" : "/api";
//: (import.meta as ImportMeta & { env: { VITE_API_URL: string } }).env.VITE_API_URL;

const buildProductQueryParams = (params?: ProductListParams): string => {
  if (!params) return "";
  const ALLOWED_PARAMS = [
    "page",
    "category",
    "is_active",
    "ordering",
    "is_featured",
  ] as const satisfies readonly (keyof ProductListParams)[];

  const searchParams = new URLSearchParams();

  for (const key of ALLOWED_PARAMS) {
    const value = params[key];
    if (value !== undefined) searchParams.set(key, String(value));
  }

  const query = searchParams.toString();
  return query ? `?${query}` : "";
};

export const getProducts = async (
  params?: ProductListParams,
): Promise<PaginatedResponse<Product>> => {
  const query = buildProductQueryParams(params);
  const response = await fetch(`${API_URL}/products/${query}`);

  if (!response.ok) {
    throw new Error(`Error fetching products: ${response.status}`);
  }

  return response.json() as Promise<PaginatedResponse<Product>>;
};

export const getProductById = async (id: number): Promise<ProductDetail> => {
  const response = await fetch(`${API_URL}/products/${id}/`);

  if (!response.ok) {
    throw new Error(`Error fetching product ${id}: ${response.status}`);
  }

  return response.json() as Promise<ProductDetail>;
};
