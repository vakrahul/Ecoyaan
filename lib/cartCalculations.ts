import type { CartItem } from "./types";

export function getSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product_price * item.quantity, 0);
}

export function getTotal(items: CartItem[], shippingFee: number, discount: number): number {
  return getSubtotal(items) + shippingFee - discount;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTotalItems(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
