import { getProduct, getProductPrice } from "@/lib/products";
import type { CartLine } from "@/components/store-provider";

export function getCartSubtotal(lines: CartLine[]) {
  return lines.reduce((total, line) => {
    const product = getProduct(line.productId);
    return total + (product ? getProductPrice(product, line.unit) * line.quantity : 0);
  }, 0);
}

export function getDeliveryFee(subtotal: number) {
  return subtotal === 0 || subtotal >= 150 ? 0 : 15;
}

export function getCartTotal(lines: CartLine[]) {
  const subtotal = getCartSubtotal(lines);
  return subtotal + getDeliveryFee(subtotal);
}