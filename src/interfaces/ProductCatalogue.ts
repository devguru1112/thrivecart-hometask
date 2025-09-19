import { Product } from "../models/Product";

export interface ProductCatalogue {
  getProduct(code: string): Product | undefined;
  getAllProducts(): Product[];
}