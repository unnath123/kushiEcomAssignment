import axios from 'axios';
import type { Product, Category, CartItem, User, Order } from '../types';

const API_BASE_URL = 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products
export const getProducts = async (params?: {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  brand?: string;
}): Promise<Product[]> => {
  const response = await api.get<Product[]>('/products', { params });
  return response.data;
};

export const getProduct = async (id: string): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

// Categories
export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>('/categories');
  return response.data;
};

// Cart (using localStorage for persistence)
export const getCart = (): CartItem[] => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

export const addToCart = (item: Omit<CartItem, 'id'>): CartItem[] => {
  const cart = getCart();
  const existingItemIndex = cart.findIndex(
    (ci) =>
      ci.productId === item.productId &&
      JSON.stringify(ci.selectedVariant) === JSON.stringify(item.selectedVariant)
  );

  if (existingItemIndex >= 0) {
    cart[existingItemIndex].quantity += item.quantity;
  } else {
    const newItem: CartItem = {
      ...item,
      id: `${item.productId}-${Date.now()}`,
    };
    cart.push(newItem);
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  return cart;
};

export const updateCartItem = (itemId: string, quantity: number): CartItem[] => {
  const cart = getCart();
  const itemIndex = cart.findIndex((item) => item.id === itemId);
  
  if (itemIndex >= 0) {
    if (quantity <= 0) {
      cart.splice(itemIndex, 1);
    } else {
      cart[itemIndex].quantity = quantity;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
  }
  
  return cart;
};

export const removeFromCart = (itemId: string): CartItem[] => {
  const cart = getCart();
  const filtered = cart.filter((item) => item.id !== itemId);
  localStorage.setItem('cart', JSON.stringify(filtered));
  return filtered;
};

export const clearCart = (): void => {
  localStorage.removeItem('cart');
};

// User (mock)
export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const login = (email: string, password: string): User => {
  // Mock login - in real app, this would be an API call
  const user: User = {
    id: '1',
    name: 'John Doe',
    email,
    avatar: 'https://i.pravatar.cc/150?u=1',
  };
  localStorage.setItem('user', JSON.stringify(user));
  return user;
};

export const logout = (): void => {
  localStorage.removeItem('user');
};

// Orders (mock)
export const createOrder = async (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  const order: Order = {
    ...orderData,
    id: `ORD-${Date.now()}`,
    status: 'processing',
    createdAt: new Date().toISOString(),
  };
  
  // Store in localStorage for demo
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  
  return order;
};

// Recently viewed (localStorage)
export const getRecentlyViewed = (): Product[] => {
  const viewed = localStorage.getItem('recentlyViewed');
  return viewed ? JSON.parse(viewed) : [];
};

export const addToRecentlyViewed = (product: Product): void => {
  const viewed = getRecentlyViewed();
  const filtered = viewed.filter((p) => p.id !== product.id);
  const updated = [product, ...filtered].slice(0, 10); // Keep last 10
  localStorage.setItem('recentlyViewed', JSON.stringify(updated));
};

