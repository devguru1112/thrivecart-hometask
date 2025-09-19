import { DeliveryRuleEngine } from '../interfaces/DeliveryRuleEngine';

export interface DeliveryRule {
  minAmount: number;
  charge: number;
}

export class TieredDeliveryRuleEngine implements DeliveryRuleEngine {
  private rules: DeliveryRule[];

  constructor(rules: DeliveryRule[]) {
    // Sort rules by minAmount in descending order for correct precedence
    this.rules = rules.sort((a, b) => b.minAmount - a.minAmount);
  }

  calculateDeliveryCharge(subtotal: number): number {
    for (const rule of this.rules) {
      if (subtotal >= rule.minAmount) {
        return rule.charge;
      }
    }
    
    // Fallback to highest charge if no rule matches
    return this.rules[this.rules.length - 1]?.charge || 0;
  }
}