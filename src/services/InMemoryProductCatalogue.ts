import { Product } from '../models/Product';
import { ProductCatalogue } from '../interfaces/ProductCatalogue';

export class InMemoryProductCatalogue implements ProductCatalogue {
  private products: Map<string, Product> = new Map();

  constructor(products: Product[]) {
    products.forEach(product => {
      this.products.set(product.code, product);
    });
  }

  getProduct(code: string): Product | undefined {
    return this.products.get(code);
  }

  getAllProducts(): Product[] {
    return Array.from(this.products.values());
  }
}