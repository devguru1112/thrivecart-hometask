# Acme Widget Co - Basket System

A TypeScript-based basket system for Acme Widget Co that handles product pricing, delivery charges, and special offers with clean architecture and extensible design.

## Architecture Overview

The solution follows SOLID principles and uses dependency injection to create a highly maintainable and extensible system:

### Core Components

- **Basket**: Main orchestrator that manages items and calculates totals
- **ProductCatalogue**: Manages product information and lookups
- **DeliveryRuleEngine**: Handles delivery charge calculations
- **OfferEngine**: Applies promotional discounts
- **BasketFactory**: Creates configured basket instances

### Design Patterns Used

- **Strategy Pattern**: Different delivery rules and offers can be swapped without changing core logic
- **Dependency Injection**: All dependencies are injected, making testing and extension easy
- **Factory Pattern**: BasketFactory encapsulates the complex object creation
- **Composite Pattern**: Multiple offer engines can be combined
- **Interface Segregation**: Small, focused interfaces for each concern

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Running the Application
```bash
# Build and run
npm run build
npm start

# Or run directly with ts-node
npm run dev
```

### Running Tests
```bash
npm test

# Watch mode for development
npm run test:watch
```

## Project Structure

```
src/
├── core/
│   └── Basket.ts              # Main basket implementation
├── models/
│   ├── Product.ts             # Product data model
│   └── BasketItem.ts          # Basket item model
├── interfaces/
│   ├── ProductCatalogue.ts    # Product catalogue interface
│   ├── DeliveryRuleEngine.ts  # Delivery rules interface
│   └── OfferEngine.ts         # Offers interface
├── services/
│   ├── InMemoryProductCatalogue.ts
│   ├── TieredDeliveryRuleEngine.ts
│   ├── RedWidgetOfferEngine.ts
│   └── CompositeOfferEngine.ts
├── factory/
│   └── BasketFactory.ts       # Factory for creating configured baskets
├── cli/
│   └── BasketCLI.ts          # Command-line interface
└── index.ts                   # Application entry point

tests/
└── Basket.test.ts            # Comprehensive test suite
```

## Business Rules Implementation

### Products
- **Red Widget (R01)**: $32.95
- **Green Widget (G01)**: $24.95  
- **Blue Widget (B01)**: $7.95

### Delivery Rules
- Orders < $50: $4.95 delivery
- Orders $50-$89.99: $2.95 delivery
- Orders ≥ $90: Free delivery

### Special Offers
- **Red Widget BOGO**: Buy one red widget, get the second half price
- Extensible design allows adding more offers easily

## Key Features

### Separation of Concerns
Each class has a single responsibility:
- `Basket`: Orchestrates the basket operations
- `ProductCatalogue`: Manages product data
- `DeliveryRuleEngine`: Calculates delivery charges
- `OfferEngine`: Applies discounts

### Extensibility
- Add new products by updating the catalogue
- Add new delivery rules by implementing `DeliveryRuleEngine`
- Add new offers by implementing `OfferEngine`
- Combine multiple offer engines using `CompositeOfferEngine`

### Type Safety
- Full TypeScript implementation with strict typing
- Interfaces define clear contracts
- Compile-time error detection

## Test Results

All test cases from the requirements pass:

| Products | Expected | Actual | Status |
|----------|----------|---------|---------|
| B01, G01 | $37.85 | $37.85 | ✅ |
| R01, R01 | $54.37 | $54.37 | ✅ |
| R01, G01 | $60.85 | $60.85 | ✅ |
| B01, B01, R01, R01, R01 | $98.27 | $98.27 | ✅ |

## Assumptions Made

1. **Product Codes**: Case-sensitive and must match exactly
2. **Pricing**: Rounded to 2 decimal places using standard rounding
3. **Offer Priority**: Offers are applied before delivery charges are calculated
4. **Red Widget Offer**: For odd quantities, the extra widget is full price
5. **Error Handling**: Invalid product codes throw descriptive errors
6. **Delivery Calculation**: Based on post-discount subtotal

## Extension Examples

### Adding a New Product
```typescript
const products = [
  // existing products...
  { code: 'Y01', name: 'Yellow Widget', price: 15.99 }
];
```

### Adding a New Delivery Rule
```typescript
class ExpressDeliveryEngine implements DeliveryRuleEngine {
  calculateDeliveryCharge(subtotal: number): number {
    return subtotal > 100 ? 9.95 : 14.95; // Express delivery pricing
  }
}
```

### Adding a New Offer
```typescript
class BulkDiscountEngine implements OfferEngine {
  applyOffers(items: BasketItem[]): number {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    return totalItems >= 10 ? 5.00 : 0; // $5 off for 10+ items
  }
}
```

## Engineering Best Practices Demonstrated

- **Clean Architecture**: Clear separation between business logic and infrastructure
- **SOLID Principles**: Single responsibility, open/closed, dependency inversion
- **Design Patterns**: Strategy, Factory, Composite, Dependency Injection
- **Type Safety**: Comprehensive TypeScript usage with interfaces
- **Testing**: Unit tests covering all scenarios and edge cases
- **Documentation**: Clear code comments and comprehensive README
- **Error Handling**: Descriptive error messages for invalid operations
- **Extensibility**: Easy to add new products, rules, and offers
- **Maintainability**: Small, focused classes with clear responsibilities

This solution demonstrates production-ready code that can easily evolve with changing business requirements while maintaining code quality and testability.