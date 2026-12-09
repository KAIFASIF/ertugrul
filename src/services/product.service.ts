
// import type {
//   ProductsResponse,
//   Product,
// } from "../types/product.types";

// const API_URL = "https://dummyjson.com/products";

// export async function getProducts(
//   signal?: AbortSignal
// ): Promise<ProductsResponse> {
//   const response = await fetch(`${API_URL}?limit=30`, {
//     signal,
//   });

//   if (!response.ok) {
//     throw new Error("Failed to fetch products.");
//   }

//   return response.json();
// }

// export async function getProductById(
//   id: string
// ): Promise<Product> {
//   const response = await fetch(`${API_URL}/${id}`);

//   if (!response.ok) {
//     throw new Error("Product not found.");
//   }

//   return response.json();
// }



import type {
  ProductsResponse,
  Product,
} from "@/types/product.types";

import { fashionProducts } from "@/data/fashion-products";

export async function getProducts(
  signal?: AbortSignal
): Promise<ProductsResponse> {
  if (signal?.aborted) {
    throw new DOMException("Request aborted", "AbortError");
  }

  return {
    products: fashionProducts,
    total: fashionProducts.length,
  };
}

export async function getProductById(
  id: string
): Promise<Product> {
  const product = fashionProducts.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    throw new Error("Product not found.");
  }

  return product;
}
