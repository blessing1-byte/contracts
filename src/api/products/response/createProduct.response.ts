import { Product } from "../../../types/products/Product.js";

export interface CreateProductResponse {
  success: boolean;
  data: { product: Product };
}
