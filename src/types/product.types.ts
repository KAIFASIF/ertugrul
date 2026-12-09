
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  images?: string[];
  rating?: number;
  brand?: string;
}

export interface ProductsResponse {
  products: Product[];
  total?: number;
  skip?: number;
  limit?: number;
}

export type PriceSort =
  | "default"
  | "low-to-high"
  | "high-to-low";

export interface CartItem {
  product: Product;
  quantity: number;
}
