import { ProductDimensions, ProductImage, ProductStatus } from "./Product.js";

export type CreateProductInput = {
  name: string;
  description: string;
  sku: string;
  category_id: string;
  price: string;
  quantity: number;
  images: ProductImage[];
  status: ProductStatus;
  brand: string | null;
  weight: number | null;
  dimensions: ProductDimensions | null;
  additional_attributes: Record<string, unknown> | null;
};
export type updateProduct = {
  id: string;
  name?: string;
  description?: string;
  sku?: string;
  category_id?: string;
  price?: string;
  quantity?: number;
  images?: ProductImage[];
  status?: ProductStatus;
  brand?: string | null;
  weight?: number | null;
  dimensions?: ProductDimensions | null;
  additional_attributes?: Record<string, unknown> | null;
};
