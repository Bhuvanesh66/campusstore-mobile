import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';

export function addItem(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((item) => item.product.id === product.id);
  if (!existing) return [...items, { product, count: 1 }];
  return items.map((item) =>
    item === existing ? { ...item, count: item.count + 1 } : item,
  );
}

export function decrementItem(items: CartItem[], productId: string): CartItem[] {
  const existing = items.find((item) => item.product.id === productId);
  if (!existing) return items;
  if (existing.count === 1) return items.filter((item) => item !== existing);
  return items.map((item) =>
    item === existing ? { ...item, count: item.count - 1 } : item,
  );
}

function getLinePaise({ product, count }: CartItem) {
  return Math.round(product.price * 100) * count;
}

export function getLineAmount(item: CartItem) {
  return getLinePaise(item) / 100;
}

export function getCartTotals(items: CartItem[]) {
  const totalItems = items.reduce((sum, item) => sum + item.count, 0);
  const totalPaise = items.reduce((sum, item) => sum + getLinePaise(item), 0);
  return { totalItems, totalAmount: totalPaise / 100 };
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  if (!items.some((item) => item.product.id === productId)) return items;
  return items.filter((item) => item.product.id !== productId);
}
