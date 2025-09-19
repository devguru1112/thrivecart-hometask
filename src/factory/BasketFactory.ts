import { Basket } from '../core/Basket';
import { Product } from '../models/Product';
import { InMemoryProductCatalogue } from '../services/InMemoryProductCatalogue';
import { TieredDeliveryRuleEngine, DeliveryRule } from '../services/TieredDeliveryRuleEngine';
import { RedWidgetOfferEngine } from '../services/RedWidgetOfferEngine';
import { CompositeOfferEngine } from '../services/CompositeOfferEngine';

export class BasketFactory {
  static createAcmeBasket(): Basket {
    // Initialize product catalogue
    const products: Product[] = [
      { code: 'R01', name: 'Red Widget', price: 32.95 },
      { code: 'G01', name: 'Green Widget', price: 24.95 },
      { code: 'B01', name: 'Blue Widget', price: 7.95 }
    ];
    const productCatalogue = new InMemoryProductCatalogue(products);

    // Initialize delivery rules
    const deliveryRules: DeliveryRule[] = [
      { minAmount: 90, charge: 0 },     // Free delivery for orders >= $90
      { minAmount: 50, charge: 2.95 },  // $2.95 for orders >= $50
      { minAmount: 0, charge: 4.95 }    // $4.95 for orders < $50
    ];
    const deliveryRuleEngine = new TieredDeliveryRuleEngine(deliveryRules);

    // Initialize offer engines
    const offerEngines = [
      new RedWidgetOfferEngine()
    ];
    const compositeOfferEngine = new CompositeOfferEngine(offerEngines);

    return new Basket(productCatalogue, deliveryRuleEngine, compositeOfferEngine);
  }
}