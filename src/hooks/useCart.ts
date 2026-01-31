import { useState, useEffect } from 'react';
import type { CartItem } from '../types';
import { getCart, addToCart as addItem, updateCartItem, removeFromCart, clearCart as clearCartStorage } from '../services/api';

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setCart(getCart());
    
    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = () => {
      setCart(getCart());
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    setIsLoading(true);
    try {
      const updated = addItem(item);
      setCart(updated);
      return updated;
    } finally {
      setIsLoading(false);
    }
  };

  const updateItem = (itemId: string, quantity: number) => {
    const updated = updateCartItem(itemId, quantity);
    setCart(updated);
  };

  const removeItem = (itemId: string) => {
    const updated = removeFromCart(itemId);
    setCart(updated);
  };

  const clearCart = () => {
    clearCartStorage();
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cart,
    cartTotal,
    cartCount,
    isLoading,
    addToCart,
    updateItem,
    removeItem,
    clearCart,
  };
};

