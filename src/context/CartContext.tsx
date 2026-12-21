import { createContext, type ReactNode, useContext, useState } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';
import { addItem, decrementItem, getCartTotals, removeItem } from '@/utils/cart';

type CartContextValue = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  getProductCount: (productId: string) => number;
  decrementQuantity: (productId: string) => void;
  totalItems: number;
  totalAmount: number;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const value: CartContextValue = {
    cartItems,
    addToCart: (product) => setCartItems((items) => addItem(items, product)),
    getProductCount: (productId) => cartItems.find((item) => item.product.id === productId)?.count ?? 0,
    decrementQuantity: (productId) => setCartItems((items) => decrementItem(items, productId)),
    ...getCartTotals(cartItems),
    removeFromCart: (productId) => setCartItems((items) => removeItem(items, productId)),
    clearCart: () => setCartItems([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used within CartProvider');
  return cart;
}
