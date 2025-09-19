import { BasketFactory } from '../src/factory/BasketFactory';

describe('Basket', () => {
  let basket: ReturnType<typeof BasketFactory.createAcmeBasket>;

  beforeEach(() => {
    basket = BasketFactory.createAcmeBasket();
  });

  test('should calculate correct total for B01, G01', () => {
    basket.add('B01');
    basket.add('G01');
    expect(basket.total()).toBe(37.85);
  });

  test('should calculate correct total for R01, R01 with offer', () => {
    basket.add('R01');
    basket.add('R01');
    expect(basket.total()).toBe(54.37);
  });

  test('should calculate correct total for R01, G01', () => {
    basket.add('R01');
    basket.add('G01');
    expect(basket.total()).toBe(60.85);
  });

  test('should calculate correct total for B01, B01, R01, R01, R01', () => {
    basket.add('B01');
    basket.add('B01');
    basket.add('R01');
    basket.add('R01');
    basket.add('R01');
    expect(basket.total()).toBe(98.27);
  });

  test('should throw error for invalid product code', () => {
    expect(() => basket.add('INVALID')).toThrow("Product with code 'INVALID' not found");
  });

  test('should handle empty basket', () => {
    expect(basket.total()).toBe(4.95); // Minimum delivery charge
  });
});