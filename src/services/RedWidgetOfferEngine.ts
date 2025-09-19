import { BasketItem } from '../models/BasketItem';
import { OfferEngine } from '../interfaces/OfferEngine';

export class RedWidgetOfferEngine implements OfferEngine {
  private readonly RED_WIDGET_CODE = 'R01';

  applyOffers(items: BasketItem[]): number {
    const redWidgetItem = items.find(item => item.product.code === this.RED_WIDGET_CODE);
    
    if (!redWidgetItem || redWidgetItem.quantity < 2) {
      return 0;
    }

    // Calculate how many red widgets get the half-price discount
    const discountedItems = Math.floor(redWidgetItem.quantity / 2);
    const discountAmount = discountedItems * (redWidgetItem.product.price * 0.5);
    
    return discountAmount;
  }
}