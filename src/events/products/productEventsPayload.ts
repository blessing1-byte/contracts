import { ProductStatus } from "../../types/products/Product.js";

export type ProductCreatedPayload = {
  product_id: string;
  name: string;
  sku: string;
  category_id: string;
  price: string;
  quantity: number;
  status: ProductStatus;
  message: string;
};
