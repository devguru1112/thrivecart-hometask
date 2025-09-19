export interface DeliveryRuleEngine {
  calculateDeliveryCharge(subtotal: number): number;
}