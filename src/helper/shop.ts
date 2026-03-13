import type { ShopDetails } from "../types/shop";
import type { PaginatedResponse } from "../types";

const API_URL = import.meta.env.DEV ? "/api" : "/api";
//: (import.meta as ImportMeta & { env: { VITE_API_URL: string } }).env.VITE_API_URL;

export const getShopDetails = async (): Promise<ShopDetails> => {
  if (!API_URL) {
    throw new Error("VITE_API_URL is not defined. Check your .env file.");
  }

  const response = await fetch(`${API_URL}/capyshop/`);

  if (!response.ok) {
    throw new Error(`Error fetching shop details: ${response.status}`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      `Expected JSON but received "${contentType}". Check that VITE_API_URL (${API_URL}) is correct.`,
    );
  }
  const data = (await response.json()) as PaginatedResponse<ShopDetails>;
  return data.results[0];
};
