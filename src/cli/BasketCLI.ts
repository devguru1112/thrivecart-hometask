import { BasketFactory } from '../factory/BasketFactory';

export class BasketCLI {
  private basket = BasketFactory.createAcmeBasket();

  run(): void {
    console.log('=== Acme Widget Co Basket System ===\n');
    
    // Test cases from the requirements
    const testCases = [
      ['B01', 'G01'],
      ['R01', 'R01'],
      ['R01', 'G01'],
      ['B01', 'B01', 'R01', 'R01', 'R01']
    ];

    testCases.forEach((products, index) => {
      this.basket.clear();
      
      console.log(`Test Case ${index + 1}: ${products.join(', ')}`);
      
      products.forEach(code => this.basket.add(code));
      
      const items = this.basket.getItems();
      const total = this.basket.total();
      
      console.log('Items in basket:');
      items.forEach(item => {
        console.log(`  - ${item.product.name} (${item.product.code}): ${item.quantity} x $${item.product.price.toFixed(2)}`);
      });
      
      console.log(`Total: $${total.toFixed(2)}\n`);
    });

    // Interactive example
    console.log('=== Interactive Example ===');
    this.basket.clear();
    this.basket.add('R01');
    this.basket.add('R01');
    this.basket.add('R01');
    
    console.log('Added 3 Red Widgets:');
    console.log(`Total: $${this.basket.total().toFixed(2)}`);
    console.log('(Shows buy-one-get-one-half-price offer: 1 full price + 1 half price + 1 full price)');
  }
}