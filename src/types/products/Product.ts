export type ProductStatus = "ACTIVE" | "INACTIVE" | "DRAFT";

export type ProductImage = {
  url: string;
  key: string;
  is_primary: boolean;
};

export type ProductDimensions = {
  length: number;
  width: number;
  height: number;
  unit: "cm" | "m" | "in";
};

export type Product = {
  id: string;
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
  created_at: Date;
  updated_at: Date;
  deleted_at: Date | null;
};
