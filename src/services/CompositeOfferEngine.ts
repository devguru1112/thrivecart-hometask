import { BasketItem } from '../models/BasketItem';
import { OfferEngine } from '../interfaces/OfferEngine';

export class CompositeOfferEngine implements OfferEngine {
  constructor(private offerEngines: OfferEngine[]) {}

  applyOffers(items: BasketItem[]): number {
    return this.offerEngines.reduce(
      (totalDiscount, engine) => totalDiscount + engine.applyOffers(items),
      0
    );
  }
}