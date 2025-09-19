import { BasketItem } from "../models/BasketItem";

export interface OfferEngine {
  applyOffers(items: BasketItem[]): number;
}