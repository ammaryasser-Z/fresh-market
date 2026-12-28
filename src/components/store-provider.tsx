"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { Unit } from "@/lib/products";

export type CartLine = { productId: string; unit: Unit; quantity: number };

type StoreContextValue = {
  cart: CartLine[];
  favorites: string[];
  ready: boolean;
  addToCart: (productId: string, unit: Unit, quantity?: number) => void;
  setQuantity: (productId: string, unit: Unit, quantity: number) => void;
  removeFromCart: (productId: string, unit: Unit) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_KEY = "souqna-cart-v1";
const FAVORITES_KEY = "souqna-favorites-v1";
type Snapshot = { cart: CartLine[]; favorites: string[]; ready: boolean };
const serverSnapshot: Snapshot = { cart: [], favorites: [], ready: false };
let currentSnapshot = serverSnapshot;
let initialized = false;
const listeners = new Set<() => void>();

function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getSnapshot(): Snapshot {
  if (typeof window !== "undefined" && !initialized) {
    currentSnapshot = {
      cart: readStorage<CartLine[]>(CART_KEY, []),
      favorites: readStorage<string[]>(FAVORITES_KEY, []),
      ready: true,
    };
    initialized = true;
  }
  return currentSnapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function updateSnapshot(update: (current: Snapshot) => Snapshot) {
  currentSnapshot = update(getSnapshot());
  if (typeof window !== "undefined") {
    window.localStorage.setItem(CART_KEY, JSON.stringify(currentSnapshot.cart));
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(currentSnapshot.favorites));
  }
  listeners.forEach((listener) => listener());
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const { cart, favorites, ready } = useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);

  function addToCart(productId: string, unit: Unit, quantity = 1) {
    updateSnapshot((snapshot) => {
      const current = snapshot.cart;
      const existing = current.find((line) => line.productId === productId && line.unit === unit);
      if (existing) {
        return { ...snapshot, cart: current.map((line) =>
          line === existing ? { ...line, quantity: line.quantity + quantity } : line,
        ) };
      }
      return { ...snapshot, cart: [...current, { productId, unit, quantity }] };
    });
  }

  function setQuantity(productId: string, unit: Unit, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId, unit);
      return;
    }
    updateSnapshot((snapshot) => ({ ...snapshot, cart: snapshot.cart.map((line) =>
      line.productId === productId && line.unit === unit ? { ...line, quantity } : line,
    ) }));
  }

  function removeFromCart(productId: string, unit: Unit) {
    updateSnapshot((snapshot) => ({ ...snapshot, cart: snapshot.cart.filter((line) => !(line.productId === productId && line.unit === unit)) }));
  }

  function clearCart() {
    updateSnapshot((snapshot) => ({ ...snapshot, cart: [] }));
  }

  function toggleFavorite(productId: string) {
    updateSnapshot((snapshot) => ({ ...snapshot, favorites: snapshot.favorites.includes(productId)
      ? snapshot.favorites.filter((id) => id !== productId)
      : [...snapshot.favorites, productId],
    }));
  }

  return (
    <StoreContext.Provider value={{ cart, favorites, ready, addToCart, setQuantity, removeFromCart, clearCart, toggleFavorite }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}