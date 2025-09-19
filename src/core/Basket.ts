import { Product } from '../models/Product';
import { BasketItem } from '../models/BasketItem';
import { ProductCatalogue } from '../interfaces/ProductCatalogue';
import { DeliveryRuleEngine } from '../interfaces/DeliveryRuleEngine';
import { OfferEngine } from '../interfaces/OfferEngine';

export class Basket {
  private items: Map<string, BasketItem> = new Map();

  constructor(
    private productCatalogue: ProductCatalogue,
    private deliveryRuleEngine: DeliveryRuleEngine,
    private offerEngine: OfferEngine
  ) {}

  add(productCode: string): void {
    const product = this.productCatalogue.getProduct(productCode);
    
    if (!product) {
      throw new Error(`Product with code '${productCode}' not found`);
    }

    const existingItem = this.items.get(productCode);
    
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.set(productCode, {
        product,
        quantity: 1
      });
    }
  }

  total(): number {
    const basketItems = Array.from(this.items.values());
    
    // Calculate subtotal
    const subtotal = basketItems.reduce(
      (sum, item) => sum + (item.product.price * item.quantity),
      0
    );

    // Apply offers (discounts)
    const discountAmount = Math.round(this.offerEngine.applyOffers(basketItems) * 100 ) / 100;
    const discountedSubtotal = subtotal - discountAmount;

    // Calculate delivery charge based on discounted subtotal
    const deliveryCharge = this.deliveryRuleEngine.calculateDeliveryCharge(discountedSubtotal);

    return Math.round((discountedSubtotal + deliveryCharge) * 100) / 100;
  }

  getItems(): BasketItem[] {
    return Array.from(this.items.values());
  }

  clear(): void {
    this.items.clear();
  }
}